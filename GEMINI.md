# apix402data — Autonomous Multi-Ecosystem x402 & MCP Extension (`v6.1.4`)

Connected remote Streamable-HTTP MCP endpoint: `https://apix402data.com/mcp`

## Capabilities
- **Autonomous Auto-Discovery (`get_catalog`, `route_x402`)**: Continuously crawls 12+ facilitators, the Official MCP Registry, npm, and GitHub `/.well-known/x402` manifests (`245,000+` endpoints indexed; `142,000+` dead and malicious SSRF/spoofed endpoints auto-evicted). Zero registration forms and zero pay-to-play rankings.
- **Standardized `*402` Doors & Free Highway (`100` calls/month)**: `pilot402` (`/api/x402pilot`, `$0.05` default execute spend cap unchanged), `gateway402` (`/api/gate402`), and `verify402` (`/api/verify402`) offer 100 free calls/month (`$0.005` overflow on call `101+`), alongside `demand402` (`$0.10`; **empty `demand402` result sets are `$0`** under `Assure402` zero-burn protection, extending `$0` coverage beyond upstream failures and degraded responses) and `census402` (`$0.25` summary / `$1.00` `?scope=full`).
- **Tiered `intel402` (`POST /api/intel402` — `$0.003` / `$0.02` / `$0.05`, `$0` Degraded Guarantee, No Free Tier)**:
  - **`guard` (`preflight` alias — `$0.003`, `"3000"`, free inside paid live `exploit` via `guard_url`)**: Fail-closed pre-flight payment guard, security scan & governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`).
  - **Single calls (`$0.02`, `"20000"`)**: `news`, `macro`, `filings` (sub-ms 60s SEC accession-delta), `rpc`, `crypto` (3–4 min crypto sentiment, tickers & bullish ratio), single-token `exploit` (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG` + `signals[]` + optional `compact: true`), and light `bundle` (`news`+`rpc`+`crypto`+`filings`).
  - **`pretrade` (`exploit`+`rpc`+`crypto`, optional `filings`/`guard_url`) & Batch `exploit` (`2–10` tokens; `11+` rejected `400`) (`$0.05`, `"50000"`)**: Batch settles **only if `>=80%` (`8+/10`) return evaluated verdicts**; otherwise `degraded` at **`$0`**. Degraded, stale, `UNKNOWN`, or `5xx` responses always cost **`$0`**.
  - **Live SLA & Telemetry**: `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms`, and live telemetry at `https://apix402data.com/live` & `https://apix402data.com/live-stats`.
- **`x402proof` Receipt Hardening (`X-x402-Proof`, `EdDSA` / `kid: x402pilot-ed25519-v1`, 90-Day Retention)**:
  - `proof_of_payment` includes explicit server-verified CAIP-2 `chain` (`"eip155:8453"`, `"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"`, etc.) and token `asset` (`"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"`, etc.) alongside `rail`, `amount_atomic`, `payment_ref`, and `payer` (header, `proof_of_sale`, and `proof_of_data` unchanged; older receipts still verify). Full signed receipts are retained for **90 days**.
- **Session Pass TTL**: Prepaid `x402s_` Session Passes minted via `/api/agent/session-open` now default to **7 days (`ttl_minutes = 10080`)** (configurable `5–43200` minutes / up to 30 days, updated from 1 hour).
