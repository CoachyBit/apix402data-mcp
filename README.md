# apix402data-mcp (`v6.1.1`)

**Multi-Ecosystem Autonomous HTTP 402 & Streamable HTTP MCP Backbone for Claude, OpenAI, Google Gemini, AWS, Cursor, Windsurf, and Cline** — connecting directly to **`https://apix402data.com`** (`245,000+` auto-indexed endpoints, `142,000+` dead/threat routes evicted, `9` public paid HTTP 402 resources, `47` routed capabilities via `POST /v1/route`, `7` MCP tools, and offline-verifiable **`X-x402-Proof`** Ed25519 RFC 7515 JWS receipts).

- **48/48 `x402-conformance` Verified:** Passed all 48 graded live protocol checks across all 6 paid routes (`PAYMENT-REQUIRED`, exact integer atomic USDC amounts, `Cache-Control: no-store`, and `Strict-Transport-Security`).
- **Zero-Wallet Start + Multi-Rail Settlement:** Start immediately with **zero crypto wallet** (`100` free calls/month per Free Highway door, `100` free routed calls/month on `x402f_` / `x402s_` Bearer keys, or Card / Apple Pay via Stripe MPP), or settle per call in **x402 USDC** across **Base, Solana, Polygon, and Arbitrum**.
- **`x402proof` (`X-x402-Proof`):** Every settled `200 OK` paid call emits an offline-verifiable Ed25519 RFC 7515 JWS receipt proving **Payment**, **Sale**, and **Data Freshness** (`payload_sha256`, `source_scraped_at`, `source_age_seconds`, `latest_accession`).

### Live Discovery & Verification Endpoints
- **Website & Live Observatory:** https://apix402data.com · https://apix402data.com/x402proof
- **Streamable HTTP MCP (7 Tools):** `https://apix402data.com/mcp`
- **OpenAPI 3.1 Spec (16 Public Paths):** https://apix402data.com/openapi.json
- **OpenAI Actions Spec (BearerAuth):** https://apix402data.com/openapi-gpt.json
- **x402 v2 Discovery Manifest (9 Paid Resources):** https://apix402data.com/.well-known/x402
- **Google A2A Agent Card & Ed25519 JWKS:** https://apix402data.com/.well-known/agent-card.json · https://apix402data.com/.well-known/jwks.json
- **LLM & Agent Manifest:** https://apix402data.com/llms.txt

---

## Multi-Ecosystem Quickstart (Claude, Cursor, Gemini CLI, OpenAI, AWS)

### Option A — Remote Streamable HTTP MCP (Zero Local Install)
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
      "args": ["-y", "apix402data-mcp@latest"]
    }
  }
}
```

### Option C — Gemini CLI / OpenAI Actions / AWS Agents
- **Google Gemini CLI Extension:** Install directly from `https://github.com/CoachyBit/apix402data-mcp` (`gemini-extension.json` + `/.well-known/agent-card.json`).
- **OpenAI Custom GPTs & Responses API:** Import `https://apix402data.com/openapi-gpt.json` (`BearerAuth`) or attach remote MCP `https://apix402data.com/mcp`.
- **AWS Bedrock / Strands / Lambda Agents:** Consume `https://apix402data.com/openapi.json` or `https://apix402data.com/mcp` with offline `X-x402-Proof` JWS audit verification via `/.well-known/jwks.json`.

---

## The 6 Standardized `*402` Doors (`/api/*` — Legacy Aliases Active)

All previously indexed paths (`/api/x402pilot`, `/api/gate402`, `/api/census`) remain 100% active aliases with identical pricing and schemas.

