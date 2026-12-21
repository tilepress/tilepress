# @aipp/tilepress-mcp

Zero-dependency local CLI and **stdio MCP server** for [TilePress](https://tilepress.app).  
Encryption and decryption run **100% locally** on your machine using native Node.js `crypto` (AES-GCM, PBKDF2 SHA-256 210k iterations, binary v3 envelope). Keys live strictly inside the `#hash` URL fragment and never touch the server.

## CLI Usage

```bash
# Send a secret piped from stdin as a RAM-only 15 min burn note
cat .env | npx -y -p @aipp/tilepress-mcp tilepress send --burn --ttl 15

# Send text or a file (up to 15 MB)
npx -y -p @aipp/tilepress-mcp tilepress send --text "temporary secret" --burn --ttl 30
npx -y -p @aipp/tilepress-mcp tilepress send report.pdf --ttl 60

# Read & decrypt locally (keys never leave your device)
npx -y -p @aipp/tilepress-mcp tilepress read "https://tilepress.app/#abc123.key" --out ./downloads

# Generate a zero-network offline code (~...)
npx -y -p @aipp/tilepress-mcp tilepress send --text "offline note" --offline

# Destroy a link immediately using its deleteToken
npx -y -p @aipp/tilepress-mcp tilepress revoke abc123 <deleteToken>
```

## MCP Configuration (Local stdio)

Add to Claude Desktop, Cursor, or Antigravity MCP config:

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

### Tools Exposed
- `tilepress_send` — encrypt text/files locally and upload ciphertext only (returns `#id.key` URL + `deleteToken`)
- `tilepress_read` — fetch and decrypt `#id.key` links or offline `~...` codes strictly locally
- `tilepress_offline` — generate zero-network `~...` codes
- `tilepress_revoke` — destroy an active link immediately with its `deleteToken`

## Environment Variables
- `TILEPRESS_URL` — optional custom TilePress server base URL (default: `https://tilepress.app`)

## Security Model
- Zero external npm dependencies (auditable Node.js built-ins only)
- Binary v3 envelope (`TP\x03\x00`) compatible with the TilePress web app
- Keys stay inside `#hash` URL fragments and are never sent over HTTP
