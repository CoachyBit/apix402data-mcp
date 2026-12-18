# apix402data-mcp (`v5.14.2`)

**Zero-Wallet & Multi-Chain x402 MCP Server for Claude Code, Cursor, Windsurf, OpenAI, and Gemini** — connecting directly to the **7-door `https://apix402data.com` backbone**.

Start immediately with **zero crypto wallet** (`100` free routed calls/month on `x402f_` / `x402s_` Bearer keys or Card / Apple Pay via Stripe), or settle autonomously per call in **x402 USDC** across **Base, Solana, Polygon, and Arbitrum**.

- **Website:** https://apix402data.com
- **Streamable HTTP MCP:** `https://apix402data.com/mcp`
- **OpenAPI 3.1 Spec (7 Doors):** https://apix402data.com/openapi.json
- **OpenAI Actions Spec (7 Doors, BearerAuth):** https://apix402data.com/openapi-gpt.json
- **x402 v2 Discovery Manifest:** https://apix402data.com/.well-known/x402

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

## The 7 Public HTTP Doors & 7 MCP Tools

| # | HTTP Door | MCP Tool | Pricing & Metering | Purpose |
|---|---|---|---|---|
| 1 | `GET /v1/intel/demand` | `intel_demand` | **`$0.10` / call** (HTTP `402` from call #1, excluded from free tier) | Clean non-synthetic buyer demand heatmaps (`is_synthetic_probe = 0` only), category revenue share, and unmet demand queries. |
| 2 | `GET /v1/intel/benchmarks` | `intel_benchmarks` | **`$0.02` / call** (HTTP `402` from call #1, excluded from free tier) | Clean non-synthetic endpoint latency, uptime, and atomic price percentiles across active supply and ZSTD Parquet partitions. |
| 3 | `GET /v1/intel/sellers` | `intel_sellers` | **`$0.05` / call** (HTTP `402` from call #1, excluded from free tier) | Clean non-synthetic seller reliability rollups, active supply counts (excluding retired routes), and quarantine frequencies. |
| 4 | `POST /v1/route` | `route_x402` | **100 free calls/month** on `x402f_` / `x402s_` keys (`X-Free-Tier-Remaining`), rolling over to **`$0.01–$0.02`** HTTP `402` on call #101 | Consolidated capability gateway routing to all **47 active capabilities** with QA floor enforcement and circuit-breaker checks. |
| 5 | `GET /v1/catalog` | `get_catalog` | **`$0.00` Free** | Active-only discovery catalog (`retired_excluded: true`) with QA scores, integer atomic pricing, and accepted networks. |
| 6 | `POST /v1/subscribe` | `subscribe` | **`$0.00` Free** | Idempotent webhook subscription upsert (`status = 'active'`) for endpoint health and grade-drop alerts. |
| 7 | `POST /v1/unsubscribe` | `unsubscribe` | **Permanently `$0.00` Free** | Immediate, un-vetoed, non-deleting opt-out (`status = 'unsubscribed'`). |

---

## `POST /v1/route` (`route_x402`) — 47 Consolidated Capabilities

Pass any of the 47 explicit `capability` enum slugs to `POST https://apix402data.com/v1/route` (or the `route_x402` MCP tool):

`web_search`, `company_filings`, `news_feed`, `crypto_news`, `clean_url`, `evm_gas`, `rpc_consensus`, `rpc_proxy`, `token_prices`, `evm_wallet_holdings`, `evm_tx_decode`, `token_risk`, `token_snapshot`, `rug_radar`, `preflight_402`, `execution_firewall`, `approval_purge`, `payment_guard`, `wallet_attest`, `agent_preflight`, `reputation_mesh`, `gas_sponsor_check`, `solana_priority_fee`, `solana_jupiter_quote`, `solana_tx_decode`, `solana_wallet_holdings`, `solana_token_risk`, `polymarket_markets`, `whale_flows`, `package_audit`, `domain_health`, `state_gate`, `nonce_unstick`, `state_attestation`, `zk_receipt_verify`, `discover_endpoints`, `execute_clearinghouse`, `flow_dag`, `chat_completions`, `route_select`, `vault_keys`, `vault_revoke`, `vault_ledger`, `assure_stats`, `mesh_contracts`, `gate_register`, `gate_catalog`

### Example — Calling `POST /v1/route`
```bash
curl -sS -X POST https://apix402data.com/v1/route \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"capability": "company_filings", "params": {"ticker": "NVDA"}}'
```

### Example — Reading the Active Discovery Catalog (`$0.00`)
```bash
curl -sS "https://apix402data.com/v1/catalog?limit=25"
```

---

## License

MIT — [https://apix402data.com](https://apix402data.com)