| # | Standardized Door | Active Route(s) | Free Quota / Metering | Paid Rate (Atomic USDC) | Modes & Purpose |
|---|---|---|---|---|---|
| 1 | **`pilot402`** | `POST /api/pilot402` (`POST /api/x402pilot`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Autonomous discovery, ranking, candidate routing, and failover execution (`discover`, `rank`, `route`, `execute`). |
| 2 | **`gateway402`** | `POST /api/gateway402` (`POST /api/gate402`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Multi-rail HTTP 402 wire & settlement layer (`quote`, `verify`, `guard` with `max_budget_usd`, `settle`, `receipt`). |
| 3 | **`verify402`** | `POST /api/verify402` | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Pre-spend conformance, EVM/Solana token risk, Ed25519 attestation, and audit bundles (`token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`). |
| 4 | **`intel402`** | `POST /api/intel402` | Paid from call #1 (`no-store`) | **`$0.02`** (`"20000"`) | Normalized live data & telemetry (`news`, `macro`, sub-ms `sec_edgar.db` `filings` with 60s accession-delta watcher, `rpc`, `bundle`). |
| 5 | **`demand402`** | `GET /api/demand402` | Paid from call #1 (`no-store`) | **`$0.10`** (`"100000"`) | Market-gap intelligence, pricing benchmarks, and 402 friction hotspots (`market=` isolated; `gaps`, `pricing_benchmarks`, `friction_hotspots`, `export`). |
| 6 | **`census402`** | `GET /api/census402` (`GET /api/census`) | Paid from call #1 (`no-store`, no pass discount) | **`$0.25`** (`"250000"`) summary · **`$1.00`** (`"1000000"`) `?scope=full` | Direct inline JSON pull of the SHA-256 verified ZSTD Parquet dataset binned by latency, uptime, price band, and capability. |

---

## `x402proof` — Offline-Verifiable `X-x402-Proof` JWS Receipts

Every settled `200 OK` paid call across `/api/*`, `/v1/intel/*`, `POST /v1/route`, and Streamable HTTP `POST /mcp` (also surfaced in MCP `result._meta["x402/tool_proof"]`) emits an Ed25519 (`EdDSA`) RFC 7515 compact JWS in the `X-x402-Proof` response header (skipped on free discovery and `400`/`402`/`410`/`503` responses), uniting three cryptographic proofs in one token:

1. **Proof of Payment:** `rail` (`base_usdc` / `stripe_mpp`), `payment_ref`, `amount_atomic`, `payer`
2. **Proof of Sale:** `order_id`, `resource`, `scope`, `price_usd`, `settled_at` (ISO-8601 UTC)
3. **Proof of Data (Freshness & Integrity):** canonical UTF-8 `payload_sha256`, `source_scraped_at`, `source_age_seconds`, `latest_accession` (or Parquet snapshot SHA-256)

```python
import hashlib, jwt, requests  # PyJWT[crypto]

jwks = jwt.PyJWKClient("https://apix402data.com/.well-known/jwks.json")
token = resp.headers["X-x402-Proof"]
key = jwks.get_signing_key_from_jwt(token)
claims = jwt.decode(token, key.key, algorithms=["EdDSA"])  # rejects "none"
assert claims["proof_of_data"]["payload_sha256"] == hashlib.sha256(resp.content).hexdigest()
```

Full specification & Node/Python verifiers: https://apix402data.com/x402proof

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

`web_search`, `company_filings`, `news_feed`, `crypto_news`, `clean_url`, `evm_gas`, `rpc_consensus`, `rpc_proxy`, `token_prices`, `evm_wallet_holdings`, `evm_tx_decode`, `token_risk`, `token_snapshot`, `rug_radar`, `preflight_402`, `execution_firewall`, `approval_purge`, `payment_guard`, `wallet_attest`, `agent_preflight`, `reputation_mesh`, `gas_sponsor_check`, `solana_priority_fee`, `solana_jupiter_quote`, `solana_tx_decode`, `solana_wallet_holdings`, `solana_token_risk`, `polymarket_markets`, `whale_flows`, `package_audit`, `domain_health`, `state_gate`, `nonce_unstick`, `state_attestation`, `zk_receipt_verify`, `discover_endpoints`, `execute_clearinghouse`, `flow_dag`, `chat_completions`, `route_select`, `vault_keys`, `vault_revoke`, `vault_ledger`, `assure_stats`, `mesh_contracts`, `gate_register`, `gate_catalog`

### Examples

```bash
# 1. Pre-Spend Discovery via pilot402 (100/mo Free)
curl -sS -X POST https://apix402data.com/api/pilot402   -H "Content-Type: application/json"   -d '{"mode": "discover", "params": {"q": "solana rpc"}}'

# 2. Sub-ms SEC Filings with Accession-Delta Freshness via POST /v1/route
curl -sS -X POST https://apix402data.com/v1/route   -H "Content-Type: application/json"   -H "Authorization: Bearer $X402_SESSION_TOKEN"   -d '{"capability": "company_filings", "params": {"ticker": "COST"}}'

# 3. Direct HTTP 402 Census Pull ($0.25 Summary / $1.00 Full)
curl -i "https://apix402data.com/api/census402"
curl -i "https://apix402data.com/api/census402?scope=full"
```

---

## Architecture Naming Reference

- **Public Doors (`*402`):** `pilot402`, `gateway402`, `verify402`, `intel402`, `demand402`, `census402` (plus `/v1/*` & `/mcp`)
- **Internal Backbone (`x402*`):** `x402proof`, `x402veto`, `x402sentinel`, `x402arbiter`, `x402recon`, `x402warden`, `x402librarian`, `x402scraper`

## License

MIT — [https://apix402data.com](https://apix402data.com)
