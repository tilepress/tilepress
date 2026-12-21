import fs from 'node:fs/promises';
import path from 'node:path';
import {
  decodeNote,
  decodeWithAutoKey,
  encodeNote,
  encodeWithAutoKey,
  guessMime,
  parseShortRef,
  parseSingleCode
} from './crypto.js';

export const DEFAULT_SERVER = process.env.TILEPRESS_URL || 'https://tilepress.app';

async function loadFiles(filePaths = []) {
  const out = [];
  for (const fp of filePaths) {
    const abs = path.resolve(fp);
    const bytes = await fs.readFile(abs);
    const name = path.basename(abs).replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 60) || 'file.bin';
    out.push({ name, mime: guessMime(name), bytes });
  }
  return out;
}

export async function createDrop({ text = '', filePaths = [], ttlMinutes = 60, burn = true, passphrase = '', serverUrl = DEFAULT_SERVER }) {
  const files = await loadFiles(filePaths);
  if (!text.trim() && !files.length) throw new Error('empty_drop');
  let payload = '';
  let autoKey = '';
  if (passphrase) {
    payload = await encodeNote(text, passphrase, files);
  } else {
    ({ payload, autoKey } = await encodeWithAutoKey(text, files));
  }
  if (payload.length > 22_000_000) throw new Error('payload_too_large_max_15mb');
  const base = serverUrl.replace(/\/+$/, '');
  const res = await fetch(`${base}/api/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ payload, ttlMinutes, burn })
  });
  if (!res.ok) throw new Error(`server_error_${res.status}`);
  const data = await res.json();
  const url = autoKey ? `${data.url}.${autoKey}` : data.url;
  return { id: data.id, url, burn: data.burn, storage: data.storage, expiresAt: data.expiresAt, deleteToken: data.deleteToken };
}

export async function createOfflineCode({ text = '', filePaths = [], passphrase = '' }) {
  const files = await loadFiles(filePaths);
  if (!text.trim() && !files.length) throw new Error('empty_drop');
  const code = await encodeNote(text, passphrase, files);
  return { code, bytes: Buffer.byteLength(code, 'utf8') };
}

export async function readDrop({ input, passphrase = '', outDir = '', serverUrl = DEFAULT_SERVER }) {
  const direct = parseSingleCode(input);
  let decoded;
  let burn = false;
  if (direct) {
    decoded = await decodeNote(direct, passphrase);
  } else {
    const ref = parseShortRef(input);
    if (!ref) throw new Error('invalid_link_or_code');
    const base = serverUrl.replace(/\/+$/, '');
    const res = await fetch(`${base}/api/notes/${encodeURIComponent(ref.id)}`);
    if (res.status === 404) throw new Error('not_found_or_burned');
    if (!res.ok) throw new Error(`server_error_${res.status}`);
    const data = await res.json();
    burn = Boolean(data.burn);
    const parsed = parseSingleCode(data.payload);
    if (!parsed) throw new Error('invalid_payload');
    if (parsed.auto) {
      if (!ref.key) throw new Error('missing_hash_key');
      decoded = await decodeWithAutoKey(parsed, ref.key);
    } else {
      decoded = await decodeNote(parsed, passphrase);
    }
  }

  const savedFiles = [];
  if (outDir && decoded.files.length > 0) {
    await fs.mkdir(outDir, { recursive: true });
    for (const f of decoded.files) {
      const safeName = path.basename(f.name).replace(/[^A-Za-z0-9._-]/g, '_') || 'file.bin';
      const target = path.join(outDir, safeName);
      await fs.writeFile(target, f.bytes);
      savedFiles.push({ name: safeName, size: f.bytes.byteLength, path: target });
    }
  }
  return {
    text: decoded.text,
    burn,
    files: savedFiles.length ? savedFiles : decoded.files.map((f) => ({ name: f.name, mime: f.mime, size: f.bytes.byteLength }))
  };
}

export async function revokeDrop({ id, deleteToken, serverUrl = DEFAULT_SERVER }) {
  const base = serverUrl.replace(/\/+$/, '');
  const res = await fetch(`${base}/api/notes/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { 'X-Delete-Token': deleteToken }
  });
  if (res.status === 404) return { ok: false, error: 'not_found' };
  if (res.status === 403) return { ok: false, error: 'forbidden' };
  if (!res.ok) throw new Error(`server_error_${res.status}`);
  return { ok: true };
}
