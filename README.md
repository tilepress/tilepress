<p align="center">
  <a href="https://tilepress.app">
    <img src="public/og.png" alt="TilePress — Send it once. Leave no trace." width="760" />
  </a>
</p>

<h1 align="center">TilePress</h1>

<p align="center">
  Zero-knowledge encrypted notes, <strong>15 MB binary file/media drops</strong>, and <strong>unlimited direct WebRTC P2P transfer</strong>.<br/>
  Keys live inside your <code>#hash</code> URL fragment and never touch the server.
</p>

<p align="center">
  <a href="https://tilepress.app"><img src="https://img.shields.io/badge/Live-tilepress.app-111111?style=flat-square" alt="Live App"></a>
  <a href="https://www.npmjs.com/package/@aipp/tilepress-mcp"><img src="https://img.shields.io/badge/npm-%40aipp%2Ftilepress--mcp-c84b31?style=flat-square" alt="npm CLI & MCP"></a>
  <img src="https://img.shields.io/badge/Tracking-Zero_Cookies-1b6b4d?style=flat-square" alt="Zero Tracking">
  <img src="https://img.shields.io/badge/Languages-7-5e5c56?style=flat-square" alt="7 Languages">
  <img src="https://img.shields.io/badge/License-MIT-5e5c56?style=flat-square" alt="MIT License">
</p>

---

## Why TilePress?

Most day-to-day secrets (`.env` snippets, API keys, screenshots, temporary PDFs) end up archived forever in chat apps and email threads. TilePress is a calm, Swiss-minimalist utility built for one-time sharing with **privacy by architecture**:

| Feature | How it works |
| :--- | :--- |
| **Drop (`≤ 15 MB`)** | Client-side `AES-GCM` encryption in a compact **binary v3 envelope** (`TP\x03\x00`, zero inner Base64 bloat). Notes (Markdown), images (auto-compressed to WebP above `650 KB`), short videos, and arbitrary files (served strictly as download-only `application/octet-stream`). |
| **Keys stay in `#hash`** | Random 128-bit keys live inside the URL fragment — browsers never send fragments over HTTP. Optional custom passphrase uses `PBKDF2 (SHA-256, 210k)` + `AES-256-GCM`. |
| **RAM-only Burn-after-Read** | Ephemeral notes skip PostgreSQL and disk backups completely and are atomically destroyed on first read, protected by non-destructive `/meta` preview-bot checks. |
| **Live P2P (Unlimited)** | Direct device-to-device WebRTC DataChannel streaming (`64 KB` chunks, backpressure, multi-file queue, optional direct-to-disk streaming via `showSaveFilePicker`). |
| **Sender Revoke & Countdown** | Destroy any active link early with a timing-safe `X-Delete-Token` and monitor live expiration directly on the link card. |
| **Offline Mode & QR** | Self-contained `~...` codes, downloadable `.txt` files, and pure-JS ISO/IEC 18004 inline SVG QR codes. |
| **Zero Tracking** | No accounts, no cookies, no analytics, no `localStorage`, strict `Content-Security-Policy` with `frame-ancestors 'none'`. |

---

## CLI & Local Stdio MCP (Zero-Knowledge)

Use TilePress directly from your terminal or AI coding agents (Claude Desktop, Cursor, Antigravity) with zero external dependencies. Encryption and decryption run **100% on your device**:

```bash
# Send a secret or file (RAM-only burn-after-read)
npx -y -p @aipp/tilepress-mcp tilepress send --text "temporary secret" --burn --ttl 15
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

---

## Self-Hosting

```bash
git clone https://github.com/tilepress/tilepress.git
cd tilepress
cp .env.example .env
docker compose -f docker-compose.example.yml up -d --build
```

### Structure

```text
src/       3-tier Node.js 22 backend (server -> service -> repository, pg + zod)
client/    Zero-dependency modular frontend compiled to a single HTML file
scripts/   build-client.mjs bundler
public/    Compiled single-file app, /about, /terms, manifest.json, icons
cli/       Zero-dependency local CLI & stdio MCP server
```

---

## Custom Domain & White-Label

The core web app, Live P2P, and CLI/MCP are free for everyone. For teams needing their own subdomain (`drop.yourcompany.com`), up to 250 MB Drops, 30-day retention, TURN-backed P2P relay, or a white-labeled self-hosted deployment, see **[Pricing & White-Label](https://tilepress.app/about#pricing)** or email **[info@tilepress.app](mailto:info@tilepress.app)**.

---

<p align="center">
  Built by <strong>N. Vermeer</strong> · <a href="https://tilepress.app">tilepress.app</a> · <a href="https://tilepress.app/about">About</a> · <a href="https://tilepress.app/terms">Terms</a>
</p>