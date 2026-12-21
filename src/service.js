import { config } from './config.js';
import { generateId, generateToken, safeTokenEqual } from './id.js';
import {
  consumeBurnNote,
  deleteExpiredNotes,
  deleteNoteById,
  findActiveNote,
  findDeleteToken,
  findNoteMeta,
  insertNote
} from './repository.js';

const buckets = new Map();
const ramNotes = new Map(); // RAM-only storage for burn-after-read notes (zero disk/WAL trace)
const MAX_RAM_BYTES = 512 * 1024 * 1024;
let ramUsedBytes = 0;

function domainError(code, status = 503) {
  const err = new Error(code);
  err.code = code;
  err.status = status;
  return err;
}

export function checkRateLimit(clientIp, scope = 'api', maxPerMin = config.RATE_LIMIT_PER_MIN) {
  const now = Date.now();
  const windowMs = 60_000;
  const key = `${scope}:${clientIp}`;
  let entry = buckets.get(key);
  if (!entry || now - entry.start > windowMs) {
    entry = { start: now, count: 0 };
    buckets.set(key, entry);
  }
  entry.count += 1;
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (now - v.start > windowMs) buckets.delete(k);
    }
  }
  return entry.count <= maxPerMin;
}

function purgeExpiredRam() {
  const now = Date.now();
  for (const [k, v] of ramNotes) {
    if (v.expiresAtMs <= now) {
      ramUsedBytes = Math.max(0, ramUsedBytes - (v.byteSize || 0));
      ramNotes.delete(k);
    }
  }
}

export async function createNote({ payload, ttlMinutes, ttlHours, burn }) {
  const effectiveMinutes = Math.min(1440, Math.max(5, ttlMinutes ?? (ttlHours ? ttlHours * 60 : 60)));
  const locked = payload.startsWith('~e')
    || payload.startsWith('~s')
    || payload.startsWith('~n')
    || payload.startsWith('~z')
    || payload.startsWith('~w')
    || payload.startsWith('TP1:1:');
  const deleteToken = generateToken(16);
  const expiresAtMs = Date.now() + effectiveMinutes * 60_000;
  const expiresAt = new Date(expiresAtMs).toISOString();
  const base = config.PUBLIC_BASE_URL.endsWith('/')
    ? config.PUBLIC_BASE_URL
    : `${config.PUBLIC_BASE_URL}/`;

  if (burn) {
    purgeExpiredRam();
    const byteSize = Buffer.byteLength(payload, 'utf8');
    if (ramNotes.size >= 500 || ramUsedBytes + byteSize > MAX_RAM_BYTES) {
      throw domainError('ram_full', 503);
    }
    let id = generateId(6);
    while (ramNotes.has(id)) id = generateId(7);
    ramNotes.set(id, { id, payload, locked, burn: true, deleteToken, expiresAt, expiresAtMs, byteSize });
    ramUsedBytes += byteSize;
    return {
      id,
      url: `${base}#${id}`,
      locked,
      burn: true,
      storage: 'ram',
      deleteToken,
      expiresAt
    };
  }

  for (let attempt = 0; attempt < 5; attempt++) {
    const id = generateId(attempt < 3 ? 6 : 7);
    try {
      const saved = await insertNote({ id, payload, locked, burn: false, deleteToken, expiresAt });
      return {
        id: saved.id,
        url: `${base}#${saved.id}`,
        locked: saved.locked,
        burn: saved.burn,
        storage: 'db',
        deleteToken,
        expiresAt: saved.expires_at
      };
    } catch (err) {
      if (err && err.code === '23505') continue;
      throw err;
    }
  }
  throw domainError('id_collision', 503);
}

export async function revokeNote(id, token) {
  if (ramNotes.has(id)) {
    const item = ramNotes.get(id);
    if (!item || item.expiresAtMs <= Date.now()) {
      ramNotes.delete(id);
      ramUsedBytes = Math.max(0, ramUsedBytes - (item?.byteSize || 0));
      return 'not_found';
    }
    if (!safeTokenEqual(item.deleteToken, token)) return 'forbidden';
    ramNotes.delete(id);
    ramUsedBytes = Math.max(0, ramUsedBytes - (item.byteSize || 0));
    return 'deleted';
  }
  const found = await findDeleteToken(id);
  if (!found) return 'not_found';
  if (!safeTokenEqual(found.delete_token, token)) return 'forbidden';
  await deleteNoteById(id);
  return 'deleted';
}

export async function peekNoteMeta(id) {
  if (ramNotes.has(id)) {
    const item = ramNotes.get(id);
    if (!item || item.expiresAtMs <= Date.now()) {
      ramNotes.delete(id);
      ramUsedBytes = Math.max(0, ramUsedBytes - (item?.byteSize || 0));
      return null;
    }
    return { id: item.id, locked: item.locked, burn: true, expiresAt: item.expiresAt };
  }
  const meta = await findNoteMeta(id);
  if (!meta) return null;
  return { id: meta.id, locked: meta.locked, burn: meta.burn, expiresAt: meta.expires_at };
}

export async function readNote(id) {
  if (ramNotes.has(id)) {
    const item = ramNotes.get(id);
    ramNotes.delete(id);
    ramUsedBytes = Math.max(0, ramUsedBytes - (item?.byteSize || 0));
    if (!item || item.expiresAtMs <= Date.now()) return null;
    return { id: item.id, payload: item.payload, locked: item.locked, burn: true, expiresAt: item.expiresAt };
  }

  const note = await findActiveNote(id);
  if (!note) return null;
  if (note.burn) {
    const consumed = await consumeBurnNote(id);
    if (!consumed) return null;
    return { id: consumed.id, payload: consumed.payload, locked: consumed.locked, burn: consumed.burn, expiresAt: consumed.expires_at };
  }
  return { id: note.id, payload: note.payload, locked: note.locked, burn: note.burn, expiresAt: note.expires_at };
}

export async function runCleanup() {
  purgeExpiredRam();
  return deleteExpiredNotes();
}
