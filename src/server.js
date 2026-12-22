import http from 'node:http';
import { z } from 'zod';
import { config } from './config.js';
import { initSchema, pingDb } from './repository.js';
import { checkRateLimit, createNote, peekNoteMeta, readNote, revokeNote, runCleanup } from './service.js';
import { closeRoom, createP2PRoom, purgeP2PRooms, relayP2PSignal, signalSchema, subscribeP2PRoom } from './p2p.js';
import { sendBody, serveStatic } from './static.js';

const createSchema = z.object({
  payload: z.string()
    .min(3)
    .max(config.MAX_PAYLOAD_LEN)
    .regex(/^(~[rdesmnzw][A-Za-z0-9_-]+|TP1:[01]:[A-Za-z0-9_-]+)$/),
  ttlMinutes: z.coerce.number().int().min(5).max(1440).optional(),
  ttlHours: z.coerce.number().int().min(1).max(24).optional(),
  burn: z.boolean().default(false)
});

const idSchema = z.string().regex(/^[a-z0-9]{5,10}$/);

function getClientIp(req) {
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) return realIp.trim();
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    const parts = fwd.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return req.socket.remoteAddress || 'unknown';
}

function sendJson(req, res, status, data) {
  sendBody(req, res, status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  }, JSON.stringify(data));
}

async function readJsonBody(req, limitBytes = 24 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limitBytes) {
      const err = new Error('too_large');
      err.status = 413;
      throw err;
    }
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  return JSON.parse(text || '{}');
}

function normalizePath(rawUrl) {
  const url = new URL(rawUrl, 'http://localhost');
  let p = url.pathname;
  if (p === '/p' || p === '/p/') return '/';
  if (p.startsWith('/p/')) return p.slice(2);
  return p;
}

function getBaseUrl(req) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase();
  if (host === 'tilepress.app' || host === 'www.tilepress.app') {
    return 'https://tilepress.app/';
  }
  return config.PUBLIC_BASE_URL;
}

