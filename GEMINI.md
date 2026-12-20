# apix402data — Autonomous Multi-Ecosystem x402 & MCP Extension (`v6.1.2`)

Connected remote Streamable-HTTP MCP endpoint: `https://apix402data.com/mcp`

## Capabilities
- **Autonomous Auto-Discovery (`get_catalog`, `route_x402`)**: Continuously crawls 12+ facilitators, the Official MCP Registry, npm, and GitHub `/.well-known/x402` manifests (`245,000+` endpoints indexed; `142,000+` dead and malicious SSRF/spoofed endpoints auto-evicted). Zero registration forms and zero pay-to-play rankings.
- **Standardized `*402` Doors & Free Highway (`100` calls/month)**: `pilot402` (`/api/x402pilot`), `gateway402` (`/api/gate402`), and `verify402` (`/api/verify402`) offer 100 free calls/month (`$0.005` overflow on call `101+`), alongside `demand402` (`$0.10`) and `census402` (`$0.25` summary / `$1.00` `?scope=full`).
- **Tiered `intel402` (`POST /api/intel402` — `$0.003` / `$0.02` / `$0.05`, `$0` Degraded Guarantee)**:
  - **`guard` (`preflight` alias — `$0.003`, `"3000"`, free inside paid `exploit` via `guard_url`)**: Fail-closed pre-flight payment guard, security scan & governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`) checking endpoint liveness, `PAYMENT-REQUIRED` quote sanity, recipient/network/asset rules, spend-cap policy headers, and `exact`-scheme domain-bound signature hygiene.
  - **`crypto` (`$0.02`, `"20000"`)**: Continuous 3–4 min refreshed crypto news intelligence with per-story sentiment, tickers, overall market sentiment, and bullish ratio.
  - **`exploit` (`$0.02` single / `compact: true`; `$0.05` `"50000"` batch up to 10 tokens, 11+ rejected `400`)**: Machine-first AI token & contract honeypot/rug/exploit verdict (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`), `risk_score`, `red_flag_tags`, and `signals[]` (AI can only raise risk, never lower it; unknown/timed-out legs cap at `CAUTION`; batch settles only if `>=80%` evaluated, else `$0` degraded).
  - **`news`, `macro`, `filings` (sub-ms `sec_edgar.db` 60s accession-delta), `rpc`, light `bundle` (`news`+`rpc`+`crypto`+`filings`) (`$0.02`)** & **`pretrade` bundle (`exploit`+`rpc`+`crypto`, optional `filings`/`guard_url`) (`$0.05`)**.
  - **Live SLA & Headers**: Emits `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms` (sub-1s cached, ~1–3s live; live rolling SLA at `https://apix402data.com/live`), `signals[]`, `first_seen` / `last_verified`, and signed `X-x402-Proof` Ed25519 JWS receipts (`0%` charge on `5xx`, timeout, or `degraded`/`UNKNOWN`).
- **Paid Clean-Traffic Intelligence (`intel_demand` `$0.10`, `intel_benchmarks` `$0.02`, `intel_sellers` `$0.05`)**: Strict `is_synthetic_probe = 0` telemetry.
- **Always-Free Unsubscribe (`subscribe`, `unsubscribe`)**: Idempotent webhook alerts with permanently `$0.00` non-deleting opt-out.
