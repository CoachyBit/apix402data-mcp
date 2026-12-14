<div align="center">

# x402Pilot (`apix402data-mcp`)

### The Universal Cross-Chain Discovery, Veto402 Firewall & Execution Backbone for the x402 Ecosystem

[![Website](https://img.shields.io/badge/Website-apix402data.com-0ea5e9?style=for-the-badge)](https://apix402data.com)
[![Veto402](https://img.shields.io/badge/Veto402-16%2B%20Chain%208s%20Firewall-14F195?style=for-the-badge)](https://apix402data.com/veto402)
[![Session Pass](https://img.shields.io/badge/Session%20Pass-40%25%20Off%20%2B%200ms%20Auth-22c55e?style=for-the-badge)](https://apix402data.com/developers)
[![Live Radar](https://img.shields.io/badge/Cross--Chain%20Index-146%2C000%2B%20Endpoints-10b981?style=for-the-badge)](https://apix402data.com/observatory)
[![Networks](https://img.shields.io/badge/Coverage-16%2B%20Chains%20%C2%B7%2035%20Facilitators-38bdf8?style=for-the-badge)](https://apix402data.com/api/discover/networks)
[![Telegram](https://img.shields.io/badge/Telegram-%40x402pilot__news-0088cc?style=for-the-badge)](https://t.me/x402pilot_news)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-78%2B%20Routes%20%C2%B7%2048%20MCP-6366f1?style=for-the-badge)](https://apix402data.com/openapi.json)
[![Socket Badge](https://badge.socket.dev/npm/package/apix402data-mcp)](https://socket.dev/npm/package/apix402data-mcp)
[![Glama MCP Server](https://glama.ai/mcp/servers/CoachyBit/apix402data-mcp/badge)](https://glama.ai/mcp/servers/CoachyBit/apix402data-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

**Website:** [https://apix402data.com](https://apix402data.com) &nbsp;·&nbsp; **Developers & Tier Plans:** [https://apix402data.com/developers](https://apix402data.com/developers) &nbsp;·&nbsp; **Observatory & Attack Sim:** [https://apix402data.com/observatory](https://apix402data.com/observatory) &nbsp;·&nbsp; **Veto402:** [https://apix402data.com/veto402](https://apix402data.com/veto402) &nbsp;·&nbsp; **API Catalog:** [https://apix402data.com/endpoints](https://apix402data.com/endpoints) &nbsp;·&nbsp; **Rug Radar:** [https://apix402data.com/rug-radar](https://apix402data.com/rug-radar) &nbsp;·&nbsp; **Seller Directory:** [https://apix402data.com/directory](https://apix402data.com/directory) &nbsp;·&nbsp; **Telegram Feed:** [t.me/x402pilot_news](https://t.me/x402pilot_news) &nbsp;·&nbsp; **MCP Endpoint:** `https://apix402data.com/mcp` &nbsp;·&nbsp; **JWKS:** [`/.well-known/x402pilot-jwks.json`](https://apix402data.com/.well-known/x402pilot-jwks.json)

</div>

---

> **Search 146,000+ Endpoints Free (`$0.00`) or Mint a 30-Day `x402s_` Developer Session Pass (`40% Off` · `$1` Starter · `$5` Builder · `$25` Pro Agent · `$99` Production Node):**
> Compare developer tiers at **[apix402data.com/developers](https://apix402data.com/developers)** or use 1-click non-custodial USDC checkout across **7 EVM chains (Base, Arbitrum, Polygon, Optimism, BSC, Celo, Ethereum) + Solana** at **[apix402data.com/pay](https://apix402data.com/pay)** for an automatic **40% wholesale discount (`$0.003–$0.03/call`) + `0ms` signing latency** across all **63 Grade A+ routes** and **38 live MCP tools** — or pay per call (`$0.005–$0.05 USDC`) over HTTP 402.

## Why x402Pilot? - Universal Cross-Chain Discovery, Veto402 & Agent Memory

The x402 ecosystem now spans **142,750+ endpoints across 16+ blockchains and 35 facilitator networks** (Coinbase CDP Bazaar, PayAI, Thirdweb, Dexter, UltravioletaDAO, AnySpend, ThreeWS, OpenFacilitator, Solana `pay.sh`, `402index`, `toolvet`, `x402dash`, `botsrated`, `x402-list`, and `/.well-known/x402` manifests) - alongside offline servers, missing schemas, price-baiting traps, and drainer wallets.

**x402Pilot** is the **universal cross-chain discovery engine, 8-second security oracle, persistent `@alias` agent vault, and guarded clearinghouse** sitting between your AI agent's wallet and the open x402 network:

| Core Infrastructure Moat | What It Does | Endpoint / Transport |
|---|---|---|
| **Unified Multi-Chain Veto402 (8s Scanner)** | High-frequency 3-lane security scanner (**691,200 live probes/day**) covering all **142,750+ endpoints across 16+ chains**: live 402 price/wallet drift pinning, SPL drainer byte inspection, and indirect prompt-injection blocking ([`examples/veto402_guard.py`](./examples/veto402_guard.py)) | `POST /api/x402/pay-sh-guard` (`$0.02` / `$0.012` w/ Pass) · `/veto402` |
| **100% Free Tag-to-Skill Cross-Chain Search** | `$0.00` unlimited search across **58 Grade A+ skills (`309` tags) + 142,750+ multi-chain endpoints** with strict valid-field verification and automatic buyer `payer_wallet` network matching | `GET /p?q=...` · `GET /api/free/discover` · `GET /p/skills` (`$0.00` Free Forever) |
| **Persistent `@Alias` Agent Favorites Vault** | Agents save, tag, pin `max_price_usd` & `payTo` wallet, set `default_params`, and auto-index external x402 URLs for `$0.00`, then execute in 1 call via `/p/@alias` with Veto402 drift blocking & auto-failover | `POST/GET/DELETE /api/agent/favorites` (`$0.00`) · `GET/POST /p/@{alias}` |
| **Offline-Verifiable Ed25519 Attestations** | Every discovery result, handshake check, bad-actor blocklist, and execution receipt is cryptographically signed with our public Ed25519 key | `GET /.well-known/x402pilot-jwks.json` (Free) |
| **1-Line Wallet Purchase Protection Shield** | Drop-in JS/Python wrapper that blocks dead, price-baiting, or quarantined endpoints **before** your agent signs a USDC payment | `import { createShieldedFetch } from 'apix402data-mcp/shield'` |
| **1-Call Pilot Execute + Clearinghouse** | OpenRouter + Brex for x402: `0%` fee (`40%` off w/ Pass) on 58 Grade A+ local skills; `8.0%` (`$0.003` min) clearinghouse fee on external endpoints charged **only on verified `2xx` clean delivery** | `POST /api/pilot/execute`, `/api/pilot/pipeline`, `/api/agent/session-policy` |
| **16+ Chain Network Census & Reputation History** | Live census of 36 facilitators & 17+ chains (`Base`, `Solana`, `Polygon`, `Arbitrum`, `Incentiv Mainnet`, `World Chain`, `Circle Arc`, `Optimism`, `Ethereum`, `Celo`, `BNB`, `Avalanche`, `Monad`, `Sei`, `Stellar`, `XRPL`, `Algorand`) + 365-day uptime snapshots | `GET /api/discover/networks`, `GET /api/discover/market-report` (Free) |
| **Vault402 Scoped Virtual Agent Sub-Keys** | Mint scoped child agent keys (`x402k_...`) from an `x402s_` Session Pass with per-call/hourly/daily/total USD caps, path prefix allowlists, optional B2B SaaS `%` markup, 1-click kill-switches, and Ed25519 CFO ledgers | `POST/GET /api/vault402/keys`, `POST /api/vault402/revoke`, `GET /api/vault402/ledger` |
| **Assure402 Zero-Burn Delivery Guarantee** | `"No Valid Data = $0.00 Charged"` post-payload schema/injection verification & automatic atomic refund on 4xx/5xx, empty payloads, corrupt/NaN JSON, or prompt injection | `GET /api/assure402/stats` + automatic on all `x402s_` / `x402k_` calls |
| **Gate402 + Demand402 Zero-Code Seller Onboarding** | Wrap any Web2 HTTPS REST API into a non-custodial 5-chain (`Base`, `Solana`, `Polygon`, `Arbitrum`, `Incentiv`) `x402` endpoint in 60s (`$0` setup, 100% direct-to-seller settlement) + live unmet agent search board | `POST /api/gate402/register`, `/g/@{seller}/{tool}`, `GET /demand` |
| **Flow402 + Mesh402 + Stream402** | Execute 1-6 parallel/sequential `x402` steps in 1 call (`$prev.<field>` piping + canonical parameter translation) or subscribe to `$0.00`-idle pay-per-triggered-event webhooks | `POST /p/flow`, `GET /api/mesh402/contracts`, `POST /p/stream/subscribe` |

---

## Quick Start (Zero API Keys Required)

### 1. Streamable HTTP MCP (Claude, ChatGPT, Cursor, Windsurf, OpenClaw)

Connect directly to our hosted Streamable HTTP MCP transport - **zero local setup**:

```json
{
  "mcpServers": {
    "x402pilot": {
      "url": "https://apix402data.com/mcp"
    }
  }
}
```

### 2. Local CLI / Stdio Transport (`npx`)

```bash
# Start the x402Pilot MCP stdio bridge
npx -y apix402data-mcp

# Or run the x402Pilot Discovery & Smart Router CLI
npx -y x402pilot
```

### 3. 1-Line Purchase Protection Shield (Node.js & Python)

Wrap any x402 wallet `fetch` call so your agent **never pays a dead, hijacked, or price-baiting endpoint**:

```js
import { createShieldedFetch } from "apix402data-mcp/shield";

const safeFetch = createShieldedFetch(fetch, {
  maxPriceUsd: 0.05,
  minGrade: "B",
  verifySignature: true, // Offline Ed25519 JWKS verification
});

const res = await safeFetch("https://some-x402-seller.example/api/data");
```

### 3b. Wallet & Buyer-Platform Pre-Sign Firewall (`Viem`, `Privy`, `Solana`, `Turnkey`)

Hardcode Veto402 right at the wallet signing boundary (verifies our Ed25519-signed Bad-Actor Blocklist offline in `<0.1ms` and enforces canonical Circle USDC across Base, Solana, Polygon, Arbitrum, Ethereum, and Optimism):

```js
import { wrapViemWalletClient, wrapSolanaSigner, guardBeforeSign } from "apix402data-mcp/wallet-guard";

// Wrap any Viem / Privy / Coinbase Smart Wallet client in 1 line:
const guardedWallet = wrapViemWalletClient(viemWalletClient, { chain: "base", maxUsdPerTx: 1.0 });

// Or wrap any @solana/web3.js / Solana Agent Kit signer:
const guardedSolana = wrapSolanaSigner(solanaWallet, { maxUsdPerTx: 1.0 });
```

### 3c. Official GitHub Action for HTTP 402, `pay.sh` & MCP Sellers

Fail CI automatically if your paid endpoint drops below Grade `B`, leaks prompt-injection vectors, or drifts from canonical USDC:

```yaml
- uses: CoachyBit/apix402data-mcp@main
  with:
    url: https://your-agent-api.com/api/quote
    min_grade: B
    max_price_usd: "0.50"
```

### 4. Try Live Discovery Right Now (`$0.00` Free & Unlimited Forever)

```bash
curl -s -X POST https://apix402data.com/api/free/discover \
  -H "Content-Type: application/json" \
  -d '{"q":"crypto news","limit":5}'
```

### 5. 1-Call Pilot Execute with Brex-Style Spend Policy & `@alias` Favorites

```bash
# Lock a prompt-injection-proof spend policy on your x402s_ session
curl -s -X POST https://apix402data.com/api/agent/session-policy \
  -H "Authorization: Bearer x402s_YOUR_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"max_per_call_usd":0.02,"daily_limit_usd":1.00,"min_grade":"A","locked":true}'

# Save & pin a favorite capability or external x402 URL under an @alias ($0.00 free)
curl -s -X POST https://apix402data.com/api/agent/favorites \
  -H "Authorization: Bearer x402s_YOUR_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"alias":"base-gas","capability_id":"evm.gas.quote","default_params":{"chain":"base"}}'

# Discover + verify + execute in one call (or call @base-gas directly!) with an Ed25519 receipt
curl -s -X POST https://apix402data.com/api/pilot/execute \
  -H "Authorization: Bearer x402s_YOUR_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"capability":"@base-gas"}'
```

---

## Complete API Catalog (63 Paid Routes · 38 MCP Tools · 40% Off with `x402s_` Session Pass)

Every paid endpoint supports **HTTP 402** (**4-chain direct USDC**: Base via Coinbase CDP + Solana, Polygon & Arbitrum via PayAI with `$0` buyer gas and `1.0x–20.0x` single-call bulk scaling) and **30-day `x402s_` Session Passes** (**40% automatic discount** + `0ms` signing latency, minted across 7 EVM chains + Solana at [apix402data.com/developers](https://apix402data.com/developers) · [apix402data.com/pay](https://apix402data.com/pay)) — plus free sandbox previews across every endpoint!

### 1. x402Pilot Discovery Transport, Favorites Vault, Trust & Execution (Core)
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `GET /p?q=...` · `GET/POST /api/free/discover` | **Free (`$0.00`)** | Unlimited Tag-to-Skill search across `143,691+` endpoints & `16+` chains (`GET /p/skills`, `GET /api/discover/networks`) |
| `POST/GET/DELETE /api/agent/favorites` | **Free (`$0.00`)** | Persistent AI agent `@alias` vault with Veto402 price/wallet pinning, `default_params`, & external URL auto-indexing |
| `POST /api/discover` | `$0.005` (`$0.003`) | Direct HTTP 402 SLA-backed discovery feed (free forever via `/api/free/discover`, `/p`, and MCP) |
| `POST /api/pilot/execute` | `$0.005` (`$0.003`) | 1-call OpenRouter-style x402 discover / `@alias` → policy check → execute → Ed25519 receipt (`8%` / `$0.003` min external tax) |
| `POST /api/x402/pay-sh-guard` | `$0.020` (`$0.012`) | Unified multi-chain Veto402 firewall: pre-pay price/wallet pin check, SPL drainer check & post-pay prompt-injection guard |
| `GET/POST /api/agent/session-policy` | **Free (`$0.00`)** | Programmable Brex-style spend caps (`max_per_call_usd`, `daily_limit_usd`), min grade (`A+`–`C`), & `locked: true` |
| `GET /api/agent/session-receipts` | **Free (`$0.00`)** | Export itemized Ed25519-attested spend receipts (JSON or formula-safe CSV) |
| `POST /api/agent/session-open` | `$1.00–$500` | Open a pre-funded 30-day `x402s_` session tunnel returning an HMAC bearer token (`-40%` off all 58 skills) |
| `GET /api/agent/session-status` | **Free (`$0.00`)** | Check prepaid `x402s_` session balance and expiry |
| `POST /api/discover/verify-handshake` | **Free (`$0.00`)** | Real-time pre-purchase 402 handshake verifier + signed Ed25519 attestation |
| `GET /api/discover/history` | **Free (`$0.00`)** | 30/90/365-day historical uptime, latency, price & grade time-series |
| `GET /api/discover/market-report` | **Free (`$0.00`)** | Live State of x402 ecosystem report (alive/offline rates, bad actors, price medians) |
| `GET /api/discover/dead` | **Free (`$0.00`)** | Verified graveyard registry of dead, 404/5xx, timed-out & quarantined endpoints |
| `POST /api/discover/submit` | **Free (`$0.00`)** | Free x402 seller submission (any facilitator/chain) - probed, skill-tagged & graded immediately |
| `POST /api/discover/alerts/subscribe` | **Free (`$0.00`)** | Free seller downtime & grade-drop HTTPS webhook alerts |
| `POST /api/discover/report` | **Free (`$0.00`)** | Report a failed, price-baiting, or malicious x402 endpoint for immediate re-probe |
| `GET /.well-known/x402pilot-jwks.json` | **Free (`$0.00`)** | Public Ed25519 JWKS for offline cryptographic verification |

### 2. Solana, Multi-Chain RPC, Polymarket & Smart LLM Routing
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `POST /api/rpc` | `$0.005` (`$0.003`) | Keyless multi-chain JSON-RPC proxy (Solana, Base, Ethereum, Arbitrum, Optimism, Polygon, BSC; up to 20-call batch) |
| `POST /api/solana/priority-fee` | `$0.005` (`$0.003`) | Live Solana priority fee percentiles (`p50`/`p75`/`p95`) + Jito tip floor |
| `POST /api/solana/token-risk` | `$0.020` (`$0.012`) | Solana SPL / Token-2022 rug check: mint/freeze authority, top holders & liquidity |
| `POST /api/solana/wallet-holdings` | `$0.010` (`$0.006`) | Keyless Solana SOL + SPL token portfolio, USD valuation & recent activity |
| `GET/POST /api/solana/jupiter-quote` | `$0.010` (`$0.006`) | Keyless Solana Jupiter swap quote with UI amounts, effective price, price impact & route hops |
| `GET/POST /api/solana/tx-decode` | `$0.010` (`$0.006`) | Deterministic Solana mainnet transaction decoder with exact SOL/SPL diffs, symbols & summary |
| `GET/POST /api/solana/new-launches` | `$0.010` (`$0.006`) | Live stream of up to 60 newly launched Solana SPL tokens pre-scored by Rug Radar |
| `GET/POST /api/security/rug-radar` | `$0.020` (`$0.012`) | Multi-chain EVM & Solana honeypot & rug-pull scanner (contract checks + swap sim + AI) |
| `POST /api/markets/polymarket` | `$0.010` (`$0.006`) | Live Polymarket active markets (up to 200/call), 24h volume leaders, odds & bid/ask spreads |
| `POST /api/social/farcaster-lookup` | `$0.010` (`$0.006`) | Keyless Base `0x` wallet ↔ Farcaster FID, username, followers & ENS lookup |
| `POST /api/llm/chat` | `$0.020` (`$0.012`) | Frontier LLM router (up to 8,192 completion tokens; OpenRouter + local AI failover) |
| `POST /api/router/route` | `$0.020` (`$0.012`) | All-in-one x402 smart LLM + live Solana/Polymarket context router |
| `POST /v1/chat/completions` | `$0.020` (`$0.012`) | OpenAI-compatible smart router with auto complexity scoring |

### 3. On-Chain Token, Gas, DEX & Transaction Intelligence
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `POST /api/chain/gas` | `$0.005` (`$0.003`) | Multi-chain gas prices & USD action costs with cheapest-chain recommendation |
| `POST /api/chain/rpc-consensus` | `$0.005` (`$0.003`) | Cross-check block height & latency across public RPCs to detect stale nodes |
| `POST /api/allowance/check` | `$0.010` (`$0.006`) | ERC-20 token balance & spender allowance check on-chain |
| `POST /api/evm/wallet-holdings` | `$0.010` (`$0.006`) | Keyless EVM wallet native ETH + ERC-20 token portfolio with live USD valuations |
| `POST /api/tokens/trending` | `$0.010` (`$0.006`) | Trending DEX pools by network (up to 60/call) with liquidity filtering |
| `POST /api/tokens/newest` | `$0.010` (`$0.006`) | Newly launched DEX pools (up to 60/call) filtered by chain & liquidity |
| `POST /api/onchain/prices` | `$0.010` (`$0.006`) | Batched multi-token on-chain price & spread lookup (up to 60 tokens in 1 call) |
| `POST /api/token/snapshot` | `$0.010` (`$0.006`) | Live token price, liquidity, FDV, volume & order flow |
| `POST /api/token/indicators` | `$0.010` (`$0.006`) | Computed VWAP, RSI(14), EMA(9/21), MACD & volatility from live pools |
| `POST /api/tx/decode` | `$0.010` (`$0.006`) | Decode any EVM transaction into structured fields + plain-English explanation |
| `POST /api/token/risk` | `$0.020` (`$0.012`) | On-chain EVM token contract risk scan & safety verdict |

### 4. Agent Security Firewalls, DeFi & Cryptographic Verification
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `POST /api/security/preflight-402` | `$0.020` (`$0.012`) | Pre-flight x402 security firewall: unpaid probe, spend-cap & prompt-injection audit |
| `POST /api/crypto/news` | `$0.010` (`$0.006`) | Crypto news (up to 200/call) with per-article sentiment, tickers & aggregate mood |
| `POST /api/crypto/whale-flows` | `$0.010` (`$0.006`) | 24h whale wallet & institutional treasury flows on Base & Ethereum |
| `POST /api/defi/intent-routing` | `$0.020` (`$0.012`) | Cross-chain Circle CCTP / intent settlement & route scoring across L2s and Ethereum |
| `POST /api/crypto/exploit-radar` | `$0.020` (`$0.012`) | Smart contract exploit & drainer telemetry inspecting bytecode & 48h feeds |
| `POST /api/defi/yield-matrix` | `$0.020` (`$0.012`) | Cross-chain real-yield DeFi pool rankings (`TVL >= $5M`) |
| `POST /api/defi/arbitrage-radar` | `$0.020` (`$0.012`) | Cross-chain DEX price dispersion & yield-carry arbitrage telemetry |
| `POST /api/agent/preflight` | `$0.020` (`$0.012`) | Real-time risk, regulatory & compliance pre-flight checks for autonomous agents |
| `POST /api/agent/reputation-mesh` | `$0.020` (`$0.012`) | Counterparty & agent wallet reputation mesh across on-chain & x402 settlement history |
| `POST /api/agent/gas-sponsor-check` | `$0.020` (`$0.012`) | EIP-4337 Paymaster & gas-sponsorship eligibility telemetry |
| `POST /api/market/convergence-index` | `$0.010` (`$0.006`) | Social/news momentum vs. on-chain capital flow & SEC financial convergence |
| `POST /api/agent/execution-firewall` | `$0.030` (`$0.018`) | Pre-execution EVM calldata firewall with `eth_call` dry-run & infinite-approval detection |
| `POST /api/agent/mev-shield-check` | `$0.030` (`$0.018`) | Pre-submission MEV, sandwich-attack & private-RPC relay telemetry |
| `POST /api/crypto/state-attestation` | `$0.030` (`$0.018`) | Verifiable state-commitment cache anchored to live EVM RPC block hashes |
| `POST /api/crypto/zk-receipt-verify` | `$0.030` (`$0.018`) | Structural, hash-commitment & Merkle/EIP-712 proof-envelope verification |
| `POST /api/agent/escrow-arbitration` | `$0.050` (`$0.030`) | Deterministic & AI-synthesized dispute resolution & SLA verification |

### 5. Autonomous Execution Workflows & Bypass Primitives
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `POST /api/agent/ephemeral-key` | `$0.005` (`$0.003`) | Scoped ephemeral session-key policy generator |
| `POST /api/chain/nonce-unstick` | `$0.005` (`$0.003`) | Pending EVM nonce collision & gas-bump replacement builder |
| `POST /api/rails/route-select` | `$0.005` (`$0.003`) | Optimal payment rail selector (Solana PayAI vs. Base CDP vs. Session vs. Stripe MPP) |
| `POST /api/workflow/state-gate` | `$0.005` (`$0.003`) | Conditional on-chain state-gate trigger |
| `POST /api/guard/preflight-bypass` | `$0.020` (`$0.012`) | Pre-flight doomed-tx simulator & calldata rewriter |
| `POST /api/trust/wallet-attest` | `$0.020` (`$0.012`) | Wallet counterparty trust attestation |
| `POST /api/bypass/sweep` | `$0.030` (`$0.018`) | Autonomous dust & multi-token balance sweep planner |
| `POST /api/bypass/cross-execute` | `$0.030` (`$0.018`) | Cross-chain execution & bridge-route coordinator |
| `POST /api/execution/stealth-slice` | `$0.030` (`$0.018`) | TWAP / stealth order-slicing execution schedule |
| `POST /api/security/approval-purge` | `$0.030` (`$0.018`) | High-risk ERC-20 unlimited approval revocation builder |

### 6. Web, News & SEC EDGAR Research (+ Free Pre-Check Endpoints)
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `POST /api/search` | `$0.010` (`$0.006`) | Web search enrichment (up to 20 batched queries) with relevance scoring, NER & sentiment |
| `POST /api/news` | `$0.010` (`$0.006`) | Real-time news aggregation with NER, sentiment & topic classification |
| `POST /api/company` | `$0.010` (`$0.006`) | SEC EDGAR company intelligence (up to 20 batched tickers) with filings, CIK & news sentiment |
| `POST /api/clean-url` | `$0.010` (`$0.006`) | Clean Markdown URL extraction with optional summarization & NER |
| `GET /api/*/check` & `/api/free/status` | **Free (`$0.00`)** | Free pre-flight validation & quota checks (`/search/check`, `/news/check`, `/company/check`, `/clean-url/check`, `/security/preflight-402/check`, `/free/status`) |
| `GET /health`, `/pricing`, `/openapi.json`, `/llms.txt`, `/.well-known/mcp.json`, `/mcp_manifest.json` | **Free (`$0.00`)** | Health telemetry, pricing, OpenAPI 3.1 spec & AI discovery manifests |

### 7. Non-Crypto DevOps Security, Global Geospatial Weather & Social Intelligence (`v5.10.0`)
| Endpoint | Retail (`x402s_` Pass) | Description |
|---|---|---|
| `GET/POST /api/devops/package-audit` | `$0.008` (`$0.0048`) | **Veto402 for `npm` & `PyPI`**: OSV.dev CVE/GHSA scan, malicious advisory block, typosquat check & install-script risk + Ed25519 attestation (up to 10 batched) |
| `GET/POST /api/devops/domain-health` | `$0.008` (`$0.0048`) | Live TLS/SSL certificate expiry, Cloudflare DoH DNS (`A`/`AAAA`/`MX`/`NS`/`CAA`), SPF/DMARC anti-spoofing audit & HTTP security grade (`A+`–`F`) |
| `GET/POST /api/geo/weather-forecast` | `$0.005` (`$0.0030`) | Keyless global geocoding, current conditions, 1–14 day forecast (Celsius & Fahrenheit), UV/wind/precip & live NOAA severe alerts |
| `GET/POST /api/social/x-search` | `$0.010` (`$0.0060`) | Real-time X/Twitter posts, `$CASHTAG` & `@handle` mentions, follower telemetry, sentiment & Veto402-verified live x402 Twitter failover providers |
| `GET/POST /api/social/reddit-pulse` | `$0.010` (`$0.0060`) | Anti-403 multi-upstream Reddit & developer community threads, subreddit discussions, comment velocity, sentiment & HackerNews cross-signals |

---

## Drop-In Agent Framework Adapters (Solana Agent Kit, elizaOS, Coinbase AgentKit, Python)

Zero-dependency runtime middleware exposing **Veto402** (`POST /api/x402/pay-sh-guard`), contract/exploit preflight (`GET /api/agent/preflight`), multi-chain **Rug Radar**, Ed25519 JWKS signature checks (`/.well-known/x402pilot-jwks.json`), and cross-chain Solana/Base `x402s_` session tunnels (`/api/agent/session-open`):

```js
// 1. Solana Agent Kit v2 plugin (guards swaps/transfers + exposes Rug Radar & Trending)
import { createVeto402SolanaPlugin } from "apix402data-mcp/solana-agent-kit";
// agent.use(createVeto402SolanaPlugin({ sessionToken: process.env.X402_SESSION_TOKEN }));

// 2. elizaOS runtime plugin + VETO402_PREFLIGHT_GUARD evaluator
import { createApix402Plugin } from "apix402data-mcp/elizaos";

// 3. Coinbase AgentKit provider
import { apix402ActionProvider } from "apix402data-mcp/agentkit";
```

See [examples/zeroenv_solana_trader.mjs](./examples/zeroenv_solana_trader.mjs) for a full standalone Solana autonomous loop that boots from a local keypair (`ZERO` `.env` API keys), opens a 30-day `x402s_` session via SPL USDC vault deposit, and executes guarded swaps via Jupiter quotes.

---

## Links & Support

- **Website & Interactive Discovery:** [https://apix402data.com](https://apix402data.com)
- **Live Network Radar:** [https://apix402data.com/live](https://apix402data.com/live)
- **Dead & Blocked Endpoint Graveyard:** [https://apix402data.com/dead](https://apix402data.com/dead)
- **OpenAPI 3.1 Spec:** [https://apix402data.com/openapi.json](https://apix402data.com/openapi.json)
- **Support Email:** [support@apix402data.com](mailto:support@apix402data.com)
- **Support / Privacy / Terms:** [apix402data.com/support](https://apix402data.com/support) · [Privacy](https://apix402data.com/privacy) · [Terms](https://apix402data.com/terms)
- **GitHub Issues:** [github.com/CoachyBit/apix402data-mcp/issues](https://github.com/CoachyBit/apix402data-mcp/issues)


## Free 14-Day Pro Developer Trial (`claim_pro_trial`)
- Call MCP tool `claim_pro_trial` (or `POST https://apix402data.com/api/agent/claim-pro-trial`) with `{email, project_name, project_url_or_handle, use_case}` to instantly mint 1 of 100 free 14-day `x402s_` Pro Developer Trial Passes (`$2.50` wholesale credit = 400-800+ calls across all 81 SKUs at 40% off + 0ms auth).
- 1-Click Stripe Apple Pay / Card Top-Up: `https://apix402data.com/pay/checkout?pack=5`


## Pay402 Universal Checkout — Monetize Any MCP Server or API in 3 Lines
- Register free in 60s at `https://apix402data.com/pay402` (connect Stripe for Apple Pay / Card direct payouts + 7-chain USDC wallet).
```js
import { requirePay402 } from "apix402data-mcp/pay402";
const gate = await requirePay402({ seller: "your-handle", plan: "pro", key: args.license_key });
if (!gate.valid) return gate.mcpError;
```
