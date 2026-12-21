#!/usr/bin/env node
import { createDrop, createOfflineCode, readDrop, revokeDrop } from '../lib/client.js';

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--burn') args.burn = true;
    else if (a === '--no-burn') args.burn = false;
    else if (a === '--offline') args.offline = true;
    else if (a === '--json') args.json = true;
    else if (a === '--text' || a === '-t') args.text = argv[++i] || '';
    else if (a === '--pass' || a === '-p') args.pass = argv[++i] || '';
    else if (a === '--ttl') args.ttl = Number(argv[++i] || 60);
    else if (a === '--out' || a === '-o') args.out = argv[++i] || '';
    else if (a === '--server') args.server = argv[++i];
    else args._.push(a);
  }
  return args;
}

async function readStdin() {
  if (process.stdin.isTTY) return '';
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

const cmd = process.argv[2];
const args = parseArgs(process.argv.slice(3));

async function main() {
  if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
    console.log([
      'TilePress CLI — zero-knowledge encrypted drops',
      '',
      'Usage:',
      '  tilepress send [file...] [--text "..."] [--ttl 60] [--burn|--no-burn] [--pass "..."] [--offline] [--json]',
      '  tilepress read <url|code> [--pass "..."] [--out ./downloads] [--json]',
      '  tilepress revoke <id> <deleteToken> [--server https://tilepress.app]',
      '',
      'Examples:',
      '  cat .env | tilepress send --burn --ttl 15',
      '  tilepress send report.pdf --ttl 60',
      '  tilepress read "https://tilepress.app/#abc123.key" --out ./files'
    ].join('\n'));
    return;
  }

  if (cmd === 'send') {
    const piped = await readStdin();
    const text = args.text ?? piped;
    if (args.offline) {
      const res = await createOfflineCode({ text, filePaths: args._, passphrase: args.pass || '' });
      console.log(args.json ? JSON.stringify(res, null, 2) : res.code);
      return;
    }
    const res = await createDrop({
      text,
      filePaths: args._,
      ttlMinutes: args.ttl || 60,
      burn: args.burn !== false,
      passphrase: args.pass || '',
      serverUrl: args.server
    });
    if (args.json) console.log(JSON.stringify(res, null, 2));
    else {
      console.log(res.url);
      console.error(`id=${res.id} storage=${res.storage} expires=${res.expiresAt}`);
      console.error(`deleteToken=${res.deleteToken}`);
    }
    return;
  }

  if (cmd === 'read') {
    const input = args._[0] || (await readStdin()).trim();
    const res = await readDrop({ input, passphrase: args.pass || '', outDir: args.out || '', serverUrl: args.server });
    if (args.json) console.log(JSON.stringify(res, null, 2));
    else {
      if (res.text) console.log(res.text);
      if (res.files.length) console.error('files:', res.files.map((f) => f.path || `${f.name} (${f.size}B)`).join(', '));
    }
    return;
  }

  if (cmd === 'revoke') {
    const [id, deleteToken] = args._;
    if (!id || !deleteToken) throw new Error('usage: tilepress revoke <id> <deleteToken>');
    const res = await revokeDrop({ id, deleteToken, serverUrl: args.server });
    console.log(JSON.stringify(res));
    if (!res.ok) process.exit(1);
    return;
  }

  throw new Error(`unknown_command: ${cmd}`);
}

main().catch((err) => {
  console.error(`[tilepress] ${err.message}`);
  process.exit(1);
});
