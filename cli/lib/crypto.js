import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { promisify } from 'node:util';

const deflateRaw = promisify(zlib.deflateRaw);
const inflateRaw = promisify(zlib.inflateRaw);
const gunzip = promisify(zlib.gunzip);
const pbkdf2 = promisify(crypto.pbkdf2);

const MIME_BY_EXT = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime'
};

export function guessMime(filename) {
  const m = String(filename || '').toLowerCase().match(/\.[a-z0-9]+$/);
  return (m && MIME_BY_EXT[m[0]]) || 'application/octet-stream';
}

function toB64Url(buf) {
  return Buffer.from(buf).toString('base64url');
}

function fromB64Url(str) {
  return Buffer.from(str, 'base64url');
}

function packBinaryEnvelope(text, files) {
  const meta = files.map((f) => ({ n: f.name, m: f.mime, l: f.bytes.byteLength }));
  const header = Buffer.from(JSON.stringify({ t: text || '', i: meta }), 'utf8');
  const dataTotal = files.reduce((acc, f) => acc + f.bytes.byteLength, 0);
  const out = Buffer.allocUnsafe(8 + header.byteLength + dataTotal);
  out[0] = 0x54; out[1] = 0x50; out[2] = 0x03; out[3] = 0x00;
  out.writeUInt32BE(header.byteLength, 4);
  header.copy(out, 8);
  let offset = 8 + header.byteLength;
  for (const f of files) {
    Buffer.from(f.bytes).copy(out, offset);
    offset += f.bytes.byteLength;
  }
  return out;
}

function parseEnvelope(bytes) {
  const buf = Buffer.from(bytes);
  if (buf.byteLength >= 8 && buf[0] === 0x54 && buf[1] === 0x50 && buf[2] === 0x03) {
    const headerLen = buf.readUInt32BE(4);
    if (8 + headerLen > buf.byteLength) throw new Error('corrupt_envelope');
    const obj = JSON.parse(buf.subarray(8, 8 + headerLen).toString('utf8'));
    const files = [];
    let offset = 8 + headerLen;
    if (Array.isArray(obj.i)) {
      for (const entry of obj.i) {
        if (!entry || !Number.isInteger(entry.l) || entry.l < 0) continue;
        if (offset + entry.l > buf.byteLength) break;
        files.push({ name: String(entry.n || 'file.bin'), mime: String(entry.m || 'application/octet-stream'), bytes: buf.subarray(offset, offset + entry.l) });
        offset += entry.l;
      }
    }
    return { text: typeof obj.t === 'string' ? obj.t : '', files };
  }
  const obj = JSON.parse(buf.toString('utf8'));
  const files = Array.isArray(obj.i)
    ? obj.i.filter((x) => x && typeof x.d === 'string').map((x) => ({
      name: String(x.n || 'file.bin'),
      mime: String(x.m || 'application/octet-stream'),
      bytes: Buffer.from(x.d, 'base64')
    }))
    : [];
  return { text: typeof obj.t === 'string' ? obj.t : '', files };
}

function gcmEncrypt(key, iv, plain) {
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
}

