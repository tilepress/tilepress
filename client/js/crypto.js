const enc = new TextEncoder();
const dec = new TextDecoder();

function toB64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64Url(str) {
  const clean = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = clean.length % 4;
  const bin = atob(pad ? clean + '='.repeat(4 - pad) : clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function compress(bytes, fmt = 'deflate-raw') {
  const s = new CompressionStream(fmt);
  const w = s.writable.getWriter();
  w.write(bytes);
  w.close();
  return new Uint8Array(await new Response(s.readable).arrayBuffer());
}

async function decompress(bytes, fmt = 'deflate-raw') {
  const s = new DecompressionStream(fmt);
  const w = s.writable.getWriter();
  w.write(bytes);
  w.close();
  return new Uint8Array(await new Response(s.readable).arrayBuffer());
}

async function deriveKey(pass, salt) {
  const km = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 210000, hash: 'SHA-256' },
    km,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function packBinaryEnvelope(text, mediaList) {
  const meta = mediaList.map((x) => ({
    n: x.n,
    m: x.m,
    l: x.bytes.byteLength
  }));
  const headerBytes = enc.encode(JSON.stringify({ t: text || '', i: meta }));
  let dataTotal = 0;
  for (const item of mediaList) dataTotal += item.bytes.byteLength;
  const out = new Uint8Array(8 + headerBytes.byteLength + dataTotal);
  out[0] = 0x54; // 'T'
  out[1] = 0x50; // 'P'
  out[2] = 0x03; // v3 binary framing (no inner base64 bloat)
  out[3] = 0x00;
  new DataView(out.buffer).setUint32(4, headerBytes.byteLength, false);
  out.set(headerBytes, 8);
  let offset = 8 + headerBytes.byteLength;
  for (const item of mediaList) {
    out.set(item.bytes, offset);
    offset += item.bytes.byteLength;
  }
  return out;
}

function parseEnvelope(bytes) {
  // v3 binary envelope: "TP\x03\x00" + uint32BE(headerLen) + JSON + raw binary slices
  if (bytes.byteLength >= 8 && bytes[0] === 0x54 && bytes[1] === 0x50 && bytes[2] === 0x03) {
    const headerLen = new DataView(bytes.buffer, bytes.byteOffset + 4, 4).getUint32(0, false);
    if (8 + headerLen > bytes.byteLength) throw new Error('corrupt_envelope');
    const obj = JSON.parse(dec.decode(bytes.subarray(8, 8 + headerLen)));
    const images = [];
    let offset = 8 + headerLen;
    if (Array.isArray(obj.i)) {
      for (const entry of obj.i) {
        if (!entry || !isAllowedEnvelopeMime(entry.m) || !Number.isInteger(entry.l) || entry.l < 0) continue;
        if (offset + entry.l > bytes.byteLength) break;
        const slice = bytes.subarray(offset, offset + entry.l);
        offset += entry.l;
        images.push({ n: typeof entry.n === 'string' ? entry.n : '', m: entry.m, blob: new Blob([slice], { type: entry.m }) });
      }
    }
    return { text: typeof obj.t === 'string' ? obj.t : '', images };
  }

  // Legacy v2 JSON + base64 envelope backward compatibility
  const obj = JSON.parse(dec.decode(bytes));
  const imgs = Array.isArray(obj.i)
    ? obj.i
      .filter((x) => x && isAllowedEnvelopeMime(x.m) && typeof x.d === 'string' && /^[A-Za-z0-9+/=]+$/.test(x.d))
      .map((x) => ({ n: typeof x.n === 'string' ? x.n : '', m: x.m, blob: base64ToBlob(x.d, x.m) }))
    : [];
  return { text: typeof obj.t === 'string' ? obj.t : '', images: imgs };
}

async function encodeNote(text, pass, images = []) {
  if (images && images.length > 0) {
    const raw = packBinaryEnvelope(text, images);
    if (!pass) return `~m${toB64Url(raw)}`;
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(pass, salt);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, raw));
    const merged = new Uint8Array(28 + ct.length);
    merged.set(salt, 0);
    merged.set(iv, 16);
    merged.set(ct, 28);
    return `~n${toB64Url(merged)}`;
  }
  const raw = enc.encode(text);
  let payload = raw;
  let useDeflate = false;
  try {
    const d = await compress(raw, 'deflate-raw');
    if (d.length < raw.length) {
      payload = d;
      useDeflate = true;
    }
  } catch {}
  if (!pass) return `${useDeflate ? '~d' : '~r'}${toB64Url(payload)}`;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(pass, salt);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payload));
  const merged = new Uint8Array(28 + ct.length);
  merged.set(salt, 0);
  merged.set(iv, 16);
  merged.set(ct, 28);
  return `${useDeflate ? '~e' : '~s'}${toB64Url(merged)}`;
}

