import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

export const BASE_SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

const APP_CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";
const DOC_CSP = "default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'";

const STATIC_FILES = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-store', csp: APP_CSP }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-store', csp: APP_CSP }],
  ['/about', { file: 'about.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/about/', { file: 'about.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/about.html', { file: 'about.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/terms', { file: 'terms.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/terms/', { file: 'terms.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/terms.html', { file: 'terms.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/privacy', { file: 'privacy.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/privacy/', { file: 'privacy.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/privacy.html', { file: 'privacy.html', type: 'text/html; charset=utf-8', cache: 'no-cache', csp: DOC_CSP }],
  ['/og.png', { file: 'og.png', type: 'image/png', cache: 'public, max-age=86400' }],
  ['/logo.svg', { file: 'logo.svg', type: 'image/svg+xml; charset=utf-8', cache: 'public, max-age=604800' }],
  ['/favicon.ico', { file: 'favicon.ico', type: 'image/x-icon', cache: 'public, max-age=604800' }],
  ['/manifest.json', { file: 'manifest.json', type: 'application/manifest+json; charset=utf-8', cache: 'public, max-age=86400' }],
  ['/apple-touch-icon.png', { file: 'apple-touch-icon.png', type: 'image/png', cache: 'public, max-age=604800' }],
  ['/icon-192.png', { file: 'icon-192.png', type: 'image/png', cache: 'public, max-age=604800' }],
  ['/icon-512.png', { file: 'icon-512.png', type: 'image/png', cache: 'public, max-age=604800' }],
  ['/fonts/pjs-latin.woff2', { file: 'fonts/pjs-latin.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/pjs-latin-ext.woff2', { file: 'fonts/pjs-latin-ext.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/inter-latin.woff2', { file: 'fonts/inter-latin.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/inter-latin-ext.woff2', { file: 'fonts/inter-latin-ext.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/inter-cyrillic.woff2', { file: 'fonts/inter-cyrillic.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/mono-latin.woff2', { file: 'fonts/mono-latin.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/mono-latin-ext.woff2', { file: 'fonts/mono-latin-ext.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }],
  ['/fonts/mono-cyrillic.woff2', { file: 'fonts/mono-cyrillic.woff2', type: 'font/woff2', cache: 'public, max-age=31536000, immutable' }]
]);

const INLINE_TEXT = new Map([
  ['/google3aa50f3530b90f52.html', {
    type: 'text/html; charset=utf-8',
    body: 'google-site-verification: google3aa50f3530b90f52.html'
  }],
  ['/robots.txt', {
    type: 'text/plain; charset=utf-8',
    body: 'User-agent: *\nAllow: /\nAllow: /about\nAllow: /terms\nDisallow: /api/\nSitemap: https://tilepress.app/sitemap.xml\n'
  }],
  ['/sitemap.xml', {
    type: 'application/xml; charset=utf-8',
    body: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '  <url><loc>https://tilepress.app/</loc><priority>1.0</priority></url>',
      '  <url><loc>https://tilepress.app/about</loc><priority>0.8</priority></url>',
      '  <url><loc>https://tilepress.app/privacy</loc><priority>0.7</priority></url>',
      '  <url><loc>https://tilepress.app/terms</loc><priority>0.6</priority></url>',
      '</urlset>'
    ].join('\n')
  }]
]);

const cache = new Map();

export function sendBody(req, res, status, headers, rawBody) {
  const buf = Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(rawBody, 'utf8');
  res.writeHead(status, { ...BASE_SEC_HEADERS, ...headers, 'Content-Length': buf.length });
  res.end(req.method === 'HEAD' ? undefined : buf);
}

export async function serveStatic(req, res, pathname) {
  const inline = INLINE_TEXT.get(pathname);
  if (inline) {
    sendBody(req, res, 200, { 'Content-Type': inline.type, 'Cache-Control': 'public, max-age=86400' }, inline.body);
    return true;
  }
  const entry = STATIC_FILES.get(pathname);
  if (!entry) return false;
  if (!cache.has(entry.file)) {
    cache.set(entry.file, await fs.readFile(path.join(PUBLIC_DIR, entry.file)));
  }
  const headers = { 'Content-Type': entry.type, 'Cache-Control': entry.cache };
  if (entry.csp) headers['Content-Security-Policy'] = entry.csp;
  sendBody(req, res, 200, headers, cache.get(entry.file));
  return true;
}
