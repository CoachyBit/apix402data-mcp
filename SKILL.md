---
name: apix402data
description: Connect to apix402data.com (v6.1.2) over Streamable HTTP MCP (https://apix402data.com/mcp, 7 MCP tools) or HTTP 402 REST (6 standardized *402 doors including tiered intel402 guard/preflight $0.003, crypto/exploit/news/filings/rpc $0.02, pretrade & 10-token exploit batch $0.05 with $0 degraded SLA + 47 routed capabilities via POST /v1/route + X-x402-Proof Ed25519 JWS receipts).
---

# apix402data.com — Multi-Ecosystem HTTP 402 & MCP Skill Guide (`v6.1.2`)

Connect via Streamable HTTP MCP at `https://apix402data.com/mcp` (`npx -y apix402data-mcp@latest` for stdio; optional `Authorization: Bearer x402s_...` or `x402f_...`) or direct HTTP (`https://apix402data.com/openapi.json`, `https://apix402data.com/openapi-gpt.json`, and `https://apix402data.com/.well-known/x402.json`).

## 1. The 6 Standardized `*402` Doors (`/api/*` — Legacy Aliases Active)
1. **`pilot402`** (`POST /api/pilot402`, alias `POST /api/x402pilot`) — **100/mo free**, then `$0.005` overflow (`"5000"` atomic USDC; `$0.05` default execute spend cap). Modes: `discover`, `rank`, `route`, `execute`.
2. **`gateway402`** (`POST /api/gateway402`, alias `POST /api/gate402`) — **100/mo free**, then `$0.005` overflow (`"5000"`). Modes: `quote`, `verify`, `guard` (`max_budget_usd` / `max_acceptable_usd`), `settle`, `receipt`.
3. **`verify402`** (`POST /api/verify402`) — **100/mo free**, then `$0.005` overflow (`"5000"`). Modes: `token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`.
4. **`intel402`** (`POST /api/intel402`) — **Tiered Paid Intelligence (paid from call #1, no free tier, `$0` on `5xx` / timeout / `degraded` / `UNKNOWN`):**
   - **`guard` (`preflight` alias) — `$0.003` (`"3000"`), FREE when bundled inside paid `exploit` (`params.guard_url`):** Fail-closed pre-flight payment guard, security scan & governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`) validating endpoint liveness/zombie detection, `PAYMENT-REQUIRED` quote sanity, recipient/network/asset rules, spend-cap policy headers, and `exact`-scheme domain-bound signature hygiene.
   - **`crypto` — `$0.02` (`"20000"`):** Continuous 3–4 min refreshed crypto news feed with per-story sentiment, tickers, overall market sentiment, and bullish ratio.
   - **`exploit` (single token) — `$0.02` (`"20000"`):** Machine-first AI Token & Contract Verdict (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`), `risk_score`, `red_flag_tags`, `signals[]` (deterministic weights, plain reasons & raw upstream inputs), optional `compact: true` shape, and strict safety invariants (AI can only raise risk, never lower it; unknown/timed-out legs cap at `CAUTION`).
   - **`news`, `macro`, `filings` (sub-ms `sec_edgar.db` 60s accession-delta), `rpc`, light `bundle` (`news`+`rpc`+`crypto`+`filings`) — `$0.02` (`"20000"`).**
   - **`pretrade` bundle (`exploit` + `rpc` + `crypto`, optional `filings` & `guard_url`) — `$0.05` (`"50000"`).**
   - **Batch `exploit` (`params.tokens`, 2–10 tokens; 11+ rejected `400`) — `$0.05` (`"50000"`):** Settled **only if `>=80%` (`8/10+`) return evaluated verdicts**; otherwise partial results return as `degraded` at **`$0`**.
   - **SLA & Audit Headers:** Emits `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms` (sub-1s cached, ~1–3s live p50/p95; live SLA telemetry at `https://apix402data.com/live`), `signals[]`, `first_seen` / `last_verified`, canonical payload hash, and `X-x402-Proof` Ed25519 JWS receipt.
5. **`demand402`** (`GET /api/demand402`) — **`$0.10` paid-only** (`"100000"`). Market gaps, pricing benchmarks, and 402 friction hotspots (`market=` isolated).
6. **`census402`** (`GET /api/census402`, alias `GET /api/census`) — **`$0.25` summary** (`"250000"`); `?scope=full` **`$1.00`** (`"1000000"`, `Cache-Control: no-store`, no pass discount).

## 2. The 7 `/v1/*` Doors & 7 MCP Tools
- `intel_demand` (`GET /v1/intel/demand`, `$0.10`), `intel_benchmarks` (`GET /v1/intel/benchmarks`, `$0.02`), `intel_sellers` (`GET /v1/intel/sellers`, `$0.05`)
- `route_x402` (`POST /v1/route`, 100 free calls/mo on `x402f_`/`x402s_` keys -> `$0.01–$0.02` across 47 capabilities)
- `get_catalog` (`GET /v1/catalog`, `$0.00`), `subscribe` (`POST /v1/subscribe`, `$0.00`), `unsubscribe` (`POST /v1/unsubscribe`, permanently `$0.00`)
