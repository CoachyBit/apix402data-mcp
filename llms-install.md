# One-Click MCP Installation Guide (`apix402data-mcp` `v6.1.7`)

`apix402data-mcp` installs and runs without a key, an account or environment variables. Without a key the tools `get_catalog`, `subscribe` and `unsubscribe` are free. The other four need a pass, a key or a payment: `route_x402` has 100 free calls a month with a free pass from https://apix402data.com/trial (an email address, no card) or a free key from `POST https://apix402data.com/v1/free-key`; the three `intel_*` tools are paid from the first call. The smart router `pilot402` (`POST /api/x402pilot`, 100 free calls a month each caller, without a key) is plain HTTP and not an MCP tool. Every settled paid call includes an offline-verifiable Ed25519 RFC 7515 JWS receipt in `X-x402-Proof` (`https://apix402data.com/x402proof`).

## Option A — Direct Remote Streamable-HTTP Server (Zero Local Node Process)

Claude Code, Cursor and Windsurf:
```json
{
  "mcpServers": {
    "apix402data": {
      "type": "http",
      "url": "https://apix402data.com/mcp"
    }
  }
}
```

**Cline** needs another `type`. With `"http"`, Cline refuses the whole settings file and loads none of the user's MCP servers; without a `type` it cannot connect:
```json
{
  "mcpServers": {
    "apix402data": {
      "type": "streamableHttp",
      "url": "https://apix402data.com/mcp"
    }
  }
}
```

To use a pass or key, add `"headers": {"Authorization": "Bearer x402s_..."}` beside `url`.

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

To use a pass or key here, add `"env": {"X402_SESSION_TOKEN": "x402s_..."}` beside `args`.

## Verification Test After Setup
Call the free `get_catalog` tool (`{"limit": 5}`) to confirm connectivity and view active verified endpoints from the `270,000+` auto-discovered Multi-Ecosystem index.