function gcmEncrypt128(key, iv, plain) {
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  return Buffer.concat([cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
}

function gcmDecrypt(algo, key, iv, dataWithTag) {
  if (dataWithTag.byteLength < 16) throw new Error('invalid_ciphertext');
  const decipher = crypto.createDecipheriv(algo, key, iv);
  decipher.setAuthTag(dataWithTag.subarray(dataWithTag.byteLength - 16));
  return Buffer.concat([decipher.update(dataWithTag.subarray(0, dataWithTag.byteLength - 16)), decipher.final()]);
}

export async function encodeNote(text, pass = '', files = []) {
  if (files && files.length > 0) {
    const raw = packBinaryEnvelope(text, files);
    if (!pass) return `~m${toB64Url(raw)}`;
    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);
    const key = await pbkdf2(pass, salt, 210000, 32, 'sha256');
    const ct = gcmEncrypt(key, iv, raw);
    return `~n${toB64Url(Buffer.concat([salt, iv, ct]))}`;
  }
  const raw = Buffer.from(text || '', 'utf8');
  let payload = raw;
  let useDeflate = false;
  const d = await deflateRaw(raw);
  if (d.byteLength < raw.byteLength) { payload = d; useDeflate = true; }
  if (!pass) return `${useDeflate ? '~d' : '~r'}${toB64Url(payload)}`;
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = await pbkdf2(pass, salt, 210000, 32, 'sha256');
  const ct = gcmEncrypt(key, iv, payload);
  return `${useDeflate ? '~e' : '~s'}${toB64Url(Buffer.concat([salt, iv, ct]))}`;
}

export async function encodeWithAutoKey(text, files = []) {
  const keyBytes = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  let plain;
  let prefix;
  if (files && files.length > 0) {
    plain = packBinaryEnvelope(text, files);
    prefix = '~w';
  } else {
    const raw = Buffer.from(text || '', 'utf8');
    const d = await deflateRaw(raw);
    plain = d.byteLength < raw.byteLength ? d : raw;
    prefix = '~z';
  }
  const ct = gcmEncrypt128(keyBytes, iv, plain);
  return { payload: `${prefix}${toB64Url(Buffer.concat([iv, ct]))}`, autoKey: toB64Url(keyBytes) };
}

export function parseSingleCode(raw) {
  const s = String(raw || '').trim();
  const c = s.match(/^~([rdesmnzw])([A-Za-z0-9_-]{2,})$/);
  if (c) {
    const mode = c[1];
    return { format: 'compact', mode, auto: mode === 'z' || mode === 'w', flag: (mode === 'e' || mode === 's' || mode === 'n') ? '1' : '0', data: c[2] };
  }
  const leg = s.match(/^TP1:([01]):([A-Za-z0-9_-]{2,})$/);
  if (leg) return { format: 'legacy', mode: leg[1] === '1' ? 'ge' : 'g', auto: false, flag: leg[1], data: leg[2] };
  return null;
}

export function parseShortRef(raw) {
  const t = String(raw || '').trim();
  const urlMatch = t.match(/\/#([a-z0-9]{5,10})(?:\.([A-Za-z0-9_-]{16,48}))?$/i);
  if (urlMatch) return { id: urlMatch[1].toLowerCase(), key: urlMatch[2] || '' };
  const bare = t.match(/^#?([a-z0-9]{5,10})(?:\.([A-Za-z0-9_-]{16,48}))?$/i);
  if (bare) return { id: bare[1].toLowerCase(), key: bare[2] || '' };
  return null;
}

export async function decodeWithAutoKey(parsed, autoKeyB64) {
  const keyBytes = fromB64Url(autoKeyB64);
  const raw = fromB64Url(parsed.data);
  if (keyBytes.byteLength !== 16 || raw.byteLength < 29) throw new Error('invalid_key');
  const plain = gcmDecrypt('aes-128-gcm', keyBytes, raw.subarray(0, 12), raw.subarray(12));
  if (parsed.mode === 'w') return parseEnvelope(plain);
  try {
    return { text: (await inflateRaw(plain)).toString('utf8'), files: [] };
  } catch {
    return { text: plain.toString('utf8'), files: [] };
  }
}

export async function decodeNote(parsed, pass = '') {
  let bytes = fromB64Url(parsed.data);
  if (parsed.flag === '1') {
    if (!pass || bytes.byteLength < 45) throw new Error('passphrase_required_or_invalid');
    const key = await pbkdf2(pass, bytes.subarray(0, 16), 210000, 32, 'sha256');
    bytes = gcmDecrypt('aes-256-gcm', key, bytes.subarray(16, 28), bytes.subarray(28));
  }
  if (parsed.mode === 'm' || parsed.mode === 'n') return parseEnvelope(bytes);
  if (parsed.mode === 'r' || parsed.mode === 's') return { text: bytes.toString('utf8'), files: [] };
  if (parsed.format === 'legacy') return { text: (await gunzip(bytes)).toString('utf8'), files: [] };
  return { text: (await inflateRaw(bytes)).toString('utf8'), files: [] };
}
