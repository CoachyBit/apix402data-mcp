---
name: apix402data
description: Connect to apix402data.com (v6.1.0) over Streamable HTTP MCP (https://apix402data.com/mcp, 7 MCP tools) or HTTP 402 REST (9 public paid HTTP 402 resources across standardized *402 doors + 47 routed capabilities via POST /v1/route + X-x402-Proof Ed25519 JWS receipts).
---

# apix402data.com — Multi-Ecosystem HTTP 402 & MCP Skill Guide (`v6.1.0`)

Connect via Streamable HTTP MCP at `https://apix402data.com/mcp` (`npx -y apix402data-mcp@latest` for stdio; optional `Authorization: Bearer x402s_...` or `x402f_...`) or direct HTTP (`https://apix402data.com/openapi.json` and `https://apix402data.com/openapi-gpt.json`). Independently verified **48/48 PASSED** on `x402-conformance` with full `Strict-Transport-Security` and `Cache-Control: no-store` enforcement.

## 1. The 6 Standardized `*402` Doors (`/api/*` — Legacy Aliases Active)
1. **`pilot402`** (`POST /api/pilot402`, alias `POST /api/x402pilot`) — **100/mo free**, then `$0.005` overflow (`"5000"` atomic USDC). Autonomous discovery, ranking, routing, and failover execution (`discover`, `rank`, `route`, `execute`) across `242,100+` auto-indexed endpoints (`141,300+` dead/threat routes evicted).
2. **`gateway402`** (`POST /api/gateway402`, alias `POST /api/gate402`) — **100/mo free**, then `$0.005` overflow (`"5000"` atomic USDC). Multi-rail HTTP 402 wire/payment layer (`quote`, `verify`, `guard` supporting `max_budget_usd` & `max_acceptable_usd`, `settle`, `receipt`).
3. **`verify402`** (`POST /api/verify402`) — **100/mo free**, then `$0.005` overflow (`"5000"` atomic USDC). Pre-spend conformance, token risk, Ed25519 attestation, and audit bundles (`token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`).
4. **`intel402`** (`POST /api/intel402`) — **`$0.02` paid-only** (`"20000"` atomic USDC). Normalized live data & telemetry (`news`, `macro`, sub-ms `sec_edgar.db` `filings` with 60s SEC `getcurrent` accession-delta freshness, `rpc`, `bundle`).
5. **`demand402`** (`GET /api/demand402`) — **`$0.10` paid-only** (`"100000"` atomic USDC). Market gaps, pricing benchmarks, and 402 friction hotspots (`market=` isolated; `gaps`, `pricing_benchmarks`, `friction_hotspots`, `export`).
6. **`census402`** (`GET /api/census402`, alias `GET /api/census`) — **`$0.25`/pull summary** (`"250000"` atomic USDC); `?scope=full` **`$1.00`/pull** (`"1000000"` atomic USDC; inline JSON with `Cache-Control: no-store`, excluded from prepaid pass discounts).

## 2. `x402proof` — Offline-Verifiable `X-x402-Proof` JWS Receipts
Every settled `200 OK` paid call emits a compact Ed25519 (`EdDSA`) RFC 7515 JWS in the `X-x402-Proof` header (docs: `https://apix402data.com/x402proof`), verifiable offline against `https://apix402data.com/.well-known/jwks.json` (always verify `kid` and reject `"none"` alg):
- **Proof of Payment:** `rail` (`base_usdc` / `stripe_mpp`), `payment_ref`, `amount_atomic`, `payer`
- **Proof of Sale:** `order_id`, `resource`, `scope`, `price_usd`, `settled_at`
- **Proof of Data (Freshness & Integrity):** `payload_sha256`, `source_scraped_at`, `source_age_seconds`, `latest_accession` (or ZSTD Parquet snapshot SHA-256)

## 3. The 7 `/v1/*` Doors & 7 MCP Tools
1. `GET /v1/intel/demand` (`intel_demand`, `$0.10` / `"100000"`, HTTP 402 from call #1) — Clean non-synthetic buyer demand intelligence (`is_synthetic_probe = 0` only).
2. `GET /v1/intel/benchmarks` (`intel_benchmarks`, `$0.10` / `"100000"`, HTTP 402 from call #1) — Clean latency, uptime, and atomic price percentiles.
3. `GET /v1/intel/sellers` (`intel_sellers`, `$0.05` / `"50000"`, HTTP 402 from call #1) — Clean seller reliability rankings and quarantine frequencies.
4. `POST /v1/route` (`route_x402`, **100 free calls/month** on `x402f_`/`x402s_` Bearer keys, `$0.01-$0.02` rollover on call #101) — Consolidated gateway across all **47 capabilities**: `web_search`, `company_filings`, `news_feed`, `crypto_news`, `clean_url`, `evm_gas`, `rpc_consensus`, `rpc_proxy`, `token_prices`, `evm_wallet_holdings`, `evm_tx_decode`, `token_risk`, `token_snapshot`, `rug_radar`, `preflight_402`, `execution_firewall`, `approval_purge`, `payment_guard`, `wallet_attest`, `agent_preflight`, `reputation_mesh`, `gas_sponsor_check`, `solana_priority_fee`, `solana_jupiter_quote`, `solana_tx_decode`, `solana_wallet_holdings`, `solana_token_risk`, `polymarket_markets`, `whale_flows`, `package_audit`, `domain_health`, `state_gate`, `nonce_unstick`, `state_attestation`, `zk_receipt_verify`, `discover_endpoints`, `execute_clearinghouse`, `flow_dag`, `chat_completions`, `route_select`, `vault_keys`, `vault_revoke`, `vault_ledger`, `assure_stats`, `mesh_contracts`, `gate_register`, `gate_catalog`.
5. `GET /v1/catalog` (`get_catalog`, `$0.00` free) — Active discovery catalog (`retired_excluded: true`).
6. `POST /v1/subscribe` (`subscribe`, `$0.00` free) — Idempotent webhook alert subscription upsert (`status = 'active'`).
7. `POST /v1/unsubscribe` (`unsubscribe`, `$0.00` free) — Permanently free, un-vetoed, non-deleting webhook opt-out (`status = 'unsubscribed'`).

## 4. Free Root Endpoints
- `GET /.well-known/jwks.json` — Public Ed25519 JWKS verification keys (`X-x402-Proof` offline verification)
- `GET /.well-known/agent-card.json` — A2A / Agent discovery card (9 public paid HTTP 402 resources)
- `GET /healthz` — Service liveness and deep health check
