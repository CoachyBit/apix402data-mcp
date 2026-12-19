# Cline One-Click Installation Guide (`apix402data-mcp`)

`apix402data-mcp` requires **zero API keys**, **zero account signup**, and **zero environment variables** to install and run (includes **100 free calls/month** on the Free Highway across discovery, routing, and conformance preflight, plus free `get_catalog`, `subscribe`, and `unsubscribe`).

## Option A — Recommended Local `npx` Setup (`cline_mcp_settings.json`)

Add the following entry to `mcpServers` in Cline's `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "apix402data": {
      "command": "npx",
      "args": [
        "-y",
        "apix402data-mcp"
      ]
    }
  }
}
```

## Option B — Direct Remote Streamable-HTTP Server (Zero Local Node Process)

In Cline -> **MCP Servers** -> **Remote Servers**, add:
- **Server Name**: `apix402data`
- **Server URL**: `https://apix402data.com/mcp`

## Verification Test After Setup
Call the free `get_catalog` tool (`{"limit": 5}`) to confirm connectivity and view active verified endpoints from the 239,600+ auto-discovered index.