async function handleRequest(req, res) {
  const method = req.method || 'GET';
  const isRead = method === 'GET' || method === 'HEAD';
  const pathname = normalizePath(req.url || '/');

  if (pathname === '/health' && isRead) {
    await pingDb();
    return sendJson(req, res, 200, { ok: true });
  }

  if (isRead && await serveStatic(req, res, pathname)) return;

  const clientIp = getClientIp(req);

  if (pathname === '/api/notes' && method === 'POST') {
    if (!checkRateLimit(clientIp)) return sendJson(req, res, 429, { error: 'rate_limit' });
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(req, res, err.status || 400, { error: err.status === 413 ? 'too_large' : 'invalid_json' });
    }
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return sendJson(req, res, 400, { error: 'invalid_payload' });
    try {
      const saved = await createNote(parsed.data);
      const base = getBaseUrl(req);
      return sendJson(req, res, 201, { ...saved, url: `${base}#${saved.id}` });
    } catch (err) {
      if (err?.code === 'ram_full' || err?.code === 'id_collision') {
        return sendJson(req, res, err.status || 503, { error: err.code });
      }
      throw err;
    }
  }

  const metaMatch = pathname.match(/^\/api\/notes\/([^/]+)\/meta$/);
  if (metaMatch && method === 'GET') {
    if (!checkRateLimit(clientIp)) return sendJson(req, res, 429, { error: 'rate_limit' });
    const idCheck = idSchema.safeParse(metaMatch[1]);
    if (!idCheck.success) return sendJson(req, res, 400, { error: 'invalid_id' });
    const meta = await peekNoteMeta(idCheck.data);
    if (!meta) return sendJson(req, res, 404, { error: 'not_found' });
    return sendJson(req, res, 200, meta);
  }

  const noteMatch = pathname.match(/^\/api\/notes\/([^/]+)$/);
  if (noteMatch && method === 'GET') {
    if (!checkRateLimit(clientIp)) return sendJson(req, res, 429, { error: 'rate_limit' });
    const idCheck = idSchema.safeParse(noteMatch[1]);
    if (!idCheck.success) return sendJson(req, res, 400, { error: 'invalid_id' });
    const note = await readNote(idCheck.data);
    if (!note) return sendJson(req, res, 404, { error: 'not_found' });
    return sendJson(req, res, 200, note);
  }

  if (noteMatch && method === 'DELETE') {
    if (!checkRateLimit(clientIp)) return sendJson(req, res, 429, { error: 'rate_limit' });
    const idCheck = idSchema.safeParse(noteMatch[1]);
    if (!idCheck.success) return sendJson(req, res, 400, { error: 'invalid_id' });
    const token = String(req.headers['x-delete-token'] || '');
    const result = await revokeNote(idCheck.data, token);
    if (result === 'not_found') return sendJson(req, res, 404, { error: 'not_found' });
    if (result === 'forbidden') return sendJson(req, res, 403, { error: 'forbidden' });
    return sendJson(req, res, 200, { ok: true });
  }

  if (pathname === '/api/p2p/rooms' && method === 'POST') {
    if (!checkRateLimit(clientIp)) return sendJson(req, res, 429, { error: 'rate_limit' });
    try {
      return sendJson(req, res, 201, createP2PRoom(getBaseUrl(req)));
    } catch (err) {
      return sendJson(req, res, err.status || 503, { error: 'p2p_unavailable' });
    }
  }

  const p2pEvents = pathname.match(/^\/api\/p2p\/([^/]+)\/events$/);
  if (p2pEvents && method === 'GET') {
    if (!checkRateLimit(clientIp, 'p2p', 180)) return sendJson(req, res, 429, { error: 'rate_limit' });
    const idCheck = idSchema.safeParse(p2pEvents[1]);
    const params = new URL(req.url || '/', 'http://localhost').searchParams;
    const role = params.get('role');
    const token = params.get('token') || '';
    if (!idCheck.success || (role !== 'sender' && role !== 'receiver')) {
      return sendJson(req, res, 400, { error: 'invalid_params' });
    }
    const sub = subscribeP2PRoom(idCheck.data, role, req, res, token);
    if (sub === 'forbidden') return sendJson(req, res, 403, { error: 'forbidden' });
    if (!sub) return sendJson(req, res, 404, { error: 'room_not_found' });
    return;
  }

  const p2pSignal = pathname.match(/^\/api\/p2p\/([^/]+)\/signal$/);
  if (p2pSignal && method === 'POST') {
    if (!checkRateLimit(clientIp, 'p2p', 180)) return sendJson(req, res, 429, { error: 'rate_limit' });
    const idCheck = idSchema.safeParse(p2pSignal[1]);
    if (!idCheck.success) return sendJson(req, res, 400, { error: 'invalid_id' });
    let body;
    try {
      body = await readJsonBody(req, 64 * 1024);
    } catch {
      return sendJson(req, res, 400, { error: 'invalid_json' });
    }
    const parsed = signalSchema.safeParse(body);
    if (!parsed.success) return sendJson(req, res, 400, { error: 'invalid_signal' });
    if (!relayP2PSignal(idCheck.data, parsed.data)) return sendJson(req, res, 404, { error: 'room_not_found' });
    return sendJson(req, res, 200, { ok: true });
  }

  const p2pClose = pathname.match(/^\/api\/p2p\/([^/]+)$/);
  if (p2pClose && method === 'DELETE') {
    if (!checkRateLimit(clientIp, 'p2p', 180)) return sendJson(req, res, 429, { error: 'rate_limit' });
    const idCheck = idSchema.safeParse(p2pClose[1]);
    if (!idCheck.success) return sendJson(req, res, 400, { error: 'invalid_id' });
    const token = String(req.headers['x-room-token'] || '');
    if (!closeRoom(idCheck.data, token, true)) return sendJson(req, res, 403, { error: 'forbidden' });
    return sendJson(req, res, 200, { ok: true });
  }

  return sendJson(req, res, 404, { error: 'not_found' });
}

async function boot() {
  await initSchema();
  await runCleanup().catch(() => {});
  setInterval(() => {
    purgeP2PRooms();
    runCleanup().catch(() => {});
  }, 300_000).unref();

  const server = http.createServer((req, res) => {
    handleRequest(req, res).catch((err) => {
      console.error('[tilepress]', err?.message || err);
      if (!res.headersSent) sendJson(req, res, 500, { error: 'server_error' });
    });
  });

  server.listen(config.PORT, '0.0.0.0', () => {
    console.log(`[tilepress] listening on :${config.PORT}`);
  });
}

boot().catch((err) => {
  console.error('[tilepress] fatal:', err?.message || err);
  process.exit(1);
});
