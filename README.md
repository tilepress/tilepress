# TilePress

Zero-knowledge encrypted notes, 15 MB binary file/media drops, and unlimited direct WebRTC P2P file transfer.

**Live:** https://tilepress.app  
**CLI & MCP:** [`@aipp/tilepress-mcp`](https://www.npmjs.com/package/@aipp/tilepress-mcp)  
**Author:** N. Vermeer ([info@tilepress.app](mailto:info@tilepress.app))

---

## Features

- **Drop (≤ 15 MB):** Client-side `AES-GCM` encryption inside a compact binary v3 envelope (`TP\x03\x00`, zero inner Base64 bloat). Supports Markdown notes, images (auto-compressed to WebP above `650 KB`), short videos, and arbitrary files (served strictly as download-only `application/octet-stream`).
- **Keys stay in `#hash`:** Automatically generated 128-bit keys live inside the URL fragment and never cross HTTP.
- **RAM-only Burn-after-Read:** Ephemeral notes skip PostgreSQL and disk backups completely and are atomically destroyed on first read (with non-destructive `/meta` preview-bot protection).
- **Live P2P (Unlimited):** Direct device-to-device WebRTC DataChannel streaming (`64 KB` chunks with backpressure, multi-file queue, 16 MB Blob compaction, optional `showSaveFilePicker` direct-to-disk streaming).
- **Offline Mode & QR Codes:** Self-contained `~...` codes and pure-JS ISO/IEC 18004 inline SVG QR codes.
- **Sender Revoke:** Immediate link destruction via timing-safe `X-Delete-Token`.
- **Zero Tracking:** No accounts, no cookies, no analytics, no `localStorage`, strict `Content-Security-Policy`.
- **7 Languages:** `en`, `de`, `es`, `fr`, `pt`, `ru`, `tr`.

---

## Project Structure

```text
src/       3-tier Node.js 22 backend (server -> service -> repository, pg + zod)
client/    Zero-dependency modular frontend compiled to a single HTML file
scripts/   build-client.mjs bundler
public/    Compiled single-file app, /about, /terms, manifest.json, icons
cli/       Zero-dependency local CLI & stdio MCP server
```

## Quick Start

```bash
npm install
npm run build
cp .env.example .env
npm start
```

### Local CLI & MCP (Zero-Knowledge)

```bash
# Send from terminal
npx -y -p @aipp/tilepress-mcp tilepress send --text "secret" --burn --ttl 15
npx -y -p @aipp/tilepress-mcp tilepress send report.pdf --ttl 60

# Read & decrypt locally
npx -y -p @aipp/tilepress-mcp tilepress read "https://tilepress.app/#abc123.key" --out ./downloads
```

```json
{
  "mcpServers": {
    "tilepress": {
      "command": "npx",
      "args": ["-y", "@aipp/tilepress-mcp"]
    }
  }
}
```

## License

MIT
