---
name: apix402data
description: Connect to apix402data.com (skill v6.1.7) over Streamable HTTP MCP (https://apix402data.com/mcp, 7 MCP tools) or HTTP 402 REST (6 locked *402 doors including tiered intel402 guard/preflight $0.003, crypto/exploit/news/filings/rpc $0.02, pretrade & 2-10 token exploit batch $0.05 with >=80%/$0 degraded SLA + 47 routed capabilities via POST /v1/route + CAIP-2 chain/asset X-x402-Proof Ed25519 JWS receipts with 90-day retention & 7-day Session Pass TTL).
---

# apix402data.com — Multi-Ecosystem HTTP 402 & MCP Skill Guide (`v6.1.7`)

Connect via Streamable HTTP MCP at `https://apix402data.com/mcp` (`npx -y apix402data-mcp@latest` for stdio; optional `Authorization: Bearer x402s_...` or `x402f_...`) or direct HTTP (`https://apix402data.com/openapi.json`, `https://apix402data.com/openapi-gpt.json`, and `https://apix402data.com/.well-known/x402.json`).

## 1. The 6 Standardized `*402` Doors (`/api/*` — Legacy Aliases Active)
1. **`pilot402`** (`POST /api/x402pilot`, alias `POST /api/pilot402`) — **100/mo free**, then `$0.005` overflow (`"5000"` atomic USDC; Pilot `$0.05` spend cap unchanged). Modes: `discover`, `rank`, `route`, `execute`, `gate`; mode `intel` with `params.action: "guard"` is the `$0.003` payment guard of `intel402` (paid from call 1).
2. **`gateway402`** (`POST /api/gate402`, alias `POST /api/gateway402`) — **100/mo free**, then `$0.005` overflow (`"5000"`). Modes: `quote`, `verify`, `guard` (`max_budget_usd` / `max_acceptable_usd`), `settle`, `receipt`, `bulk` (up to 25 URLs in `params.urls`).
3. **`verify402`** (`POST /api/verify402`) — **100/mo free**, then `$0.005` overflow (`"5000"`). Modes: `token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`.
4. **`intel402`** (`POST /api/intel402`) — **Tiered Paid Intelligence (no free tier; `$0` on degraded/`5xx`/`UNKNOWN`, and on stale answers up to the daily cap below):**
   - **`guard` (`preflight` alias) — `$0.003` (`"3000"`), FREE inside a paid live `exploit` verdict (`params.guard_url`):** Fail-closed pre-flight payment guard, security scan & governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`).
   - **Single calls — `$0.02` (`"20000"`):** `news`, `macro`, `filings` (sub-ms 60s SEC accession-delta), `rpc`, `crypto` (3–4 min crypto news sentiment, tickers & bullish ratio), single-token `exploit` (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`, `risk_score`, `red_flag_tags`, `signals[]`, optional `compact: true`), and light `bundle` (`news`+`rpc`+`crypto`+`filings`).
   - **`pretrade` (`exploit` + `rpc` + `crypto`, optional `filings` & `guard_url`) & Batch `exploit` (`params.tokens`, 2–10 tokens; 11+ rejected `400`) — `$0.05` (`"50000"`):** Batch settles **only if `>=80%` (8+ of 10) evaluate**; otherwise returns `degraded` at **`$0`**.
   - **SLA & Telemetry:** Response headers `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms`; live SLA telemetry at `https://apix402data.com/live` & `https://apix402data.com/live-stats`.
5. **`demand402`** (`GET /api/demand402`) — **`$0.10` paid-only** (`"100000"`). Market gaps, pricing benchmarks, and 402 friction hotspots (`market=` isolated). **Empty `demand402` result sets are `$0`** under `Assure402` zero-burn protection (all 5 `$0` `refund_reason` triggers: `empty_result`, `degraded_upstream`, `stale_data`, `schema_mismatch`, `unsafe_quote`; `empty_result` and `stale_data` share 20 free per caller per UTC day, then billed normally).
6. **`census402`** (`GET /api/census`, alias `GET /api/census402`) — **`$0.25` summary** (`"250000"`); `?scope=full` **`$1.00`** (`"1000000"`, `Cache-Control: no-store`, no pass discount).

## Options of the same doors ($0 unless said)
- **Dry run:** `POST /api/x402pilot?simulate=true`, mode `route` or `execute` (mode `intel`: only what it costs and whether your pass allows it); 20 a day. `params.test_wallet: true` spends from a pretend $0.50.
- **Payment checks:** `pilot402` mode `gate` with `params.action` = `guard`, `quote`, `verify`, `settle`, `receipt`, `bulk` (the same as `gateway402`).
- **Spending tiers:** `params.spending_tier` = `pilot` $0.05 (default), `micro` $0.10, `standard` $0.50, `pro` $2.50; above $0.05 only if both the call and the policy of the pass allow it, by tier or by amount.
- **Refusal log:** `gateway402` mode `receipt`, `params.kind: "refusals"`. **Seller record:** the same mode with `params.kind: "seller"` and `params.url`: a signed statement of what we saw of a seller over 30 days. `params.avoid_failing_sellers: true` in mode `execute` leaves out those with recurring failures. **Reliability totals:** `GET /v1/catalog?view=reliability`.
- **Guard for payments to other sellers:** `npx -y -p apix402data-mcp apix402data-proxy`, then `http://127.0.0.1:8403/https://seller.example/path`. See `INTEGRATIONS.md`.

## 2. `x402proof` Hardened Receipts (`chain`/`asset` + 90-Day Retention) & Session Pass TTL
- **JWS Header (`EdDSA` / `kid: x402pilot-ed25519-v1`), `proof_of_sale`, and `proof_of_data` are unchanged** (older receipts continue to verify cleanly against `/.well-known/jwks.json`).
- **`proof_of_payment` includes server-verified `chain` and `asset`:**
  ```json
  "proof_of_payment": {
    "rail": "base_usdc",
    "chain": "eip155:8453",
    "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    "amount_atomic": "3000",
    "payment_ref": "<tx hash>"
  }
  ```
- **90-Day Receipt Retention:** Full signed receipts are retained for **90 days**.
- **Session Pass TTL (`x402s_`):** `/api/agent/session-open` defaults to **7 days (`ttl_minutes = 10080`)** (range `5–43200` minutes / up to 30 days, updated from 1 hour).
