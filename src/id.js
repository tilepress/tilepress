import crypto from 'node:crypto';

const ID_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

export function generateId(len = 6) {
  let out = '';
  for (let i = 0; i < len; i++) {
    out += ID_ALPHABET[crypto.randomInt(0, ID_ALPHABET.length)];
  }
  return out;
}

export function generateToken(bytes = 16) {
  return crypto.randomBytes(bytes).toString('base64url');
}

export function safeTokenEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length === 0 || a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}
