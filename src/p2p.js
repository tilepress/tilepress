import { z } from 'zod';
import { generateId, generateToken, safeTokenEqual } from './id.js';

const ROOM_TTL_MS = 30 * 60_000;
const MAX_ROOMS = 200;
const rooms = new Map();

export const signalSchema = z.object({
  role: z.enum(['sender', 'receiver']),
  type: z.enum(['ready', 'offer', 'answer', 'candidate', 'bye']),
  data: z.unknown().optional()
});

export function purgeP2PRooms() {
  const now = Date.now();
  for (const [id, room] of rooms) {
    if (room.expiresAt <= now) {
      closeRoom(id);
    }
  }
}

export function createP2PRoom(baseUrl) {
  purgeP2PRooms();
  if (rooms.size >= MAX_ROOMS) {
    const err = new Error('p2p_full');
    err.status = 503;
    throw err;
  }
  let id = generateId(6);
  while (rooms.has(id)) id = generateId(7);
  const token = generateToken(16);
  rooms.set(id, {
    id,
    closeToken: token,
    expiresAt: Date.now() + ROOM_TTL_MS,
    senderRes: null,
    receiverRes: null,
    toSenderQueue: [],
    toReceiverQueue: []
  });
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return { id, url: `${base}#p2p:${id}`, token };
}

function sendSse(res, eventObj) {
  if (!res || res.writableEnded) return false;
  res.write(`data: ${JSON.stringify(eventObj)}\n\n`);
  return true;
}

export function subscribeP2PRoom(id, role, req, res, token = '') {
  const room = rooms.get(id);
  if (!room || room.expiresAt <= Date.now()) {
    return false;
  }
  if (role === 'sender' && !safeTokenEqual(room.closeToken, token)) {
    return 'forbidden';
  }
  room.expiresAt = Date.now() + ROOM_TTL_MS;

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
    'X-Content-Type-Options': 'nosniff'
  });
  res.write(': connected\n\n');

  const key = role === 'sender' ? 'senderRes' : 'receiverRes';
  if (room[key] && !room[key].writableEnded) {
    try { room[key].end(); } catch {}
  }
  room[key] = res;

  const queueKey = role === 'sender' ? 'toSenderQueue' : 'toReceiverQueue';
  while (room[queueKey].length > 0) {
    const item = room[queueKey].shift();
    sendSse(res, item);
  }

  const ping = setInterval(() => {
    if (res.writableEnded) {
      clearInterval(ping);
      return;
    }
    res.write(': ping\n\n');
  }, 18_000);
  ping.unref();

  req.on('close', () => {
    clearInterval(ping);
    if (room[key] === res) {
      room[key] = null;
    }
  });
  return true;
}

export function relayP2PSignal(id, msg) {
  const room = rooms.get(id);
  if (!room || room.expiresAt <= Date.now()) return false;
  room.expiresAt = Date.now() + ROOM_TTL_MS;

  const targetRes = msg.role === 'sender' ? room.receiverRes : room.senderRes;
  const targetQueue = msg.role === 'sender' ? room.toReceiverQueue : room.toSenderQueue;
  const eventObj = { type: msg.type, data: msg.data ?? null };

  if (msg.type === 'bye') {
    if (targetRes) sendSse(targetRes, eventObj);
    closeRoom(id);
    return true;
  }

  if (targetRes && sendSse(targetRes, eventObj)) {
    return true;
  }
  if (targetQueue.length < 64) {
    targetQueue.push(eventObj);
  }
  return true;
}

export function closeRoom(id, token = null, requireToken = false) {
  const room = rooms.get(id);
  if (!room) return true;
  if (requireToken && !safeTokenEqual(room.closeToken, token)) {
    return false;
  }
  rooms.delete(id);
  try { if (room.senderRes && !room.senderRes.writableEnded) room.senderRes.end(); } catch {}
  try { if (room.receiverRes && !room.receiverRes.writableEnded) room.receiverRes.end(); } catch {}
  return true;
}
