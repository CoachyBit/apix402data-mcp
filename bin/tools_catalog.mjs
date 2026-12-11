// Auto-generated static MCP tools catalog (zero node:fs required)
export const TOOLS = [
  {
    "name": "discover_x402_endpoints",
    "title": "Verified x402 auto-discovery & failover index",
    "description": "Search live, health-probed x402 endpoints across Coinbase CDP Bazaar, PayAI, and seller manifests. Use `q` (natural-language capability), `scope` (`all`, `ecosystem`, `apix402data`), `network` (`all`, `solana`, `base`), `sort` (`best_value`, `highest_quality`, `cheapest`, `fastest`), and `max_price_usd`. Returns `recommended_primary`, `failover_candidates`, `quality_grade` (`A+`-`F`), `purchase_protection` handshake pin, and `network_health` with dead/bad-actor endpoints excluded by default. Do not use when you already know the exact tool to call. 5 free tries per 24h UTC per IP, then HTTP 402 ($0.0015 USDC on Solana or Base).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "description": "Capability or intent query (e.g. solana rug, polymarket, rpc, llm, gas, news, sec)"
        },
        "network": {
          "type": "string",
          "default": "all",
          "description": "Filter by settlement network: all, solana, base"
        },
        "max_price_usd": {
          "type": "number",
          "minimum": 0.0,
          "maximum": 10.0,
          "default": 1.0,
          "description": "Maximum price per call in USD"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 50,
          "default": 10,
          "description": "Max ranked live providers to return (1-50)"
        },
        "scope": {
          "type": "string",
          "default": "all",
          "description": "all (ecosystem + apix402data), ecosystem (external Bazaar/PayAI only), apix402data"
        },
        "sort": {
          "type": "string",
          "default": "best_value",
          "description": "Ranking mode: best_value | highest_quality | cheapest | fastest"
        },
        "min_quality_score": {
          "type": "number",
          "minimum": 0.0,
          "maximum": 100.0,
          "default": 0.0,
          "description": "Minimum 5-pillar quality score (0-100)"
        },
        "quality_verified_only": {
          "type": "boolean",
          "default": false,
          "description": "Only return Quality-Verified (70+ score, valid USDC, live 402) endpoints"
        },
        "include_dead": {
          "type": "boolean",
          "default": false,
          "description": "Include quarantined/dead endpoints (default false)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 5 daily free tries roll over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Verified x402 auto-discovery & failover index",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "engine": {
          "type": "string"
        },
        "query": {
          "type": "string"
        },
        "count": {
          "type": "integer"
        },
        "median_live_price_usd": {
          "type": "number"
        },
        "recommended_primary": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string"
            },
            "price_usd": {
              "type": "number"
            },
            "quality_grade": {
              "type": "string"
            },
            "quality_score": {
              "type": "number"
            },
            "quality_verified": {
              "type": "boolean"
            },
            "safety_status": {
              "type": "string"
            },
            "measured_ms": {
              "type": "integer"
            },
            "uptime_pct": {
              "type": "number"
            },
            "purchase_protection": {
              "type": "object",
              "properties": {
                "protected": {
                  "type": "boolean"
                },
                "handshake_pin": {
                  "type": "string"
                },
                "pinned_max_price_usd": {
                  "type": "number"
                }
              }
            }
          }
        },
        "failover_candidates": {
          "type": "array",
          "items": {}
        },
        "providers": {
          "type": "array",
          "items": {}
        },
        "network_health": {
          "type": "object",
          "properties": {
            "cdp_catalog_total": {
              "type": "integer"
            },
            "payai_catalog_total": {
              "type": "integer"
            },
            "external_verified_alive": {
              "type": "integer"
            },
            "dead_endpoints_filtered": {
              "type": "integer"
            },
            "bad_actors_blocked": {
              "type": "integer"
            }
          }
        }
      }
    }
  },
  {
    "name": "call_chain_rpc",
    "title": "Keyless multi-chain JSON-RPC proxy",
    "description": "Execute allowlisted read-only JSON-RPC queries across Solana, Base, Ethereum, Arbitrum, and Optimism with multi-upstream failover and hot caching. Pass `chain` (e.g. `solana`, `base`, `ethereum`), `method` (e.g. `getSlot`, `eth_blockNumber`, `eth_call`), and JSON-encoded `params` array. Returns `result`, `upstream`, and `cached`. Do not use for EVM gas estimation (use get_evm_gas_price), Solana fees (use get_solana_priority_fee), or token risk audits (use check_evm_token_risk or check_solana_token_risk). 1 free try per IP, then HTTP 402 ($0.001 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "default": "solana",
          "description": "Target chain: solana, base, ethereum, arbitrum, optimism"
        },
        "method": {
          "type": "string",
          "maxLength": 64,
          "default": "getSlot",
          "description": "Allowed JSON-RPC method"
        },
        "params": {
          "type": "string",
          "description": "JSON-encoded RPC params array/object"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Keyless multi-chain JSON-RPC proxy",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string"
        },
        "method": {
          "type": "string"
        },
        "result": {
          "type": "integer"
        },
        "upstream": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_solana_priority_fee",
    "title": "Solana priority fees & Jito tip floor",
    "description": "Fetch live Solana compute-unit priority fees and Jito bundle tip floors refreshed every 10 seconds. Takes no required parameters (optional `session_token` after free try). Returns `slot`, `congestion_level`, `priority_fee_microlamports` (`p50`, `p75`, `p95`), and `jito_tip_floor`. Do not use for EVM gas fees (use get_evm_gas_price) or raw RPC queries (use call_chain_rpc). 1 free try per IP, then HTTP 402 ($0.001 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Solana priority fees & Jito tip floor",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "slot": {
          "type": "integer"
        },
        "congestion_level": {
          "type": "string"
        },
        "priority_fee_microlamports": {
          "type": "object",
          "properties": {
            "p50": {
              "type": "integer"
            },
            "p75": {
              "type": "integer"
            },
            "p95": {
              "type": "integer"
            }
          }
        },
        "jito_tip_floor": {
          "type": "object",
          "properties": {
            "p50_sol": {
              "type": "number"
            },
            "p75_sol": {
              "type": "number"
            }
          }
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "check_solana_token_risk",
    "title": "Solana SPL / Token-2022 rug check",
    "description": "Audit a Solana SPL token mint for rug-pull and honeypot risks. Pass base58 `mint` address (required) and optional `force_refresh` boolean. Returns `risk_score` (0-100), `risk_band` (`low`, `medium`, `high`, `critical`), `safe_to_trade`, mint/freeze authority flags, top-10 holder concentration, and Raydium/PumpSwap liquidity and 24h buy/sell counts. Do not use for EVM tokens (use check_evm_token_risk) or wallet portfolios (use get_solana_wallet_holdings). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "mint": {
          "type": "string",
          "maxLength": 44,
          "default": "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
          "description": "Solana SPL token mint address"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Optional AI 1-sentence risk verdict"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Solana SPL / Token-2022 rug check",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "mint": {
          "type": "string"
        },
        "symbol": {
          "type": "string"
        },
        "risk_score": {
          "type": "integer"
        },
        "risk_band": {
          "type": "string"
        },
        "safe_to_trade": {
          "type": "boolean"
        },
        "mint_authority_revoked": {
          "type": "boolean"
        },
        "freeze_authority_revoked": {
          "type": "boolean"
        },
        "top10_holder_pct": {
          "type": "number"
        },
        "market": {
          "type": "object",
          "properties": {
            "liquidity_usd": {
              "type": "number"
            },
            "buys_24h": {
              "type": "integer"
            },
            "sells_24h": {
              "type": "integer"
            }
          }
        }
      }
    }
  },
  {
    "name": "get_solana_wallet_holdings",
    "title": "Solana wallet SOL + SPL portfolio",
    "description": "Inspect a Solana wallet's SOL balance, SPL token holdings with USD valuations, and up to 10 recent transaction signatures. Pass base58 `wallet` address (required) and optional `limit` (1-50 tokens, default 20). Returns `sol_balance`, `total_usd`, `tokens[]`, and `recent_signatures[]`. Do not use for EVM wallet portfolios (use get_evm_wallet_holdings) or single-token security audits (use check_solana_token_risk). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "wallet": {
          "type": "string",
          "maxLength": 44,
          "default": "GThvpKNLrFQmxxdM9kTKJmwBvqjzdoJCckoMeZaDZiJ6",
          "description": "Solana wallet Base58 address"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Solana wallet SOL + SPL portfolio",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "wallet": {
          "type": "string"
        },
        "sol_balance": {
          "type": "number"
        },
        "total_usd": {
          "type": "number"
        },
        "tokens": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "mint": {
                "type": "string"
              },
              "symbol": {
                "type": "string"
              },
              "ui_amount": {
                "type": "number"
              },
              "usd_value": {
                "type": "number"
              }
            }
          }
        },
        "recent_signatures": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      }
    }
  },
  {
    "name": "get_evm_gas_price",
    "title": "Multi-chain gas and action cost oracle with AI pick",
    "description": "Fetch current EVM gas prices, EIP-1559 base/priority fees, and USD transfer estimates across Base, Ethereum, Arbitrum, and Optimism. Pass optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, or `all`; defaults to `base`). Returns `gas_gwei`, `base_fee_gwei`, `priority_fee_gwei`, and `est_erc20_transfer_usd`. Do not use for Solana priority fees (use get_solana_priority_fee) or raw RPC calls (use call_chain_rpc). 1 free try per IP, then HTTP 402 ($0.001 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "action": {
          "type": "string",
          "maxLength": 200,
          "default": "swap",
          "description": "What you plan to do (e.g. 'swap USDC to ETH')"
        },
        "chains": {
          "type": "string",
          "maxLength": 80,
          "description": "Comma list (default: base,ethereum,arbitrum,optimism)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Multi-chain gas and action cost oracle with AI pick",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "action": {
          "type": "string"
        },
        "eth_usd": {
          "type": "number"
        },
        "chains": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "chain": {
                "type": "string"
              },
              "gas_gwei": {
                "type": "number"
              },
              "block": {
                "type": "integer"
              },
              "costs_usd": {
                "type": "object",
                "properties": {
                  "eth_transfer": {
                    "type": "number"
                  },
                  "erc20_transfer": {
                    "type": "number"
                  },
                  "swap": {
                    "type": "number"
                  }
                }
              },
              "fee_scope": {
                "type": "string"
              }
            }
          }
        },
        "cheapest": {
          "type": "object",
          "properties": {
            "chain": {
              "type": "string"
            },
            "by": {
              "type": "string"
            }
          }
        },
        "errors": {
          "type": "object",
          "properties": {}
        },
        "ai": {
          "type": "object",
          "properties": {
            "recommended_chain": {
              "type": "string"
            },
            "recommendation": {
              "type": "string"
            },
            "source": {
              "type": "string"
            }
          }
        },
        "as_of": {
          "type": "string"
        },
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_evm_wallet_holdings",
    "title": "Keyless EVM wallet ETH & ERC-20 token portfolio with USD values",
    "description": "Inspect an EVM wallet's full native ETH balance and ERC-20 token portfolio with live USD valuations on Base, Ethereum, Arbitrum, or Optimism. Pass 0x `wallet` address (required), optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`; default `base`), and optional comma-separated `extra_tokens` (up to 10 custom 0x contracts). Returns `native_balance`, `native_usd`, `total_usd`, `token_count`, and `holdings[]` (`symbol`, `token`, `balance`, `price_usd`, `value_usd`). Do not use for Solana wallets (use get_solana_wallet_holdings) or ERC-20 spender approval checks (use get_evm_token_balance). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "wallet": {
          "type": "string",
          "maxLength": 42,
          "description": "EVM wallet address (0x followed by 40 hex chars)"
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "base, ethereum, arbitrum, optimism"
        },
        "extra_tokens": {
          "type": "string",
          "maxLength": 500,
          "description": "Optional comma-separated list of up to 10 extra 0x ERC-20 token contracts"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Keyless EVM wallet ETH & ERC-20 token portfolio with USD values",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_evm_token_balance",
    "title": "ERC-20 spender allowance and balance safety check",
    "description": "Inspect an EVM wallet's single ERC-20 token balance and spender allowance on Base, Ethereum, Arbitrum, or Optimism without raw RPC calls. Pass 0x `owner` wallet address, 0x `token` contract address, 0x `spender` address (all required), and optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`; default `base`). Returns `symbol`, `decimals`, `owner_balance`, `allowance`, `is_unlimited_approval`, and safety verdict. Do not use for full EVM wallet portfolios (use get_evm_wallet_holdings), Solana wallets (use get_solana_wallet_holdings), or token contract rug audits (use check_evm_token_risk). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "maxLength": 42,
          "description": "ERC-20 token contract address (0x...)"
        },
        "owner": {
          "type": "string",
          "maxLength": 42,
          "description": "Wallet owner address (0x...)"
        },
        "spender": {
          "type": "string",
          "maxLength": 42,
          "description": "Spender contract address (0x...)"
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "base, ethereum, arbitrum, optimism"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "ERC-20 spender allowance and balance safety check",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "chain": {
          "type": "string"
        },
        "token": {
          "type": "string"
        },
        "symbol": {
          "type": "string"
        },
        "owner": {
          "type": "string"
        },
        "spender": {
          "type": "string"
        },
        "allowance_raw": {
          "type": "string"
        },
        "allowance": {
          "type": "number"
        },
        "unlimited": {
          "type": "boolean"
        },
        "balance_raw": {
          "type": "string"
        },
        "balance": {
          "type": "number"
        },
        "ai": {
          "type": "object",
          "properties": {
            "risk": {
              "type": "string"
            },
            "advice": {
              "type": "string"
            },
            "source": {
              "type": "string"
            }
          }
        },
        "as_of": {
          "type": "string"
        },
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "check_evm_token_risk",
    "title": "EVM token risk verdict & honeypot scan",
    "description": "Audit an EVM token contract on Base, Ethereum, Arbitrum, or Optimism for honeypot, sell-tax, proxy, and owner-privilege risks. Pass `chain` (`base`, `ethereum`, `arbitrum`, `optimism`) and 0x-prefixed 42-char `address` (required). Returns `risk_score` (0-100), `risk_band`, `flags[]`, tax percentages, and liquidity checks. Do not use for Solana SPL tokens (use check_solana_token_risk) or price history/indicators (use get_token_ohlc_indicators). 1 free try per IP, then HTTP 402 ($0.01 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "maxLength": 42,
          "description": "Token contract address (0x + 40 hex)"
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "base (default), ethereum, arbitrum, optimism"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "EVM token risk verdict & honeypot scan",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "chain": {
          "type": "string"
        },
        "address": {
          "type": "string"
        },
        "token": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string"
            },
            "symbol": {
              "type": "string"
            },
            "decimals": {
              "type": "integer"
            },
            "total_supply_raw": {
              "type": "string"
            }
          }
        },
        "contract": {
          "type": "object",
          "properties": {
            "code_size_bytes": {
              "type": "integer"
            },
            "is_proxy": {
              "type": "boolean"
            },
            "implementation": {
              "type": [
                "string",
                "null"
              ]
            },
            "owner": {
              "type": [
                "string",
                "null"
              ]
            },
            "owner_renounced": {
              "type": "boolean"
            },
            "privileged_functions": {
              "type": "object",
              "properties": {
                "mint": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              }
            }
          }
        },
        "liquidity": {
          "type": "object",
          "properties": {
            "top_pair_liquidity_usd": {
              "type": "number"
            },
            "pair_age_hours": {
              "type": "number"
            },
            "buys_24h": {
              "type": "integer"
            },
            "sells_24h": {
              "type": "integer"
            },
            "dex": {
              "type": "string"
            }
          }
        },
        "risk_score": {
          "type": "integer"
        },
        "risk_band": {
          "type": "string"
        },
        "risk_reasons": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "checks_not_performed": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "ai": {
          "type": "object",
          "properties": {
            "verdict": {
              "type": "string"
            },
            "explanation": {
              "type": "string"
            },
            "top_reasons": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "source": {
              "type": "string"
            },
            "adjusted_by_guardrail": {
              "type": "boolean"
            }
          }
        },
        "as_of": {
          "type": "string"
        },
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_token_spot_prices",
    "title": "Token prices & DEX liquidity (CoinGecko /simple/price drop-in)",
    "description": "Fetch live batched spot price quotes and 24h spread data for one or more on-chain tokens in a single call. Pass comma-separated `tokens` (0x addresses or symbols like `USDC,WETH,SOL`) and optional `chain` (default `base`). Returns `prices[]` with `symbol`, `price_usd`, `liquidity_usd`, and `spread_bps`. Do not use for historical OHLCV candles or technical indicators (use get_token_ohlc_indicators) or security audits (use check_evm_token_risk). 1 free try per IP, then HTTP 402 ($0.003 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tokens": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Comma list or JSON array of up to 10 token addresses (0x...)"
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "description": "Optional chain filter: base, ethereum, arbitrum, optimism"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Token prices & DEX liquidity (CoinGecko /simple/price drop-in)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "count": {
          "type": "integer"
        },
        "prices": {
          "type": "object",
          "properties": {
            "0x940181a94A35A4569E4529A3CDfB74e38FD98631": {
              "type": "object",
              "properties": {
                "found": {
                  "type": "boolean"
                },
                "chain": {
                  "type": "string"
                },
                "symbol": {
                  "type": "string"
                },
                "price_usd": {
                  "type": "number"
                },
                "liquidity_usd": {
                  "type": "number"
                },
                "volume_24h_usd": {
                  "type": "number"
                },
                "venue_spread_pct": {
                  "type": "number"
                }
              }
            },
            "0x4200000000000000000000000000000000000006": {
              "type": "object",
              "properties": {
                "found": {
                  "type": "boolean"
                },
                "chain": {
                  "type": "string"
                },
                "symbol": {
                  "type": "string"
                },
                "price_usd": {
                  "type": "number"
                },
                "liquidity_usd": {
                  "type": "number"
                },
                "volume_24h_usd": {
                  "type": "number"
                },
                "venue_spread_pct": {
                  "type": "number"
                }
              }
            }
          }
        },
        "ai": {
          "type": "object",
          "properties": {
            "summary": {
              "type": "string"
            },
            "source": {
              "type": "string"
            }
          }
        },
        "data_source": {
          "type": "string"
        },
        "as_of": {
          "type": "string"
        },
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_token_ohlc_indicators",
    "title": "Computed VWAP, RSI, EMA, MACD technical indicators",
    "description": "Compute historical OHLCV price candles and technical indicators (RSI-14, EMA, MACD, Bollinger Bands, volatility) for a DEX token pool. Pass `chain` (e.g. `base`, `solana`, `ethereum`), token or pool `address`, and optional `timeframe` (`5m`, `15m`, `1h`, `4h`, `1d`; default `1h`). Returns `candles[]` (OHLCV), `rsi_14`, `macd`, `ema`, and `trend_signal`. Do not use for quick spot price quotes (use get_token_spot_prices) or contract security audits (use check_evm_token_risk or check_solana_token_risk). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "maxLength": 60,
          "description": "Token address or symbol (or pool address)"
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "Network: base, ethereum, arbitrum, optimism, solana"
        },
        "timeframe": {
          "type": "string",
          "maxLength": 12,
          "default": "hour",
          "description": "Candle timeframe: minute, hour, day"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Computed VWAP, RSI, EMA, MACD technical indicators",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "token": {
          "type": "string"
        },
        "chain": {
          "type": "string"
        },
        "pool_address": {
          "type": "string"
        },
        "timeframe": {
          "type": "string"
        },
        "indicators": {
          "type": "object",
          "properties": {
            "candles": {
              "type": "integer"
            },
            "latest_close": {
              "type": "number"
            },
            "vwap": {
              "type": "number"
            },
            "rsi_14": {
              "type": "number"
            },
            "ema_9": {
              "type": "number"
            },
            "ema_21": {
              "type": "number"
            },
            "macd": {
              "type": "object",
              "properties": {
                "macd": {
                  "type": "number"
                },
                "signal": {
                  "type": "number"
                },
                "histogram": {
                  "type": "number"
                }
              }
            },
            "volatility_pct": {
              "type": "number"
            },
            "trend": {
              "type": "string"
            }
          }
        },
        "ai": {
          "type": "object",
          "properties": {
            "bias": {
              "type": "string"
            },
            "summary": {
              "type": "string"
            },
            "source": {
              "type": "string"
            }
          }
        },
        "data_source": {
          "type": "string"
        },
        "as_of": {
          "type": "string"
        },
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_polymarket_markets",
    "title": "Polymarket live odds & spread radar",
    "description": "Fetch live Polymarket prediction markets with implied outcome odds, 24h volume, liquidity, and orderbook bid/ask spreads. Filter with optional keyword `q`, `min_volume_usd` (default 0), `limit` (1-50, default 15), and `include_closed` (default false). Returns `markets[]` with `question`, `outcomes`, `volume_24h_usd`, and `spread_bps`. Do not use for DeFi yield pools (use get_defi_yield_pools) or crypto news (use get_crypto_news). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "description": "Optional keyword filter (e.g. bitcoin, fed, trump, eth)"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 50,
          "default": 15,
          "description": "Max markets to return (1-50)"
        },
        "min_volume_usd": {
          "type": "number",
          "minimum": 0.0,
          "default": 0.0,
          "description": "Minimum 24h volume USD filter"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Optional AI brief on top mispriced/active markets"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Polymarket live odds & spread radar",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "markets": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "question": {
                "type": "string"
              },
              "outcomes": {
                "type": "object",
                "properties": {
                  "Yes": {
                    "type": "number"
                  },
                  "No": {
                    "type": "number"
                  }
                }
              },
              "volume_24h_usd": {
                "type": "number"
              },
              "liquidity_usd": {
                "type": "number"
              },
              "spread_bps": {
                "type": "integer"
              }
            }
          }
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_defi_yield_pools",
    "title": "Cross-chain DeFi real-yield & liquidity matrix",
    "description": "Screen real-yield DeFi liquidity pools across Aave, Aerodrome, Uniswap, and other protocols. Pass optional `chain` (default `base`; use `all` for multi-chain pools >= $5M TVL), `asset` filter (e.g. `USDC`, `WETH`), and `min_tvl_usd`. Returns ranked `pools[]` with `project`, `symbol`, `apy`, `apy_base`, `apy_reward`, and `tvl_usd`. Do not use for prediction markets (use get_polymarket_markets) or token security checks (use check_evm_token_risk). 1 free try per IP, then HTTP 402 ($0.005 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "maxLength": 40,
          "default": "base",
          "description": "Target chain (e.g. 'base', 'ethereum', 'arbitrum', 'solana', or 'all')"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Cross-chain DeFi real-yield & liquidity matrix",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "chain": {
          "type": "string"
        },
        "min_tvl_usd": {
          "type": "number"
        },
        "pool_count": {
          "type": "integer"
        },
        "top_opportunity_pool": {
          "type": "string"
        },
        "average_net_apy": {
          "type": "number"
        },
        "risk_adjusted_rankings": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "strategic_advice": {
          "type": "string"
        },
        "pools": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "pool_id": {
                "type": "string"
              },
              "chain": {
                "type": "string"
              },
              "protocol": {
                "type": "string"
              },
              "symbol": {
                "type": "string"
              },
              "tvl_usd": {
                "type": "number"
              },
              "apy_base": {
                "type": "number"
              },
              "apy_reward": {
                "type": "number"
              },
              "apy_total": {
                "type": "number"
              },
              "apy_mean_30d": {
                "type": "number"
              },
              "il_risk": {
                "type": "string"
              },
              "stablecoin": {
                "type": "integer"
              },
              "exposure": {
                "type": "string"
              },
              "risk_adjusted_score": {
                "type": "number"
              },
              "scraped_at": {
                "type": "string"
              }
            }
          }
        },
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_crypto_news",
    "title": "Crypto news sentiment",
    "description": "Fetch curated, deduplicated crypto news articles with extracted tickers, sentiment scores, source tier, and age in minutes. Pass optional `q` keyword or ticker filter, `limit` (1-30, default 10), and `sort` (`fresh` or `quality`). Returns `articles[]` with `title`, `url`, `tickers[]`, `sentiment`, and `age_minutes`. Do not use for general non-crypto web search (use search_web) or single-page extraction (use fetch_web_markdown). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "maxLength": 200,
          "description": "Filter headlines by text (e.g. 'ETF', 'stablecoin')"
        },
        "ticker": {
          "type": "string",
          "enum": [
            "AAVE",
            "ADA",
            "APT",
            "ARB",
            "ATOM",
            "AVAX",
            "BCH",
            "BNB",
            "BTC",
            "COIN",
            "DAI",
            "DOGE",
            "DOT",
            "ENA",
            "ETC",
            "ETH",
            "FIL",
            "HBAR",
            "HYPE",
            "INJ",
            "LINK",
            "LTC",
            "MSTR",
            "NEAR",
            "ONDO",
            "OP",
            "PEPE",
            "POL",
            "PYUSD",
            "SEI",
            "SHIB",
            "SOL",
            "SUI",
            "TAO",
            "TON",
            "TRX",
            "UNI",
            "USDC",
            "USDT",
            "WLD",
            "XLM",
            "XMR",
            "XRP"
          ],
          "maxLength": 10,
          "description": "Only articles mentioning this ticker (BTC, ETH, SOL, USDC...)"
        },
        "asset": {
          "type": "string",
          "maxLength": 10,
          "description": "Alias of ticker (e.g. USDC, BTC, ETH)"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 200,
          "default": 10,
          "description": "Max articles (default 10)"
        },
        "sort": {
          "type": "string",
          "enum": [
            "quality",
            "newest"
          ],
          "maxLength": 10,
          "default": "quality",
          "description": "quality (freshness + outlet + coverage, default) or newest"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Crypto news sentiment",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "query": {
          "type": [
            "string",
            "null"
          ]
        },
        "ticker": {
          "type": "string"
        },
        "data_source": {
          "type": "string"
        },
        "sort": {
          "type": "string"
        },
        "count": {
          "type": "integer"
        },
        "dedup": {
          "type": "object",
          "properties": {
            "candidates": {
              "type": "integer"
            },
            "unique_stories": {
              "type": "integer"
            },
            "duplicates_merged": {
              "type": "integer"
            }
          }
        },
        "breaking_count": {
          "type": "integer"
        },
        "freshness": {
          "type": "object",
          "properties": {
            "newest_article_age_minutes": {
              "type": "number"
            },
            "index_last_updated_minutes_ago": {
              "type": "number"
            },
            "target_minutes": {
              "type": "integer"
            },
            "fresh": {
              "type": "boolean"
            }
          }
        },
        "sentiment": {
          "type": "object",
          "properties": {
            "distribution": {
              "type": "object",
              "properties": {
                "bullish": {
                  "type": "integer"
                },
                "bearish": {
                  "type": "integer"
                },
                "neutral": {
                  "type": "integer"
                }
              }
            },
            "dominant": {
              "type": "string"
            },
            "bullish_ratio": {
              "type": "number"
            },
            "scoring": {
              "type": "object",
              "properties": {
                "llm_calls": {
                  "type": "integer"
                },
                "llm_scored": {
                  "type": "integer"
                },
                "status": {
                  "type": "string"
                },
                "methods": {
                  "type": "object",
                  "properties": {
                    "crew_llm": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        },
        "mentioned_tickers": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "ticker": {
                "type": "string"
              },
              "count": {
                "type": "integer"
              }
            }
          }
        },
        "results": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "title": {
                "type": "string"
              },
              "url": {
                "type": "string"
              },
              "source": {
                "type": "string"
              },
              "category": {
                "type": "string"
              },
              "summary": {
                "type": "string"
              },
              "sentiment": {
                "type": "string"
              },
              "sentiment_method": {
                "type": "string"
              },
              "entities": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "mentioned_tickers": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "published_at": {
                "type": "string"
              },
              "scraped_at": {
                "type": "string"
              },
              "full_text_extracted": {
                "type": "boolean"
              },
              "word_count": {
                "type": "integer"
              },
              "read_time_min": {
                "type": "integer"
              },
              "summary_source": {
                "type": "string"
              },
              "tickers": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "source_count": {
                "type": "integer"
              },
              "also_reported_by": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "source": {
                      "type": "string"
                    },
                    "url": {
                      "type": "string"
                    },
                    "title": {
                      "type": "string"
                    },
                    "published_at": {
                      "type": "string"
                    }
                  }
                }
              },
              "first_reported_at": {
                "type": "string"
              },
              "age_minutes": {
                "type": "number"
              },
              "breaking": {
                "type": "boolean"
              },
              "breaking_reasons": {
                "type": "array",
                "items": {}
              },
              "source_tier": {
                "type": "string"
              },
              "quality_score": {
                "type": "number"
              },
              "tickers_in_body": {
                "type": "array",
                "items": {}
              },
              "full_text_available": {
                "type": "boolean"
              }
            }
          }
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_sec_company_filings",
    "title": "SEC EDGAR company intelligence",
    "description": "Fetch SEC EDGAR company intelligence, CIK identifier, recent 10-K/10-Q/8-K filings, financials, and news sentiment for any US public company. Pass stock `ticker` or company `query` (e.g. `COIN`, `NVDA`, `AAPL`). Returns `ticker`, `cik`, `company_name`, `recent_filings[]`, `financials`, and `news_sentiment`. Do not use for general web search (use search_web) or crypto-only feeds (use get_crypto_news). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "maxLength": 10,
          "description": "Any SEC-registered stock ticker (e.g., AAPL, COST, WMT, NVDA). Unknown tickers return 404 and are not charged."
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 500,
          "default": 50,
          "description": "Max results to return (default 50, max 500)"
        },
        "tickers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "maxItems": 5,
          "description": "Batch: array of up to 5 tickers; priced unit price x count"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Return only these result keys, e.g. [\"ticker\",\"company_name\",\"recent_filings\"]"
        },
        "include_news": {
          "type": "boolean",
          "default": true,
          "description": "Include recent news headlines with sentiment for the company"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "SEC EDGAR company intelligence",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "ticker": {
          "type": "string"
        },
        "count": {
          "type": "integer"
        },
        "results": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "integer"
              },
              "ticker": {
                "type": "string"
              },
              "company_name": {
                "type": "string"
              },
              "cik": {
                "type": "string"
              },
              "sic_code": {
                "type": "string"
              },
              "sic_description": {
                "type": "string"
              },
              "state": {
                "type": "string"
              },
              "fiscal_year_end": {
                "type": "string"
              },
              "recent_filings": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "form": {
                      "type": "string"
                    },
                    "date": {
                      "type": "string"
                    },
                    "description": {
                      "type": "string"
                    },
                    "accession": {
                      "type": "string"
                    }
                  }
                }
              },
              "enrichment": {
                "type": "object",
                "properties": {
                  "summary": {
                    "type": "string"
                  },
                  "sector": {
                    "type": "string"
                  },
                  "key_products": {
                    "type": "array",
                    "items": {}
                  },
                  "recent_activity": {
                    "type": "string"
                  },
                  "risk_factors": {
                    "type": "array",
                    "items": {}
                  },
                  "outlook": {
                    "type": "string"
                  }
                }
              },
              "scraped_at": {
                "type": "string"
              },
              "financials": {
                "type": "object",
                "properties": {
                  "revenue_usd": {
                    "type": "integer"
                  },
                  "net_income_usd": {
                    "type": "integer"
                  },
                  "operating_income_usd": {
                    "type": "integer"
                  },
                  "eps_diluted": {
                    "type": "number"
                  },
                  "total_assets_usd": {
                    "type": "integer"
                  },
                  "total_liabilities_usd": {
                    "type": "integer"
                  },
                  "stockholders_equity_usd": {
                    "type": "integer"
                  },
                  "cash_usd": {
                    "type": "integer"
                  },
                  "shares_outstanding": {
                    "type": "integer"
                  },
                  "fiscal_year_period_end": {
                    "type": "string"
                  },
                  "balance_sheet_period_end": {
                    "type": "string"
                  }
                }
              },
              "sentiment": {
                "type": "string"
              },
              "sentiment_source": {
                "type": "string"
              },
              "entities": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "news": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "title": {
                      "type": "string"
                    },
                    "url": {
                      "type": "string"
                    },
                    "source": {
                      "type": "string"
                    },
                    "published_at": {
                      "type": "string"
                    },
                    "sentiment": {
                      "type": "string"
                    }
                  }
                }
              }
            }
          }
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "search_web",
    "title": "Live web search JSON",
    "description": "Run live web and news search across up to 5 queries with structured snippets and URLs. Pass `q` (single query) or `queries` (array of up to 5 strings; billed per query) and optional `limit` (1-20). Returns `results[]` with `title`, `url`, `snippet`, and `source`. Do not use to extract full content from one known URL (use fetch_web_markdown) or for crypto-only feeds (use get_crypto_news). 1 free try per IP, then HTTP 402 ($0.002 USDC/query).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "maxLength": 200,
          "description": "Search query (alias: q)"
        },
        "q": {
          "type": "string",
          "maxLength": 200,
          "description": "Search query \u2014 supports AI, crypto, finance, tech, biotech, energy topics"
        },
        "category": {
          "type": "string",
          "enum": [
            "web",
            "news"
          ],
          "maxLength": 50,
          "description": "Filter by category: web or news"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 500,
          "default": 50,
          "description": "Max results to return per query (default 50, max 500)"
        },
        "queries": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "maxItems": 5,
          "description": "Batch: array of up to 5 queries; priced unit price x count"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Return only these result keys, e.g. [\"title\",\"url\",\"enrichment.sentiment\"]"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Live web search JSON",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "query": {
          "type": "string"
        },
        "category": {
          "type": [
            "string",
            "null"
          ]
        },
        "data_source": {
          "type": "string"
        },
        "count": {
          "type": "integer"
        },
        "results": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "integer"
              },
              "query": {
                "type": "string"
              },
              "category": {
                "type": "string"
              },
              "title": {
                "type": "string"
              },
              "url": {
                "type": "string"
              },
              "snippet": {
                "type": "string"
              },
              "enrichment": {
                "type": "object",
                "properties": {
                  "headline": {
                    "type": "string"
                  },
                  "relevance_score": {
                    "type": "integer"
                  },
                  "key_takeaway": {
                    "type": "string"
                  },
                  "sentiment": {
                    "type": "string"
                  },
                  "entities": {
                    "type": "array",
                    "items": {}
                  },
                  "tags": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "related_queries": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "wikipedia": {
                    "type": "object",
                    "properties": {
                      "title": {
                        "type": "string"
                      },
                      "description": {
                        "type": "string"
                      },
                      "extract": {
                        "type": "string"
                      },
                      "url": {
                        "type": "string"
                      }
                    }
                  },
                  "source": {
                    "type": "string"
                  },
                  "published": {
                    "type": "string"
                  }
                }
              },
              "scraped_at": {
                "type": "string"
              },
              "data_source": {
                "type": "string"
              }
            }
          }
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "fetch_web_markdown",
    "title": "Webpage to clean LLM Markdown",
    "description": "Fetch a single public HTTPS webpage and extract clean, boilerplate-free Markdown for RAG ingestion. Pass `url` (required public HTTP/HTTPS URL) and optional `summarize` boolean (default false; true invokes LLM synthesis). Returns `title`, `markdown`, `word_count`, and optional `summary`. Do not use for multi-site keyword discovery (use search_web). 1 free try per IP, then HTTP 402 ($0.002 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "maxLength": 2000,
          "description": "Any public URL to fetch, clean, and extract content from"
        },
        "summarize": {
          "type": "boolean",
          "default": false,
          "description": "Add LLM-powered summary with entity extraction and sentiment scoring"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay used after the 1 free try rolls over to HTTP 402."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Webpage to clean LLM Markdown",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "url": {
          "type": "string"
        },
        "markdown": {
          "type": "string"
        },
        "word_count": {
          "type": "integer"
        },
        "robots_txt_allowed": {
          "type": "boolean"
        },
        "cached": {
          "type": "boolean"
        },
        "cache_age_seconds": {
          "type": "number"
        },
        "sentiment": {
          "type": "string"
        },
        "sentiment_score": {
          "type": "number"
        },
        "entities": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "nlp_method": {
          "type": "string"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "open_agent_session",
    "title": "Pre-funded agent session tunnel",
    "description": "Mint or renew a prepaid `x402s_...` Bearer session token backed by a $1.00 USDC deposit (Solana or Base) so subsequent tool calls skip per-call signing. Pass optional `ttl_minutes` (range 5-43200; default 43200 = 30 days). Returns `session_token`, `balance_usd`, and `expires_at`. Inspect balance anytime with get_agent_session_status; to top up with card/Apple Pay visit https://apix402data.com/pay (prepaid passes auto-expire at TTL by design \u2014 no close or refund call exists). Do not use for single read calls (call tools directly). Requires HTTP 402 payment ($1.00 USDC).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "payer_address": {
          "type": "string",
          "maxLength": 100,
          "description": "EVM wallet address opening the session (0x...)"
        },
        "ttl_minutes": {
          "type": "integer",
          "minimum": 5,
          "maximum": 43200,
          "default": 43200,
          "description": "Session lifetime in minutes (default 43200 = 30 days, range 5-43200)"
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Pre-funded agent session tunnel",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "session_id": {
          "type": "string"
        },
        "payer_address": {
          "type": "string"
        },
        "session_token": {
          "type": "string"
        },
        "deposited_usd": {
          "type": "number"
        },
        "remaining_usd": {
          "type": "number"
        },
        "expires_at": {
          "type": "string"
        },
        "auth_header_example": {
          "type": "string"
        },
        "schema_version": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        }
      }
    }
  },
  {
    "name": "get_agent_session_status",
    "title": "Check prepaid session balance & expiry",
    "description": "Check remaining USD balance, call count, active status, and ISO expiration timestamp for an existing `x402s_...` prepaid session token minted via open_agent_session or https://apix402data.com/pay. Pass `session_token` (required `x402s_...` string). Returns `active`, `remaining_usd`, `calls_made`, and `expires_at`; returns HTTP 404/invalid error if the token is unknown or expired. Do not use to create a new session (use open_agent_session). Free and read-only (never consumes free-trial quota).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "session_token": {
          "type": "string",
          "description": "Prepaid x402s_... session token to inspect."
        }
      },
      "required": [
        "session_token"
      ]
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "endpoint": {
          "type": "string"
        },
        "active": {
          "type": "boolean"
        },
        "remaining_usd": {
          "type": "number"
        },
        "calls_made": {
          "type": "integer"
        },
        "expires_at": {
          "type": "string"
        }
      }
    },
    "annotations": {
      "title": "Check prepaid session balance & expiry",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  }
];
