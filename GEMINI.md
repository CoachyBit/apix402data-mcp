# apix402data — Autonomous Multi-Ecosystem x402 & MCP Extension (`v6.1.0`)

Connected remote Streamable-HTTP MCP endpoint: `https://apix402data.com/mcp`

## Capabilities
- **Autonomous Auto-Discovery (`get_catalog`, `route_x402`)**: Continuously crawls 12+ facilitators, the Official MCP Registry, npm, and GitHub `/.well-known/x402` manifests (`242,100+` endpoints indexed; `141,300+` dead and malicious SSRF/spoofed endpoints auto-evicted). Zero registration forms and zero pay-to-play rankings.
- **Standardized `*402` Doors & Free Highway (`100` calls/month)**: `pilot402` (`/api/x402pilot`), `gateway402` (`/api/gate402`), and `verify402` (`/api/verify402`) offer 100 free calls/month (`$0.005` overflow on call `101+`), alongside paid `intel402` (`$0.02`), `demand402` (`$0.10`), and `census402` (`$0.25` summary / `$1.00` `?scope=full`).
- **`x402proof` (`X-x402-Proof` JWS Receipts)**: Every settled `200 OK` paid call emits an offline-verifiable Ed25519 RFC 7515 JWS receipt in `X-x402-Proof` (verified via `https://apix402data.com/.well-known/jwks.json`), proving Payment, Sale, and Data Freshness (`payload_sha256`, `source_scraped_at`, `source_age_seconds`, `latest_accession`).
- **Paid Clean-Traffic Intelligence (`intel_demand`, `intel_benchmarks`, `intel_sellers`)**: Strict `is_synthetic_probe = 0` buyer demand (`$0.10`), latency/uptime percentiles (`$0.10`), and seller reliability rollups (`$0.05`).
- **Always-Free Unsubscribe (`subscribe`, `unsubscribe`)**: Idempotent webhook alerts with permanently `$0.00` non-deleting opt-out.
