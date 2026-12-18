# apix402data-mcp (`v5.14.3`)

**Zero-Wallet & Multi-Chain HTTP 402 MCP Server for Claude Code, Cursor, Windsurf, OpenAI, and Gemini** — connecting directly to **`https://apix402data.com`** (`9` public paid HTTP 402 resources, `47` routed capabilities via `POST /v1/route`, and `7` MCP tools).

Start immediately with **zero crypto wallet** (`100` free calls/month per Free Highway door, `100` free routed calls/month on `x402f_` / `x402s_` Bearer keys, or Card / Apple Pay via Stripe), or settle autonomously per call in **x402 USDC** across **Base, Solana, Polygon, and Arbitrum**.

- **Website:** https://apix402data.com
- **Streamable HTTP MCP (7 Tools):** `https://apix402data.com/mcp`
- **OpenAPI 3.1 Spec (16 Public Paths):** https://apix402data.com/openapi.json
- **OpenAI Actions Spec (BearerAuth):** https://apix402data.com/openapi-gpt.json
- **x402 v2 Discovery Manifest (9 Paid Resources):** https://apix402data.com/.well-known/x402
- **Agent Card & JWKS:** https://apix402data.com/.well-known/agent-card.json · https://apix402data.com/.well-known/jwks.json

---

## 3-Line IDE Quickstart (Claude Code, Cursor, Windsurf)

### Option A — Remote Streamable HTTP MCP (Zero Install)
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
*(Optional: pass `"headers": {"Authorization": "Bearer x402s_..."}` for prepaid Session Pass or `x402f_...` free-tier metering.)*

### Option B — Local `npx` Stdio Bridge
```json
{
  "mcpServers": {
    "apix402data": {
      "command": "npx",
      "args": ["-y", "apix402data-mcp"]
    }
  }
}
```

---

## The 6 `/api/*` HTTP 402 Doors

| # | HTTP Door | Free Quota / Metering | Paid Rate (Atomic USDC) | Modes & Purpose |
|---|---|---|---|---|
| 1 | `POST /api/x402pilot` | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Autonomous discovery, ranking, candidate routing, and failover execution (`discover`, `rank`, `route`, `execute`). |
| 2 | `POST /api/gate402` | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Multi-rail HTTP 402 wire & settlement layer (`quote`, `verify`, `guard`, `settle`, `receipt`). |
| 3 | `POST /api/verify402` | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Pre-spend conformance, EVM/Solana token risk, Ed25519 attestation, and audit bundles (`token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`). |
| 4 | `POST /api/intel402` | Paid from call #1 (`no-store`) | **`$0.02`** (`"20000"`) | Normalized live data & telemetry (`news`, `macro`, `filings`, `rpc`, `bundle`). |
| 5 | `GET /api/demand402` | Paid from call #1 (`no-store`) | **`$0.10`** (`"100000"`) | Market-gap intelligence, pricing benchmarks, and 402 friction hotspots (`market=` isolated; `gaps`, `pricing_benchmarks`, `friction_hotspots`, `export`). |
| 6 | `GET /api/census` | Paid from call #1 (`no-store`, no pass discount) | **`$0.25`** (`"250000"`) summary · **`$1.00`** (`"1000000"`) `?scope=full` | Direct inline JSON pull of the SHA-256 verified ZSTD Parquet dataset binned by latency, uptime, price band, and capability. |

---

## The 7 `/v1/*` Doors & 7 MCP Tools

| # | HTTP Door | MCP Tool | Pricing & Metering | Purpose |
|---|---|---|---|---|
| 1 | `GET /v1/intel/demand` | `intel_demand` | **`$0.10` / call** (`"100000"`, HTTP `402` from call #1) | Clean non-synthetic buyer demand heatmaps (`is_synthetic_probe = 0` only), category revenue share, and unmet demand queries. |
| 2 | `GET /v1/intel/benchmarks` | `intel_benchmarks` | **`$0.10` / call** (`"100000"`, HTTP `402` from call #1) | Clean non-synthetic endpoint latency, uptime, and atomic price percentiles across active supply and ZSTD Parquet partitions. |
| 3 | `GET /v1/intel/sellers` | `intel_sellers` | **`$0.05` / call** (`"50000"`, HTTP `402` from call #1) | Clean non-synthetic seller reliability rollups, active supply counts (excluding retired routes), and quarantine frequencies. |
| 4 | `POST /v1/route` | `route_x402` | **100 free calls/month** on `x402f_` / `x402s_` keys (`X-Free-Tier-Remaining`), rolling over to **`$0.01–$0.02`** HTTP `402` on call #101 | Consolidated capability gateway routing to all **47 active capabilities** with QA floor enforcement and circuit-breaker checks. |
| 5 | `GET /v1/catalog` | `get_catalog` | **`$0.00` Free** | Active-only discovery catalog (`retired_excluded: true`) with QA scores, integer atomic pricing, and accepted networks. |
| 6 | `POST /v1/subscribe` | `subscribe` | **`$0.00` Free** | Idempotent webhook subscription upsert (`status = 'active'`) for endpoint health and grade-drop alerts. |
| 7 | `POST /v1/unsubscribe` | `unsubscribe` | **Permanently `$0.00` Free** | Immediate, un-vetoed, non-deleting opt-out (`status = 'unsubscribed'`). |

*(Plus 3 free root endpoints: `GET /.well-known/jwks.json`, `GET /.well-known/agent-card.json`, and `GET /healthz`.)*

---

## `POST /v1/route` (`route_x402`) — 47 Consolidated Capabilities

Pass any of the 47 explicit `capability` enum slugs to `POST https://apix402data.com/v1/route` (or the `route_x402` MCP tool):

`web_search`, `company_filings`, `news_feed`, `crypto_news`, `clean_url`, `evm_gas`, `rpc_consensus`, `rpc_proxy`, `token_prices`, `evm_wallet_holdings`, `evm_tx_decode`, `token_risk`, `token_snapshot`, `rug_radar`, `preflight_402`, `execution_firewall`, `approval_purge`, `payment_guard`, `wallet_attest`, `agent_preflight`, `reputation_mesh`, `gas_sponsor_check`, `solana_priority_fee`, `solana_jupiter_quote`, `solana_tx_decode`, `solana_wallet_holdings`, `solana_token_risk`, `polymarket_markets`, `whale_flows`, `package_audit`, `domain_health`, `state_gate`, `nonce_unstick`, `state_attestation`, `zk_receipt_verify`, `discover_endpoints`, `execute_clearinghouse`, `flow_dag`, `chat_completions`, `route_select`, `vault_keys`, `vault_revoke`, `vault_ledger`, `assure_stats`, `mesh_contracts`, `gate_register`, `gate_catalog`

### Example — Pre-Spend Discovery via `POST /api/x402pilot` (`100/mo` Free)
```bash
curl -sS -X POST https://apix402data.com/api/x402pilot \
  -H "Content-Type: application/json" \
  -d '{"mode": "discover", "query": "solana rpc"}'
```

### Example — Calling `POST /v1/route`
```bash
curl -sS -X POST https://apix402data.com/v1/route \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"capability": "company_filings", "params": {"ticker": "NVDA"}}'
```

### Example — Direct HTTP 402 Census Pull (`$0.25` Summary / `$1.00` Full)
```bash
curl -i "https://apix402data.com/api/census"
curl -i "https://apix402data.com/api/census?scope=full"
```

---

## License

MIT — [https://apix402data.com](https://apix402data.com)
