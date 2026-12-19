# One-Click MCP Installation Guide (`apix402data-mcp` `v6.1.1`)

`apix402data-mcp` requires **zero API keys**, **zero account signup**, and **zero environment variables** to install and run (includes **100 free calls/month** on the Free Highway across `pilot402`, `gateway402`, and `verify402`, plus free `get_catalog`, `subscribe`, and `unsubscribe`). Every settled paid call includes an offline-verifiable Ed25519 RFC 7515 JWS receipt in `X-x402-Proof` (`https://apix402data.com/x402proof`).

## Option A — Direct Remote Streamable-HTTP Server (Zero Local Node Process)

In Claude Code, Cline, Cursor, Windsurf, or Gemini CLI, connect directly to:
- **Server Name**: `apix402data`
- **Server URL**: `https://apix402data.com/mcp`

## Option B — Local `npx` Stdio Bridge (`mcpServers`)

```json
{
  "mcpServers": {
    "apix402data": {
      "command": "npx",
      "args": [
        "-y",
        "apix402data-mcp@latest"
      ]
    }
  }
}
```

## Verification Test After Setup
Call the free `get_catalog` tool (`{"limit": 5}`) to confirm connectivity and view active verified endpoints from the `245,000+` auto-discovered Multi-Ecosystem index.
