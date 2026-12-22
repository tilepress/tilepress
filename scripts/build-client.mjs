import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const clientDir = path.join(root, 'client');
const outPath = path.join(root, 'public', 'index.html');

const JS_ORDER = [
  'i18n.js',
  'i18n-extra.js',
  'i18n-friendly.js',
  'crypto.js',
  'media.js',
  'markdown.js',
  'qr.js',
  'p2p.js',
  'ui.js',
  'app.js'
];

async function build() {
  const [template, css, ...scripts] = await Promise.all([
    fs.readFile(path.join(clientDir, 'template.html'), 'utf8'),
    fs.readFile(path.join(clientDir, 'styles.css'), 'utf8'),
    ...JS_ORDER.map((name) => fs.readFile(path.join(clientDir, 'js', name), 'utf8'))
  ]);

  const combinedJs = [
    '(() => {',
    "  'use strict';",
    ...scripts.map((src, i) => `\n  /* --- ${JS_ORDER[i]} --- */\n${src.trimEnd()}`),
    '})();'
  ].join('\n');

  const html = template
    .replace('/*__CSS__*/', () => css.trimEnd())
    .replace('/*__JS__*/', () => combinedJs);

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html, 'utf8');
  const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
  console.log(`[build] wrote ${outPath} (${kb} KB)`);
}

build().catch((err) => {
  console.error('[build] failed:', err);
  process.exit(1);
});