async function encodeWithAutoKey(text, images = []) {
  const keyBytes = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  let plain;
  let prefix;
  if (images && images.length > 0) {
    plain = packBinaryEnvelope(text, images);
    prefix = '~w';
  } else {
    const raw = enc.encode(text);
    plain = raw;
    prefix = '~z';
    try {
      const d = await compress(raw, 'deflate-raw');
      if (d.length < raw.length) plain = d;
    } catch {}
  }
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
  const merged = new Uint8Array(12 + ct.length);
  merged.set(iv, 0);
  merged.set(ct, 12);
  return { payload: `${prefix}${toB64Url(merged)}`, autoKey: toB64Url(keyBytes) };
}

async function decodeWithAutoKey(parsed, autoKeyB64) {
  if (!autoKeyB64) throw new Error('key');
  const keyBytes = fromB64Url(autoKeyB64);
  const raw = fromB64Url(parsed.data);
  if (raw.length < 13 || keyBytes.length !== 16) throw new Error('key');
  const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
  const plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, key, raw.slice(12)));
  if (parsed.mode === 'w') return parseEnvelope(plain);
  try {
    return { text: dec.decode(await decompress(plain, 'deflate-raw')), images: [] };
  } catch {
    return { text: dec.decode(plain), images: [] };
  }
}

function parseSingleCode(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  const c = s.match(/^~([rdesmnzw])([A-Za-z0-9_-]{2,})$/);
  if (c) {
    const mode = c[1];
    return {
      format: 'compact',
      mode,
      auto: mode === 'z' || mode === 'w',
      flag: (mode === 'e' || mode === 's' || mode === 'n') ? '1' : '0',
      data: c[2],
      full: `~${mode}${c[2]}`
    };
  }
  const leg = s.match(/^TP1:([01]):([A-Za-z0-9_-]{2,})$/);
  if (leg) {
    return { format: 'legacy', mode: leg[1] === '1' ? 'ge' : 'g', auto: false, flag: leg[1], data: leg[2], full: `TP1:${leg[1]}:${leg[2]}` };
  }
  return null;
}

function parseShortRef(raw) {
  if (!raw) return null;
  const t = String(raw).trim();
  const urlMatch = t.match(/\/#([a-z0-9]{5,10})(?:\.([A-Za-z0-9_-]{16,48}))?$/i);
  if (urlMatch) return { id: urlMatch[1].toLowerCase(), key: urlMatch[2] || '' };
  const bare = t.match(/^#?([a-z0-9]{5,10})(?:\.([A-Za-z0-9_-]{16,48}))?$/i);
  if (bare) return { id: bare[1].toLowerCase(), key: bare[2] || '' };
  return null;
}

async function decodeNote(parsed, pass) {
  let bytes = fromB64Url(parsed.data);
  if (parsed.flag === '1') {
    if (!pass || bytes.length < 29) throw new Error('key');
    const key = await deriveKey(pass, bytes.slice(0, 16));
    bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(16, 28) }, key, bytes.slice(28)));
  }
  if (parsed.mode === 'm' || parsed.mode === 'n') return parseEnvelope(bytes);
  if (parsed.mode === 'r' || parsed.mode === 's') return { text: dec.decode(bytes), images: [] };
  if (parsed.format === 'legacy') return { text: dec.decode(await decompress(bytes, 'gzip')), images: [] };
  return { text: dec.decode(await decompress(bytes, 'deflate-raw')), images: [] };
}
