#!/usr/bin/env node
import readline from 'node:readline';
import { createDrop, createOfflineCode, readDrop, revokeDrop } from '../lib/client.js';

const TOOLS = [
  {
    name: 'tilepress_send',
    description: 'Encrypt text and/or local files locally (AES-GCM, v3 binary envelope) and upload ciphertext to TilePress. The decryption key stays in the #hash URL fragment and never touches the server.',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Optional Markdown or plain text secret.' },
        filePaths: { type: 'array', items: { type: 'string' }, description: 'Optional local file paths (max 15 MB total).' },
        ttlMinutes: { type: 'number', description: 'Expiration in minutes (5 to 1440). Default: 60.' },
        burn: { type: 'boolean', description: 'RAM-only burn-after-read. Default: true.' },
        passphrase: { type: 'string', description: 'Optional extra passphrase lock (PBKDF2 SHA-256).' }
      }
    }
  },
  {
    name: 'tilepress_read',
    description: 'Fetch ciphertext from TilePress (or parse an offline ~... code) and decrypt it strictly locally.',
    inputSchema: {
      type: 'object',
      properties: {
        input: { type: 'string', description: 'TilePress #id.key URL, ID, or offline ~... code.' },
        passphrase: { type: 'string', description: 'Passphrase if locked.' },
        outDir: { type: 'string', description: 'Optional directory to save decrypted attachments.' }
      },
      required: ['input']
    }
  },
  {
    name: 'tilepress_offline',
    description: 'Create a self-contained offline TilePress (~...) code with zero network calls.',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string' },
        filePaths: { type: 'array', items: { type: 'string' } },
        passphrase: { type: 'string' }
      }
    }
  },
  {
    name: 'tilepress_revoke',
    description: 'Immediately destroy an active TilePress drop using its deleteToken.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        deleteToken: { type: 'string' }
      },
      required: ['id', 'deleteToken']
    }
  }
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

async function handleRpc(req) {
  const { id, method, params = {} } = req;
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'tilepress-mcp', version: '1.0.0' }
      }
    });
  }
  if (method === 'notifications/initialized') return;
  if (method === 'tools/list') {
    return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  }
  if (method === 'tools/call') {
    const args = params.arguments || {};
    try {
      let data;
      if (params.name === 'tilepress_send') data = await createDrop(args);
      else if (params.name === 'tilepress_read') data = await readDrop(args);
      else if (params.name === 'tilepress_offline') data = await createOfflineCode(args);
      else if (params.name === 'tilepress_revoke') data = await revokeDrop(args);
      else throw new Error(`unknown_tool:${params.name}`);
      return send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] }
      });
    } catch (err) {
      return send({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: String(err.message || err) }] }
      });
    }
  }
  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRpc(JSON.parse(trimmed));
  } catch {}
});
