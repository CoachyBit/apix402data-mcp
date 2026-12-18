---
name: apix402data
description: Query the 7-door apix402data.com x402 backbone via Streamable HTTP MCP (https://apix402data.com/mcp) or REST (/v1/intel/demand, /v1/intel/benchmarks, /v1/intel/sellers, /v1/route, /v1/catalog, /v1/subscribe, /v1/unsubscribe).
---

# apix402data.com — 7-Door x402 Backbone Skill Guide

Connect via Streamable HTTP MCP at `https://apix402data.com/mcp` (supports optional `Authorization: Bearer x402s_...` or `x402f_...`) or OpenAPI (`https://apix402data.com/openapi.json` and `https://apix402data.com/openapi-gpt.json`).

## 7 Public Doors & MCP Tools
1. `GET /v1/intel/demand` (`intel_demand`, `$0.10`/call, HTTP 402 from call #1) — Clean paid buyer demand intelligence (`is_synthetic_probe = 0` only).
2. `GET /v1/intel/benchmarks` (`intel_benchmarks`, `$0.02`/call, HTTP 402 from call #1) — Clean latency, uptime, and atomic price percentiles.
3. `GET /v1/intel/sellers` (`intel_sellers`, `$0.05`/call, HTTP 402 from call #1) — Clean seller reliability rankings and quarantine frequencies.
4. `POST /v1/route` (`route_x402`, 100 free calls/month on `x402f_`/`x402s_` keys, `$0.01-$0.02` rollover on call #101) — Consolidated gateway across all 47 capabilities: `web_search`, `company_filings`, `news_feed`, `crypto_news`, `clean_url`, `evm_gas`, `rpc_consensus`, `rpc_proxy`, `token_prices`, `evm_wallet_holdings`, `evm_tx_decode`, `token_risk`, `token_snapshot`, `rug_radar`, `preflight_402`, `execution_firewall`, `approval_purge`, `payment_guard`, `wallet_attest`, `agent_preflight`, `reputation_mesh`, `gas_sponsor_check`, `solana_priority_fee`, `solana_jupiter_quote`, `solana_tx_decode`, `solana_wallet_holdings`, `solana_token_risk`, `polymarket_markets`, `whale_flows`, `package_audit`, `domain_health`, `state_gate`, `nonce_unstick`, `state_attestation`, `zk_receipt_verify`, `discover_endpoints`, `execute_clearinghouse`, `flow_dag`, `chat_completions`, `route_select`, `vault_keys`, `vault_revoke`, `vault_ledger`, `assure_stats`, `mesh_contracts`, `gate_register`, `gate_catalog`.
5. `GET /v1/catalog` (`get_catalog`, `$0.00` free) — Active discovery catalog (`retired_excluded: true`).
6. `POST /v1/subscribe` (`subscribe`, `$0.00` free) — Idempotent webhook alert subscription upsert.
7. `POST /v1/unsubscribe` (`unsubscribe`, `$0.00` free) — Permanently free, non-deleting webhook opt-out (`status = 'unsubscribed'`).
