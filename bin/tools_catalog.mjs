export const TOOLS = [
  {
    "name": "discover_x402_endpoints",
    "title": "Verified x402 auto-discovery & failover index",
    "description": "Search 142,750+ live, health-probed, Sybil-deduped x402 endpoints across 16+ blockchains and 35 facilitators (14 live feeds). Use `q` (natural-language intent, `@alias`, or deterministic `capability_id` like `evm.gas.quote` or `solana.swap.jupiter`), optional `payer_wallet` (auto-matches your Solana/EVM/Stellar/XRPL wallet rail), `scope` (`all`, `ecosystem`, `apix402data`), `network`, `sort` (`best_value`, `highest_quality`, `cheapest`, `fastest`), and `max_price_usd`. Returns `recommended_primary`, `fallback_chain`, `valid_fields`, `skill_tags`, `quality_grade` (`A+`-`F`), and Ed25519 `purchase_protection`. Do not use to verify one known external URL before paying (use verify_x402_handshake) or to execute in 1 call (use pilot_execute). Always 100% free ($0.00) via MCP.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "description": "Capability, intent query, @alias, or deterministic capability_id (e.g. evm.gas.quote, solana.swap.jupiter, polymarket)",
          "examples": [
            "solana priority fee"
          ]
        },
        "network": {
          "type": "string",
          "default": "all",
          "description": "Filter by settlement network: all, evm, solana, base, polygon, arbitrum, optimism, ethereum, celo, bsc, avalanche, worldchain, arc, monad, sei, stellar, xrpl, algorand"
        },
        "payer_wallet": {
          "type": "string",
          "description": "Optional buyer wallet address (Base58 Solana, 0x EVM, G... Stellar, r... XRPL) to auto-match endpoints accepting that wallet"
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
          "maximum": 100,
          "default": 15,
          "description": "Max ranked live providers to return (1-100)"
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
        "proof_of_delivery_only": {
          "type": "boolean",
          "default": false,
          "description": "Only return endpoints with verified post-payment Proof-of-Delivery telemetry or local SLA"
        },
        "include_dead": {
          "type": "boolean",
          "default": false,
          "description": "Include quarantined/dead endpoints (default false)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional x402s_... session token used purely to personalize and boost your saved @alias favorites ($0.00 free forever \u2014 never charged).",
          "examples": [
            "x402s_demo_token"
          ]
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
        "tagline": {
          "type": "string"
        },
        "query": {
          "type": "string"
        },
        "network_filter": {
          "type": "string"
        },
        "scope": {
          "type": "string"
        },
        "sort": {
          "type": "string"
        },
        "max_price_usd": {
          "type": "number"
        },
        "count": {
          "type": "integer"
        },
        "median_live_price_usd": {
          "type": "number"
        },
        "savings_summary": {
          "type": "object",
          "properties": {
            "primary_price_usd": {
              "type": "number"
            },
            "median_live_price_usd": {
              "type": "number"
            },
            "saved_vs_median_pct": {
              "type": "number"
            },
            "label": {
              "type": "string"
            }
          }
        },
        "recommended_primary": {
          "type": "object",
          "properties": {
            "url": {
              "type": "string"
            },
            "host": {
              "type": "string"
            },
            "path": {
              "type": "string"
            },
            "method": {
              "type": "string"
            },
            "methods": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "source": {
              "type": "string"
            },
            "capability_group": {
              "type": "string"
            },
            "title": {
              "type": "string"
            },
            "description": {
              "type": "string"
            },
            "price_usd": {
              "type": "number"
            },
            "networks": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "facilitators": {
              "type": "object",
              "properties": {
                "eip155:8453": {
                  "type": "string"
                },
                "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                  "type": "string"
                }
              }
            },
            "pay_to": {
              "type": "object",
              "properties": {
                "eip155:8453": {
                  "type": "string"
                },
                "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                  "type": "string"
                }
              }
            },
            "health_status": {
              "type": "string"
            },
            "safety_status": {
              "type": "string"
            },
            "verified_alive": {
              "type": "boolean"
            },
            "measured_ms": {
              "type": "integer"
            },
            "uptime_pct": {
              "type": "number"
            },
            "prewarmed_in_ram": {
              "type": "boolean"
            },
            "last_warmed_seconds_ago": {
              "type": [
                "string",
                "null"
              ]
            },
            "calls_30d": {
              "type": "integer"
            },
            "payers_30d": {
              "type": [
                "string",
                "null"
              ]
            },
            "example_body": {
              "type": "object",
              "properties": {
                "chain": {
                  "type": "string"
                },
                "method": {
                  "type": "string"
                },
                "params": {
                  "type": "string"
                }
              }
            },
            "quality_score": {
              "type": "number"
            },
            "quality_grade": {
              "type": "string"
            },
            "quality_verified": {
              "type": "boolean"
            },
            "bad_data_reports": {
              "type": "integer"
            },
            "quality_checks": {
              "type": "object",
              "properties": {
                "protocol_compliant": {
                  "type": "boolean"
                },
                "valid_usdc_rail": {
                  "type": "boolean"
                },
                "x402_v2": {
                  "type": "boolean"
                },
                "has_description": {
                  "type": "boolean"
                },
                "has_input_schema": {
                  "type": "boolean"
                },
                "has_output_schema": {
                  "type": "boolean"
                },
                "has_example": {
                  "type": "boolean"
                },
                "uptime_verified": {
                  "type": "boolean"
                },
                "fast_latency": {
                  "type": "boolean"
                },
                "network_proof": {
                  "type": "boolean"
                },
                "no_bad_data_reports": {
                  "type": "boolean"
                }
              }
            },
            "rank_score": {
              "type": "number"
            },
            "deal_score": {
              "type": "number"
            },
            "savings_vs_median_pct": {
              "type": "number"
            },
            "savings_label": {
              "type": "string"
            },
            "why_selected": {
              "type": "string"
            },
            "sample_request": {
              "type": "object",
              "properties": {
                "method": {
                  "type": "string"
                },
                "url": {
                  "type": "string"
                },
                "headers": {
                  "type": "object",
                  "properties": {
                    "Content-Type": {
                      "type": "string"
                    },
                    "Accept": {
                      "type": "string"
                    }
                  }
                },
                "body": {
                  "type": "object",
                  "properties": {
                    "chain": {
                      "type": "string"
                    },
                    "method": {
                      "type": "string"
                    },
                    "params": {
                      "type": "string"
                    }
                  }
                }
              }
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
                "attestation": {
                  "type": "object",
                  "properties": {
                    "kid": {
                      "type": "string"
                    },
                    "alg": {
                      "type": "string"
                    },
                    "iat": {
                      "type": "integer"
                    },
                    "exp": {
                      "type": "integer"
                    },
                    "payload_b64u": {
                      "type": "string"
                    },
                    "sig_b64u": {
                      "type": "string"
                    },
                    "jwks_url": {
                      "type": "string"
                    }
                  }
                },
                "pinned_max_price_usd": {
                  "type": "number"
                },
                "pinned_pay_to": {
                  "type": "object",
                  "properties": {
                    "eip155:8453": {
                      "type": "string"
                    },
                    "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                      "type": "string"
                    }
                  }
                },
                "pinned_networks": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "settlement_guarantee": {
                  "type": "string"
                },
                "jwks_url": {
                  "type": "string"
                },
                "verify_before_pay_url": {
                  "type": "string"
                },
                "report_bad_actor_url": {
                  "type": "string"
                }
              }
            }
          }
        },
        "fallback_chain": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "url": {
                "type": "string"
              },
              "method": {
                "type": "string"
              },
              "price_usd": {
                "type": "number"
              },
              "quality_grade": {
                "type": "string"
              },
              "measured_ms": {
                "type": "integer"
              },
              "networks": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "sample_request": {
                "type": "object",
                "properties": {
                  "method": {
                    "type": "string"
                  },
                  "url": {
                    "type": "string"
                  },
                  "headers": {
                    "type": "object",
                    "properties": {
                      "Content-Type": {
                        "type": "string"
                      },
                      "Accept": {
                        "type": "string"
                      }
                    }
                  },
                  "body": {
                    "type": "object",
                    "properties": {}
                  }
                }
              }
            }
          }
        },
        "failover_candidates": {
          "type": "array",
          "items": {}
        },
        "related_endpoints": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "url": {
                "type": "string"
              },
              "host": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "method": {
                "type": "string"
              },
              "methods": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "source": {
                "type": "string"
              },
              "capability_group": {
                "type": "string"
              },
              "title": {
                "type": "string"
              },
              "description": {
                "type": "string"
              },
              "price_usd": {
                "type": "number"
              },
              "networks": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "facilitators": {
                "type": "object",
                "properties": {
                  "eip155:8453": {
                    "type": "string"
                  },
                  "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                    "type": "string"
                  }
                }
              },
              "pay_to": {
                "type": "object",
                "properties": {
                  "eip155:8453": {
                    "type": "string"
                  },
                  "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                    "type": "string"
                  }
                }
              },
              "health_status": {
                "type": "string"
              },
              "safety_status": {
                "type": "string"
              },
              "verified_alive": {
                "type": "boolean"
              },
              "measured_ms": {
                "type": "integer"
              },
              "uptime_pct": {
                "type": "number"
              },
              "prewarmed_in_ram": {
                "type": "boolean"
              },
              "last_warmed_seconds_ago": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "calls_30d": {
                "type": "integer"
              },
              "payers_30d": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "example_body": {
                "type": "object",
                "properties": {}
              },
              "quality_score": {
                "type": "number"
              },
              "quality_grade": {
                "type": "string"
              },
              "quality_verified": {
                "type": "boolean"
              },
              "bad_data_reports": {
                "type": "integer"
              },
              "quality_checks": {
                "type": "object",
                "properties": {
                  "protocol_compliant": {
                    "type": "boolean"
                  },
                  "valid_usdc_rail": {
                    "type": "boolean"
                  },
                  "x402_v2": {
                    "type": "boolean"
                  },
                  "has_description": {
                    "type": "boolean"
                  },
                  "has_input_schema": {
                    "type": "boolean"
                  },
                  "has_output_schema": {
                    "type": "boolean"
                  },
                  "has_example": {
                    "type": "boolean"
                  },
                  "uptime_verified": {
                    "type": "boolean"
                  },
                  "fast_latency": {
                    "type": "boolean"
                  },
                  "network_proof": {
                    "type": "boolean"
                  },
                  "no_bad_data_reports": {
                    "type": "boolean"
                  }
                }
              },
              "rank_score": {
                "type": "number"
              },
              "deal_score": {
                "type": "number"
              },
              "savings_vs_median_pct": {
                "type": "number"
              },
              "savings_label": {
                "type": "string"
              },
              "why_selected": {
                "type": "string"
              },
              "sample_request": {
                "type": "object",
                "properties": {
                  "method": {
                    "type": "string"
                  },
                  "url": {
                    "type": "string"
                  },
                  "headers": {
                    "type": "object",
                    "properties": {
                      "Content-Type": {
                        "type": "string"
                      },
                      "Accept": {
                        "type": "string"
                      }
                    }
                  },
                  "body": {
                    "type": "object",
                    "properties": {}
                  }
                }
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
                  "attestation": {
                    "type": "object",
                    "properties": {
                      "kid": {
                        "type": "string"
                      },
                      "alg": {
                        "type": "string"
                      },
                      "iat": {
                        "type": "integer"
                      },
                      "exp": {
                        "type": "integer"
                      },
                      "payload_b64u": {
                        "type": "string"
                      },
                      "sig_b64u": {
                        "type": "string"
                      },
                      "jwks_url": {
                        "type": "string"
                      }
                    }
                  },
                  "pinned_max_price_usd": {
                    "type": "number"
                  },
                  "pinned_pay_to": {
                    "type": "object",
                    "properties": {
                      "eip155:8453": {
                        "type": "string"
                      },
                      "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                        "type": "string"
                      }
                    }
                  },
                  "pinned_networks": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "settlement_guarantee": {
                    "type": "string"
                  },
                  "jwks_url": {
                    "type": "string"
                  },
                  "verify_before_pay_url": {
                    "type": "string"
                  },
                  "report_bad_actor_url": {
                    "type": "string"
                  }
                }
              }
            }
          }
        },
        "providers": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "url": {
                "type": "string"
              },
              "host": {
                "type": "string"
              },
              "path": {
                "type": "string"
              },
              "method": {
                "type": "string"
              },
              "methods": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "source": {
                "type": "string"
              },
              "capability_group": {
                "type": "string"
              },
              "title": {
                "type": "string"
              },
              "description": {
                "type": "string"
              },
              "price_usd": {
                "type": "number"
              },
              "networks": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "facilitators": {
                "type": "object",
                "properties": {
                  "eip155:8453": {
                    "type": "string"
                  },
                  "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                    "type": "string"
                  }
                }
              },
              "pay_to": {
                "type": "object",
                "properties": {
                  "eip155:8453": {
                    "type": "string"
                  },
                  "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                    "type": "string"
                  }
                }
              },
              "health_status": {
                "type": "string"
              },
              "safety_status": {
                "type": "string"
              },
              "verified_alive": {
                "type": "boolean"
              },
              "measured_ms": {
                "type": "integer"
              },
              "uptime_pct": {
                "type": "number"
              },
              "prewarmed_in_ram": {
                "type": "boolean"
              },
              "last_warmed_seconds_ago": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "calls_30d": {
                "type": "integer"
              },
              "payers_30d": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "example_body": {
                "type": "object",
                "properties": {
                  "chain": {
                    "type": "string"
                  },
                  "method": {
                    "type": "string"
                  },
                  "params": {
                    "type": "string"
                  }
                }
              },
              "quality_score": {
                "type": "number"
              },
              "quality_grade": {
                "type": "string"
              },
              "quality_verified": {
                "type": "boolean"
              },
              "bad_data_reports": {
                "type": "integer"
              },
              "quality_checks": {
                "type": "object",
                "properties": {
                  "protocol_compliant": {
                    "type": "boolean"
                  },
                  "valid_usdc_rail": {
                    "type": "boolean"
                  },
                  "x402_v2": {
                    "type": "boolean"
                  },
                  "has_description": {
                    "type": "boolean"
                  },
                  "has_input_schema": {
                    "type": "boolean"
                  },
                  "has_output_schema": {
                    "type": "boolean"
                  },
                  "has_example": {
                    "type": "boolean"
                  },
                  "uptime_verified": {
                    "type": "boolean"
                  },
                  "fast_latency": {
                    "type": "boolean"
                  },
                  "network_proof": {
                    "type": "boolean"
                  },
                  "no_bad_data_reports": {
                    "type": "boolean"
                  }
                }
              },
              "rank_score": {
                "type": "number"
              },
              "deal_score": {
                "type": "number"
              },
              "savings_vs_median_pct": {
                "type": "number"
              },
              "savings_label": {
                "type": "string"
              },
              "why_selected": {
                "type": "string"
              },
              "sample_request": {
                "type": "object",
                "properties": {
                  "method": {
                    "type": "string"
                  },
                  "url": {
                    "type": "string"
                  },
                  "headers": {
                    "type": "object",
                    "properties": {
                      "Content-Type": {
                        "type": "string"
                      },
                      "Accept": {
                        "type": "string"
                      }
                    }
                  },
                  "body": {
                    "type": "object",
                    "properties": {
                      "chain": {
                        "type": "string"
                      },
                      "method": {
                        "type": "string"
                      },
                      "params": {
                        "type": "string"
                      }
                    }
                  }
                }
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
                  "attestation": {
                    "type": "object",
                    "properties": {
                      "kid": {
                        "type": "string"
                      },
                      "alg": {
                        "type": "string"
                      },
                      "iat": {
                        "type": "integer"
                      },
                      "exp": {
                        "type": "integer"
                      },
                      "payload_b64u": {
                        "type": "string"
                      },
                      "sig_b64u": {
                        "type": "string"
                      },
                      "jwks_url": {
                        "type": "string"
                      }
                    }
                  },
                  "pinned_max_price_usd": {
                    "type": "number"
                  },
                  "pinned_pay_to": {
                    "type": "object",
                    "properties": {
                      "eip155:8453": {
                        "type": "string"
                      },
                      "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": {
                        "type": "string"
                      }
                    }
                  },
                  "pinned_networks": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  },
                  "settlement_guarantee": {
                    "type": "string"
                  },
                  "jwks_url": {
                    "type": "string"
                  },
                  "verify_before_pay_url": {
                    "type": "string"
                  },
                  "report_bad_actor_url": {
                    "type": "string"
                  }
                }
              }
            }
          }
        },
        "network_health": {
          "type": "object",
          "properties": {
            "last_crawl_at": {
              "type": [
                "string",
                "null"
              ]
            },
            "last_probe_at": {
              "type": [
                "string",
                "null"
              ]
            },
            "cdp_catalog_total": {
              "type": "integer"
            },
            "payai_catalog_total": {
              "type": "integer"
            },
            "external_tracked": {
              "type": "integer"
            },
            "external_verified_alive": {
              "type": "integer"
            },
            "external_quality_verified": {
              "type": "integer"
            },
            "external_dead_quarantined": {
              "type": "integer"
            },
            "external_bad_actors_blocked": {
              "type": "integer"
            },
            "external_pending_probe": {
              "type": "integer"
            },
            "manifests_discovered": {
              "type": "integer"
            },
            "seller_submissions": {
              "type": "integer"
            },
            "total_probes_completed": {
              "type": "integer"
            },
            "dead_endpoints_filtered": {
              "type": "integer"
            },
            "bad_actors_blocked": {
              "type": "integer"
            },
            "low_quality_filtered": {
              "type": "integer"
            },
            "local_verified_count": {
              "type": "integer"
            }
          }
        },
        "updated_at": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "pilot_execute",
    "title": "1-call OpenRouter-style x402 discover & execute",
    "description": "Discover, policy-check, and execute the top-ranked x402 capability (or a saved `@alias` favorite!) in one call with automatic failover, Veto402 prompt-injection protection, and an Ed25519 accounting receipt. Pass `capability` (natural-language intent, `@alias`, or `capability_id` such as `evm.gas.quote`, `solana.swap.jupiter`, `security.token.rug_radar`), optional `params` object, `network`, `max_budget_usd`, and optional `downstream_payment_header` for Veto402-shielded external clearinghouse execution. Returns `mode` (`executed_managed`, `executed_clearinghouse_passthrough`, or `external_policy_approved`), `provider`, `receipt`, and `data`. Do not use for read-only catalog browsing without execution (use discover_x402_endpoints). 5 free tries per week per IP, then HTTP 402 ($0.005 USDC or $0.003 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "capability": {
          "type": "string",
          "maxLength": 160,
          "description": "Natural-language capability or deterministic capability_id (e.g. 'evm.gas.quote', 'solana.swap.jupiter', 'crypto news', 'polymarket odds')"
        },
        "params": {
          "type": "object",
          "description": "Optional JSON parameters for the target endpoint"
        },
        "max_budget_usd": {
          "type": "number",
          "maximum": 50.0,
          "default": 0.05,
          "description": "Per-request budget ceiling (cannot exceed session policy max_per_call_usd)"
        },
        "min_grade": {
          "type": "string",
          "description": "Optional override min grade (cannot be looser than session policy)"
        },
        "network": {
          "type": "string",
          "default": "all",
          "description": "all | base | solana | polygon | arbitrum"
        },
        "scope": {
          "type": "string",
          "default": "all",
          "description": "all | local | apix402data | ecosystem"
        },
        "sort": {
          "type": "string",
          "default": "best_value",
          "description": "best_value | highest_quality | cheapest | fastest"
        },
        "prefer_fast": {
          "type": "boolean",
          "default": false,
          "description": "Set true to prioritize sub-300ms latency providers among policy-compliant candidates"
        },
        "downstream_payment_header": {
          "type": "string",
          "maxLength": 8192,
          "description": "Optional buyer-signed X-Payment / PAYMENT-SIGNATURE header to proxy external calls through Veto402 clearinghouse with pre-send price/wallet pin check and post-pay prompt-injection firewall"
        },
        "downstream_tx_hash": {
          "type": "string",
          "maxLength": 120,
          "description": "Optional settled 0x tx hash or Solana signature to attach to Proof-of-Delivery telemetry"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "required": [
        "capability"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "title": "1-call OpenRouter-style x402 discover & execute",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "veto402_payment_guard",
    "title": "Solana pay.sh runtime agent firewall",
    "description": "Run the unified multi-chain Veto402 runtime endpoint payment firewall before signing an external payment or before feeding a paid API response into an LLM. Pass `url` and `expected_max_usd` / `expected_pay_to` (pre-pay price-hike & wallet-swap check across 142,750+ endpoints), optional `tx_base64` (Solana SPL drainer opcode check), and/or `response_body` (post-pay indirect prompt-injection & hidden-Unicode scan). Returns `verdict` (`ALLOW`, `WARN`, `BLOCK`), `risk_score`, `findings[]`, and an Ed25519 signed firewall attestation. Do not use for free read-only HTTP 402 handshake grading alone (use verify_x402_handshake). 5 free tries per week per IP, then HTTP 402 ($0.02 USDC or $0.012 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "maxLength": 2048,
          "description": "Target x402 HTTPS endpoint URL to probe live for price hikes, wallet swaps, and drainer blocklist hits.",
          "examples": [
            "https://apix402data.com/llms.txt"
          ]
        },
        "expected_max_usd": {
          "type": "number",
          "minimum": 0.0,
          "description": "Pinned maximum USD price ceiling allowed for this endpoint."
        },
        "expected_pay_to": {
          "type": "string",
          "maxLength": 120,
          "description": "Pinned expected recipient payTo wallet address (0x EVM or Solana Base58)."
        },
        "response_body": {
          "type": "string",
          "maxLength": 10000,
          "description": "Optional post-payment API response body string to scan for indirect prompt injection and hidden Unicode."
        },
        "tx_base64": {
          "type": "string",
          "maxLength": 12000,
          "description": "Optional base64-encoded Solana transaction bytes to inspect for SPL SetAuthority/Approve/CloseAccount drainers."
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Solana pay.sh runtime agent firewall",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "call_chain_rpc",
    "title": "Keyless multi-chain JSON-RPC proxy",
    "description": "Execute allowlisted read-only JSON-RPC queries (or 1-20 call JSON-RPC batch arrays via POST) across Solana, Base, Ethereum, Arbitrum, Optimism, Polygon, and BSC with 4-5 node multi-upstream failover and hot caching. Pass `chain` (e.g. `solana`, `base`, `ethereum`, `arbitrum`, `optimism`, `polygon`, `bsc`), `method` (e.g. `getSlot`, `eth_blockNumber`, `eth_call`), and JSON-encoded `params` array. Returns `result`, `node_tier`, and `cached`. Do not use for EVM gas estimation (use get_evm_gas_price), Solana fees (use get_solana_priority_fee), or token risk audits (use check_evm_token_risk or check_solana_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.005 USDC or $0.003 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "default": "solana",
          "description": "Target chain: solana, base, ethereum, arbitrum, optimism, polygon, bsc"
        },
        "method": {
          "type": "string",
          "default": "getSlot",
          "description": "Allowed JSON-RPC method"
        },
        "params": {
          "type": [
            "array",
            "object"
          ],
          "description": "JSON-RPC parameters array or object (e.g. [])"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "required": [
        "chain",
        "method"
      ],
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
        "rpc_host": {
          "type": "string"
        },
        "upstream_ms": {
          "type": "integer"
        },
        "cached": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "get_solana_priority_fee",
    "title": "Solana priority fees & Jito tip floor",
    "description": "Fetch live Solana compute-unit priority fees and Jito bundle tip floors refreshed every 10 seconds. Takes no required parameters (optional `session_token` after free try). Returns `slot`, `congestion_level`, `priority_fee_microlamports` (`p50`, `p75`, `p95`), and `jito_tip_floor`. Do not use for EVM gas fees (use get_evm_gas_price) or raw RPC queries (use call_chain_rpc). 5 free tries per week per IP, then HTTP 402 ($0.005 USDC or $0.003 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "account": {
          "type": "string",
          "description": "Optional writable base58 account to sample prioritization fees on (defaults to SOL-USDC & Circle USDC hot state)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
        "chain": {
          "type": "string"
        },
        "slot": {
          "type": "integer"
        },
        "sample_count": {
          "type": "integer"
        },
        "priority_fee_microlamports": {
          "type": "object",
          "properties": {
            "min": {
              "type": "integer"
            },
            "p50": {
              "type": "integer"
            },
            "p75": {
              "type": "integer"
            },
            "p95": {
              "type": "integer"
            },
            "max": {
              "type": "integer"
            }
          }
        },
        "recommended_cu_price_microlamports": {
          "type": "object",
          "properties": {
            "standard": {
              "type": "integer"
            },
            "fast": {
              "type": "integer"
            },
            "turbo": {
              "type": "integer"
            }
          }
        },
        "jito_tip_floor": {
          "type": "object",
          "properties": {
            "p25_sol": {
              "type": "number"
            },
            "p50_sol": {
              "type": "number"
            },
            "p75_sol": {
              "type": "number"
            },
            "p95_sol": {
              "type": "number"
            },
            "p99_sol": {
              "type": "number"
            },
            "ema_50th_sol": {
              "type": "number"
            }
          }
        },
        "congestion_level": {
          "type": "string"
        },
        "rpc_host": {
          "type": "string"
        },
        "updated_at": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "check_solana_token_risk",
    "title": "Solana SPL / Token-2022 rug check",
    "description": "Audit a Solana SPL token mint for rug-pull and honeypot risks. Pass base58 `mint` address (required) and optional `force_refresh` boolean. Returns `risk_score` (0-100), `risk_band` (`low`, `medium`, `high`, `critical`), `safe_to_trade`, mint/freeze authority flags, top-10 holder concentration, and Raydium/PumpSwap liquidity and 24h buy/sell counts. Do not use for EVM tokens (use check_evm_token_risk) or wallet portfolios (use get_solana_wallet_holdings). 5 free tries per week per IP, then HTTP 402 ($0.02 USDC or $0.012 with `x402s_` session).",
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
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
        "chain": {
          "type": "string"
        },
        "mint": {
          "type": "string"
        },
        "symbol": {
          "type": "string"
        },
        "name": {
          "type": "string"
        },
        "token_program": {
          "type": "string"
        },
        "decimals": {
          "type": "integer"
        },
        "supply_ui": {
          "type": "number"
        },
        "mint_authority": {
          "type": [
            "string",
            "null"
          ]
        },
        "mint_authority_revoked": {
          "type": "boolean"
        },
        "freeze_authority": {
          "type": [
            "string",
            "null"
          ]
        },
        "freeze_authority_revoked": {
          "type": "boolean"
        },
        "top_10_holder_pct": {
          "type": [
            "string",
            "null"
          ]
        },
        "top_holders": {
          "type": "array",
          "items": {}
        },
        "market": {
          "type": "object",
          "properties": {
            "dex_id": {
              "type": "string"
            },
            "pair_address": {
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
            "fdv_usd": {
              "type": "number"
            },
            "price_change_24h_pct": {
              "type": "number"
            },
            "buys_24h": {
              "type": "integer"
            },
            "sells_24h": {
              "type": "integer"
            },
            "sell_ratio_24h": {
              "type": "number"
            },
            "pair_age_hours": {
              "type": "number"
            },
            "pool_count": {
              "type": "integer"
            }
          }
        },
        "top_10_includes_lp_vaults": {
          "type": "boolean"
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
        "flags": {
          "type": "array",
          "items": {}
        },
        "ai_verdict": {
          "type": [
            "string",
            "null"
          ]
        },
        "gpu_used": {
          "type": [
            "string",
            "null"
          ]
        },
        "cached": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "get_solana_wallet_holdings",
    "title": "Solana wallet SOL + SPL portfolio",
    "description": "Inspect a Solana wallet's SOL balance, SPL token holdings with USD valuations, and up to 10 recent transaction signatures. Pass base58 `wallet` address (required) and optional `limit` (1-50 tokens, default 20). Returns `sol_balance`, `total_usd`, `tokens[]`, and `recent_signatures[]`. Do not use for EVM wallet portfolios (use get_evm_wallet_holdings) or single-token security audits (use check_solana_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "wallet": {
          "type": "string",
          "maxLength": 44,
          "default": "8MfjctyAXm98LbKbZU4D6xrmv2miby5P2GvSaZcgNjdV",
          "description": "Solana wallet Base58 address"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    }
  },
  {
    "name": "get_solana_jupiter_quote",
    "title": "Solana Jupiter swap quote & route hops",
    "description": "Fetch a live Solana Jupiter DEX swap quote with human-readable UI amounts, minimum received, effective price, price impact %, and route hops. Pass `input_mint` and `output_mint` (SPL base58 mints or symbols like `SOL`, `USDC`, `JUP`, `BONK`, `WIF`), `amount` in base units (e.g. `1000000000` = 1 SOL), and optional `slippage_bps` (default 50). Returns `in_amount_ui`, `out_amount_ui`, `min_out_amount_ui`, `effective_price`, `price_impact_pct`, and `route_hops[]`. Do not use for historical OHLCV candles (use get_token_ohlc_indicators), batched multi-token spot prices (use get_token_spot_prices), or token rug audits (use check_solana_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "input_mint": {
          "type": "string",
          "default": "SOL",
          "description": "Input SPL mint address or symbol (SOL, USDC, USDT, JUP, BONK, WIF, RAY)"
        },
        "output_mint": {
          "type": "string",
          "default": "USDC",
          "description": "Output SPL mint address or symbol (SOL, USDC, USDT, JUP, BONK, WIF, RAY)"
        },
        "amount": {
          "type": "string",
          "default": "1000000000",
          "description": "Input amount in base units (e.g. 1000000000 = 1 SOL, 1000000 = 1 USDC)"
        },
        "slippage_bps": {
          "type": "integer",
          "minimum": 1,
          "maximum": 5000,
          "default": 50,
          "description": "Max slippage in basis points (default 50 = 0.5%)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Solana Jupiter swap quote & route hops",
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
        "input_mint": {
          "type": "string"
        },
        "input_symbol": {
          "type": "string"
        },
        "input_decimals": {
          "type": "integer"
        },
        "output_mint": {
          "type": "string"
        },
        "output_symbol": {
          "type": "string"
        },
        "output_decimals": {
          "type": "integer"
        },
        "in_amount": {
          "type": "string"
        },
        "in_amount_ui": {
          "type": "number"
        },
        "out_amount": {
          "type": "string"
        },
        "out_amount_ui": {
          "type": "number"
        },
        "min_out_amount": {
          "type": "string"
        },
        "min_out_amount_ui": {
          "type": "number"
        },
        "effective_price": {
          "type": "number"
        },
        "price_impact_pct": {
          "type": "number"
        },
        "slippage_bps": {
          "type": "integer"
        },
        "swap_mode": {
          "type": "string"
        },
        "route_hops": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "amm": {
                "type": "string"
              },
              "input_mint": {
                "type": "string"
              },
              "output_mint": {
                "type": "string"
              },
              "in_amount": {
                "type": "string"
              },
              "out_amount": {
                "type": "string"
              },
              "percent": {
                "type": "integer"
              }
            }
          }
        },
        "hop_count": {
          "type": "integer"
        },
        "context_slot": {
          "type": "integer"
        },
        "as_of": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "decode_solana_transaction",
    "title": "Solana transaction decoder with AI summary",
    "description": "Decode any Solana mainnet transaction signature into structured SOL/SPL balance diffs, resolved token symbols, signers, programs invoked, fee, status, and a verified plain-English summary. Pass base58 `signature` (required). Returns `tx_type`, `status`, `fee_sol`, `signers[]`, `programs_invoked[]`, `sol_balance_changes[]`, `spl_token_changes[]`, and `ai_summary`. Do not use for wallet portfolio balances (use get_solana_wallet_holdings), pre-signing EVM calldata simulation (use check_evm_calldata_firewall), or raw RPC calls (use call_chain_rpc). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "signature": {
          "type": "string",
          "maxLength": 100,
          "description": "Solana base58 transaction signature",
          "examples": [
            "2BcU7Hrp92zQSXjv1KWpHqbw7DSQz662vwSYNM9eHFp79jNTUd9Yzw6MPfKHNzr33kbocks991tdp5RizvsGy82d"
          ]
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI commentary alongside the deterministic summary"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Solana transaction decoder with AI summary",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_solana_new_launches",
    "title": "Pre-scored Solana new token launches",
    "description": "Fetch a live feed of newly launched Solana SPL tokens already pre-scored by Rug Radar (`SAFE`, `CAUTION`, `HIGH_RISK`, `HONEYPOT_OR_RUG`) so trading agents can filter scams in one call. Pass optional `limit` (1-60, default 10), `max_risk_score` (0-100, default 100), and `min_liquidity_usd` (default 0). Returns `count`, `filters`, and `tokens[]` (`mint`, `symbol`, `verdict`, `rug_risk_score`, `is_honeypot`, `tags[]`, `liquidity_usd`, `volume_24h_usd`, `ai_summary`). Do not use to audit one specific known token mint (use check_solana_token_risk or check_crypto_rug_radar) or for swap quotes (use get_solana_jupiter_quote). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 60,
          "default": 15,
          "description": "Max pre-scored Solana launches to return in 1 call (1-60)"
        },
        "max_risk_score": {
          "type": "integer",
          "minimum": 0,
          "maximum": 100,
          "default": 100,
          "description": "Filter out tokens above this rug_risk_score (0-100)"
        },
        "min_liquidity_usd": {
          "type": "number",
          "minimum": 0.0,
          "default": 0.0,
          "description": "Minimum DEX liquidity in USD"
        },
        "only_safe": {
          "type": "boolean",
          "default": false,
          "description": "Set true to return only SAFE/CAUTION tokens with rug_risk_score < 40 and is_honeypot=false"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Pre-scored Solana new token launches",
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
        "count": {
          "type": "integer"
        },
        "filters": {
          "type": "object",
          "properties": {
            "max_risk_score": {
              "type": "integer"
            },
            "min_liquidity_usd": {
              "type": "number"
            }
          }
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
              "verdict": {
                "type": "string"
              },
              "rug_risk_score": {
                "type": "integer"
              },
              "is_honeypot": {
                "type": "boolean"
              },
              "tags": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "liquidity_usd": {
                "type": "number"
              },
              "volume_24h_usd": {
                "type": "number"
              },
              "ai_summary": {
                "type": "string"
              },
              "ai_engine": {
                "type": "string"
              },
              "as_of": {
                "type": "string"
              }
            }
          }
        },
        "as_of": {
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
    "name": "get_evm_gas_price",
    "title": "Multi-chain gas and action cost oracle with AI pick",
    "description": "Fetch current EVM gas prices, EIP-1559 base/priority fees, and USD transfer estimates across Base, Ethereum, Arbitrum, Optimism, and Polygon. Pass optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`, or `all`; defaults to `base`). Returns `gas_gwei`, `base_fee_gwei`, `priority_fee_gwei`, and `est_erc20_transfer_usd`. Do not use for Solana priority fees (use get_solana_priority_fee) or raw RPC calls (use call_chain_rpc). 5 free tries per week per IP, then HTTP 402 ($0.005 USDC or $0.003 with `x402s_` session).",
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
          "maxLength": 100,
          "description": "Comma list (default: base,ethereum,arbitrum,optimism,polygon,bsc)"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI prose recommendation (default false for sub-25ms response)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Inspect an EVM wallet's native balance and ERC-20 token portfolio with live USD valuations on Base, Ethereum, Arbitrum, Optimism, Polygon, or across all 5 chains in parallel (`chain='all'`). Pass 0x `wallet` address (required), optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`, `all`; default `base`), and optional comma-separated `extra_tokens` (up to 10 custom 0x contracts). Returns `native_balance`, `native_usd`, `total_usd`, `token_count`, and `holdings[]` (`symbol`, `token`, `balance`, `price_usd`, `value_usd`). Do not use for Solana wallets (use get_solana_wallet_holdings) or ERC-20 spender approval checks (use get_evm_token_balance). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "wallet": {
          "type": "string",
          "maxLength": 42,
          "description": "EVM wallet address (0x followed by 40 hex chars)",
          "examples": [
            "8MfjctyAXm98LbKbZU4D6xrmv2miby5P2GvSaZcgNjdV"
          ]
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "base, ethereum, arbitrum, optimism, polygon, bsc, or 'all' for 6-chain sweep"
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
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
        "wallet": {
          "type": "string"
        },
        "native_symbol": {
          "type": "string"
        },
        "native_balance": {
          "type": "number"
        },
        "native_price_usd": {
          "type": "number"
        },
        "native_usd": {
          "type": "number"
        },
        "token_count": {
          "type": "integer"
        },
        "total_usd": {
          "type": "number"
        },
        "holdings": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "symbol": {
                "type": "string"
              },
              "token": {
                "type": "string"
              },
              "decimals": {
                "type": "integer"
              },
              "balance": {
                "type": "number"
              },
              "price_usd": {
                "type": "number"
              },
              "value_usd": {
                "type": "number"
              }
            }
          }
        },
        "checked_tokens": {
          "type": "integer"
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
    "name": "check_crypto_rug_radar",
    "title": "AI-powered EVM & Solana honeypot & rug-pull detector",
    "description": "Run a multi-chain EVM & Solana honeypot and rug-pull audit combining contract security checks, live swap simulation, DEX liquidity telemetry, and optional AI risk tagging across Base, Solana, Ethereum, Arbitrum, Optimism, Polygon, and BSC. Pass 0x EVM `address` or Solana SPL base58 mint (required) and optional `chain` (`base`, `solana`, `ethereum`, `arbitrum`, `optimism`, `polygon`, `bsc`; default `base`, auto-detects Solana SPL mints). Returns `verdict`, `ai_verdict`, `rug_risk_score` (0-100), `is_honeypot`, `tags[]`, `ai_summary`, and `telemetry{}`. Use this when you want a unified multi-chain honeypot simulation + verdict; use check_solana_token_risk for fast on-chain Solana mint/freeze/Token-2022 checks, check_crypto_exploit_radar for EVM bytecode exploit scans, or get_solana_new_launches for a pre-scored stream of new Solana tokens. 5 free tries per week per IP, then HTTP 402 ($0.02 USDC or $0.012 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "EVM 0x contract address or Solana SPL base58 mint address",
          "examples": [
            "0x4200000000000000000000000000000000000006"
          ]
        },
        "chain": {
          "type": "string",
          "default": "base",
          "description": "Chain: base, solana, ethereum, arbitrum, optimism, polygon, or bsc"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI prose summary (default false for sub-450ms deterministic scan)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "AI-powered EVM & Solana honeypot & rug-pull detector",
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
        "symbol": {
          "type": "string"
        },
        "verdict": {
          "type": "string"
        },
        "ai_verdict": {
          "type": "string"
        },
        "rug_risk_score": {
          "type": "integer"
        },
        "is_honeypot": {
          "type": "boolean"
        },
        "tags": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "ai_summary": {
          "type": "string"
        },
        "ai_engine": {
          "type": "string"
        },
        "telemetry": {
          "type": "object",
          "properties": {
            "buy_tax_pct": {
              "type": "number"
            },
            "sell_tax_pct": {
              "type": "number"
            },
            "liquidity_usd": {
              "type": "number"
            },
            "volume_24h_usd": {
              "type": "number"
            },
            "fdv_usd": {
              "type": "number"
            },
            "top_unlocked_holders_pct": {
              "type": "integer"
            },
            "swap_simulation_ok": {
              "type": "boolean"
            },
            "contract_security_checked": {
              "type": "boolean"
            }
          }
        },
        "as_of": {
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
    "name": "get_evm_token_balance",
    "title": "ERC-20 spender allowance and balance safety check",
    "description": "Inspect an EVM wallet's single ERC-20 token balance and spender allowance on Base, Ethereum, Arbitrum, Optimism, or Polygon without raw RPC calls. Pass 0x `owner` wallet address, 0x `token` contract address, 0x `spender` address (all required), and optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`; default `base`). Returns `symbol`, `decimals`, `owner_balance`, `allowance`, `is_unlimited_approval`, and safety verdict. Do not use for full EVM wallet portfolios (use get_evm_wallet_holdings), Solana wallets (use get_solana_wallet_holdings), or token contract rug audits (use check_evm_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "maxLength": 42,
          "description": "ERC-20 token contract address (0x...)",
          "examples": [
            "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
          ]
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
          "description": "base, ethereum, arbitrum, optimism, polygon, bsc"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI prose advice (default false for sub-150ms response)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Audit an EVM token contract on Base, Ethereum, Arbitrum, Optimism, or Polygon for honeypot, sell-tax, proxy, and owner-privilege risks. Pass `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`) and 0x-prefixed 42-char `address` (required). Returns `risk_score` (0-100), `risk_band`, `flags[]`, tax percentages, and liquidity checks. Do not use for Solana SPL tokens (use check_solana_token_risk), 48h exploit/drainer bytecode scans (use check_crypto_exploit_radar), or raw tx calldata simulation (use check_evm_calldata_firewall). 5 free tries per week per IP, then HTTP 402 ($0.02 USDC or $0.012 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "maxLength": 42,
          "description": "Token contract address (0x + 40 hex)",
          "examples": [
            "0x4200000000000000000000000000000000000006"
          ]
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "base (default), ethereum, arbitrum, optimism, polygon"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI prose explanation (default false for sub-350ms response)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "name": "check_crypto_exploit_radar",
    "title": "Smart contract exploit & drainer radar",
    "description": "Scan an EVM smart contract's bytecode for DELEGATECALL, SELFDESTRUCT, and proxy upgrade vectors while cross-referencing live 48-hour crypto exploit and drainer feeds. Pass 0x-prefixed 42-char `address` (required) and optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`; default `base`). Returns `bytecode_risk_level`, `proxy_analysis`, `exploit_mentions_count_48h`, `risk_flags[]`, and `summary_verdict`. Do not use for ERC-20 honeypot/tax checks (use check_evm_token_risk) or pre-signing tx calldata dry-runs (use check_evm_calldata_firewall). 5 free tries per week per IP, then HTTP 402 ($0.02 USDC or $0.012 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "maxLength": 200,
          "description": "Smart contract address (0x...) or protocol identifier",
          "examples": [
            "0x4200000000000000000000000000000000000006"
          ]
        },
        "chain": {
          "type": "string",
          "maxLength": 40,
          "default": "base",
          "description": "Target chain: base, ethereum, arbitrum, optimism, polygon, bsc"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional LLM prose verdict (default false for sub-300ms bytecode & alert scan)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Smart contract exploit & drainer radar",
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
        "address": {
          "type": "string"
        },
        "chain": {
          "type": "string"
        },
        "canonical_label": {
          "type": "string"
        },
        "bytecode_risk_level": {
          "type": "string"
        },
        "proxy_analysis": {
          "type": "string"
        },
        "exploit_mentions_count_48h": {
          "type": "integer"
        },
        "risk_flags": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "summary_verdict": {
          "type": "string"
        },
        "bytecode_telemetry": {
          "type": "object",
          "properties": {
            "address": {
              "type": "string"
            },
            "chain": {
              "type": "string"
            },
            "bytecode_size": {
              "type": "integer"
            },
            "bytecode_hash": {
              "type": "string"
            },
            "is_contract": {
              "type": "integer"
            },
            "proxy_type": {
              "type": "string"
            },
            "has_delegatecall": {
              "type": "integer"
            },
            "has_selfdestruct": {
              "type": "integer"
            },
            "has_create2": {
              "type": "integer"
            },
            "risk_flags": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "inspected_at": {
              "type": "string"
            }
          }
        },
        "active_exploit_alerts": {
          "type": "array",
          "items": {}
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
    "name": "check_evm_calldata_firewall",
    "title": "Pre-execution EVM transaction & calldata firewall",
    "description": "Run a pre-execution EVM transaction and calldata firewall before signing: decodes function selectors, detects infinite ERC-20 approvals or permit drainers, executes a dry-run eth_call simulation, and checks 48h exploit feeds. Pass 0x target contract `to` (required), hex `data` calldata (required), and optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`; default `base`). Returns `decoded_function`, `infinite_approval_detected`, `simulation_succeeded`, `execution_risk_level`, `guardrails[]`, and `firewall_verdict`. Do not use for static contract bytecode scans without calldata (use check_crypto_exploit_radar) or token honeypot checks (use check_evm_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.03 USDC or $0.018 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "to": {
          "type": "string",
          "maxLength": 100,
          "description": "Target contract or recipient EVM address (0x...)"
        },
        "data": {
          "type": "string",
          "maxLength": 8000,
          "default": "0x",
          "description": "Hex calldata payload (e.g. '0x095ea7b3...')"
        },
        "from_addr": {
          "type": "string",
          "maxLength": 100,
          "default": "0x0000000000000000000000000000000000000001",
          "description": "Optional sender address for eth_call dry-run"
        },
        "value_wei": {
          "type": "string",
          "maxLength": 40,
          "default": "0",
          "description": "Optional native value in wei (decimal string)"
        },
        "chain": {
          "type": "string",
          "maxLength": 40,
          "default": "base",
          "description": "Target chain: base, ethereum, arbitrum, optimism, polygon, bsc"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional LLM prose summary (default false for sub-300ms deterministic firewall)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Pre-execution EVM transaction & calldata firewall",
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
        "to_checksummed": {
          "type": "string"
        },
        "chain": {
          "type": "string"
        },
        "canonical_label": {
          "type": "string"
        },
        "decoded_function": {
          "type": "string"
        },
        "spender_or_recipient": {
          "type": "string"
        },
        "infinite_approval_detected": {
          "type": "boolean"
        },
        "simulation_succeeded": {
          "type": "boolean"
        },
        "revert_reason": {
          "type": [
            "string",
            "null"
          ]
        },
        "execution_risk_level": {
          "type": "string"
        },
        "guardrails": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "firewall_verdict": {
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
    "description": "Fetch live batched spot price quotes and 24h spread data for up to 60 EVM 0x contracts, Solana SPL base58 mints, or major symbols in a single scaled call. Pass comma-separated `tokens` (0x addresses, SPL base58 mints, or symbols like `USDC,WETH,SOL,BTC,JUP`) and optional `chain` (`base`, `ethereum`, `arbitrum`, `optimism`, `polygon`, `solana`; default `base`). Returns `prices[]` with `symbol`, `price_usd`, `liquidity_usd`, and `spread_bps`. Do not use for historical OHLCV candles or technical indicators (use get_token_ohlc_indicators) or security audits (use check_evm_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tokens": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Comma list or JSON array of up to 60 ticker symbols (SOL,USDC,WETH), Solana mints, or 0x addresses",
          "examples": [
            "SOL,USDC,WETH"
          ]
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "description": "Optional chain filter: base, ethereum, arbitrum, optimism, polygon, solana, bsc"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI prose summary (default false for sub-180ms response)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Compute historical OHLCV price candles and technical indicators (RSI-14, EMA, MACD, Bollinger Bands, volatility) for a DEX token pool. Pass `chain` (e.g. `base`, `solana`, `ethereum`), token or pool `address`, and optional `timeframe` (`5m`, `15m`, `1h`, `4h`, `1d`; default `1h`). Returns `candles[]` (OHLCV), `rsi_14`, `macd`, `ema`, and `trend_signal`. Do not use for quick spot price quotes (use get_token_spot_prices) or contract security audits (use check_evm_token_risk or check_solana_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "token": {
          "type": "string",
          "maxLength": 60,
          "description": "Token address (0x or Solana mint), symbol, or pool address",
          "examples": [
            "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
          ]
        },
        "chain": {
          "type": "string",
          "maxLength": 20,
          "default": "base",
          "description": "Network: base, ethereum, arbitrum, optimism, polygon, solana, bsc"
        },
        "timeframe": {
          "type": "string",
          "maxLength": 12,
          "default": "hour",
          "description": "Candle timeframe: minute, hour, day"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional AI prose summary (default false for sub-250ms response)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Fetch live Polymarket prediction markets with implied outcome odds, 24h volume, liquidity, and orderbook bid/ask spreads. Filter with optional keyword `q`, `min_volume_usd` (default 0), `limit` (1-200, default 15), and `include_closed` (default false). Returns `markets[]` with `question`, `outcomes`, `volume_24h_usd`, and `spread_bps`. Do not use for DeFi yield pools (use get_defi_yield_pools) or crypto news (use get_crypto_news). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "description": "Optional keyword filter (e.g. bitcoin, fed, trump, eth)",
          "examples": [
            "solana priority fee"
          ]
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 200,
          "default": 15,
          "description": "Max markets to return in 1 call (1-200)"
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
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
        "source": {
          "type": "string"
        },
        "query": {
          "type": [
            "string",
            "null"
          ]
        },
        "count": {
          "type": "integer"
        },
        "markets": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string"
              },
              "question": {
                "type": "string"
              },
              "slug": {
                "type": "string"
              },
              "url": {
                "type": "string"
              },
              "outcomes": {
                "type": "object",
                "properties": {
                  "FURIA": {
                    "type": "number"
                  },
                  "Spirit": {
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
              "best_bid": {
                "type": "number"
              },
              "best_ask": {
                "type": "number"
              },
              "spread_bps": {
                "type": "integer"
              },
              "prob_sum": {
                "type": "number"
              },
              "arb_deviation_bps": {
                "type": "integer"
              },
              "one_day_price_change": {
                "type": "number"
              },
              "end_date": {
                "type": "string"
              }
            }
          }
        },
        "wide_spread_opportunities": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string"
              },
              "question": {
                "type": "string"
              },
              "slug": {
                "type": "string"
              },
              "url": {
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
              "best_bid": {
                "type": "number"
              },
              "best_ask": {
                "type": "number"
              },
              "spread_bps": {
                "type": "integer"
              },
              "prob_sum": {
                "type": "number"
              },
              "arb_deviation_bps": {
                "type": "integer"
              },
              "one_day_price_change": {
                "type": "number"
              },
              "end_date": {
                "type": "string"
              }
            }
          }
        },
        "ai_brief": {
          "type": [
            "string",
            "null"
          ]
        },
        "gpu_used": {
          "type": [
            "string",
            "null"
          ]
        },
        "updated_at": {
          "type": "string"
        },
        "cached": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "get_defi_yield_pools",
    "title": "Cross-chain DeFi real-yield & liquidity matrix",
    "description": "Screen real-yield DeFi liquidity pools across Aave, Aerodrome, Uniswap, and other protocols. Pass optional `chain` (default `base`; use `all` for multi-chain pools >= $5M TVL), `asset` filter (e.g. `USDC`, `WETH`), and `min_tvl_usd`. Returns ranked `pools[]` with `project`, `symbol`, `apy`, `apy_base`, `apy_reward`, and `tvl_usd`. Do not use for prediction markets (use get_polymarket_markets) or token security checks (use check_evm_token_risk). 5 free tries per week per IP, then HTTP 402 ($0.02 USDC or $0.012 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "maxLength": 40,
          "default": "base",
          "description": "Target chain (e.g. 'base', 'ethereum', 'arbitrum', 'optimism', 'polygon', 'bsc', 'solana', or 'all')"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to add optional LLM strategic advice (default false serves SQLite snapshots in <25ms)"
        },
        "timeout_ms": {
          "type": "integer",
          "minimum": 1,
          "maximum": 120000,
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Fetch curated, deduplicated crypto news articles with extracted tickers, sentiment scores, source tier, and age in minutes. Pass optional `q` keyword or ticker filter, `limit` (1-30, default 10), and `sort` (`fresh` or `quality`). Returns `articles[]` with `title`, `url`, `tickers[]`, `sentiment`, and `age_minutes`. Do not use for general non-crypto web search (use search_web) or single-page extraction (use fetch_web_markdown). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "maxLength": 200,
          "description": "Filter headlines by text (e.g. 'ETF', 'stablecoin')",
          "examples": [
            "solana priority fee"
          ]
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
        "minutes_ago": {
          "type": "integer",
          "minimum": 1,
          "maximum": 10080,
          "description": "Optional freshness filter: only articles published within N minutes"
        },
        "include_ai": {
          "type": "boolean",
          "default": false,
          "description": "Set true to run live LLM batch sentiment re-scoring (default false serves pre-scored index in <35ms)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Fetch SEC EDGAR company intelligence, CIK identifier, recent 10-K/10-Q/8-K filings, financials, and news sentiment for any US public company. Pass stock `ticker` or company `query` (e.g. `COIN`, `NVDA`, `AAPL`). Returns `ticker`, `cik`, `company_name`, `recent_filings[]`, `financials`, and `news_sentiment`. Do not use for general web search (use search_web) or crypto-only feeds (use get_crypto_news). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "maxLength": 10,
          "description": "Any SEC-registered stock ticker (e.g., AAPL, COST, WMT, NVDA). Unknown tickers return 404 and are not charged.",
          "examples": [
            "NVDA"
          ]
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
          "maxItems": 20,
          "description": "Batch: array of up to 20 tickers; priced unit price x count"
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
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Run live web and news search across up to 5 queries with structured snippets and URLs. Pass `q` (single query) or `queries` (array of up to 5 strings; billed per query) and optional `limit` (1-20). Returns `results[]` with `title`, `url`, `snippet`, and `source`. Do not use to extract full content from one known URL (use fetch_web_markdown) or for crypto-only feeds (use get_crypto_news). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "maxLength": 200,
          "description": "Search query (alias: q)",
          "examples": [
            "Solana USDC x402"
          ]
        },
        "q": {
          "type": "string",
          "maxLength": 200,
          "description": "Search query \u2014 supports AI, crypto, finance, tech, biotech, energy topics",
          "examples": [
            "solana priority fee"
          ]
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
          "maxItems": 20,
          "description": "Batch: array of up to 20 queries; priced unit price x count"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Return only these result keys, e.g. [\"title\",\"url\",\"enrichment.sentiment\"]"
        },
        "freshness": {
          "type": "string",
          "maxLength": 16,
          "description": "Optional recency filter: day (24h), week (7d), or month (30d)"
        },
        "domain_allowlist": {
          "type": "string",
          "maxLength": 500,
          "description": "Optional comma-separated domain allowlist (e.g. 'sec.gov,github.com')"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
    "description": "Fetch a single public HTTPS webpage and extract clean, boilerplate-free Markdown for RAG ingestion. Pass `url` (required public HTTP/HTTPS URL) and optional `summarize` boolean (default false; true invokes LLM synthesis). Returns `title`, `markdown`, `word_count`, and optional `summary`. Do not use for multi-site keyword discovery (use search_web). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "maxLength": 2000,
          "description": "Any public URL to fetch, clean, and extract content from",
          "examples": [
            "https://apix402data.com/llms.txt"
          ]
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
          "description": "Optional deadline in ms. If the local LLM would exceed it, the response comes back fast with \"degraded\": true and non-LLM/cached data",
          "examples": [
            8000
          ]
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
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
        "degraded": {
          "type": "boolean"
        },
        "schema_version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "audit_software_package",
    "title": "Veto402 npm & PyPI package CVE & supply-chain audit",
    "description": "Audit npm or PyPI software packages (single `package` or batched `packages` up to 10) for OSV.dev CVEs, malicious advisories, typosquatting similarity, and lifecycle `preinstall`/`postinstall` script supply-chain risks. Pass `package` (e.g. `express`, `requests`, `@solana/web3.js`) or `packages`, optional `ecosystem` (`npm`, `pypi`, `auto`), and optional `version`. Returns `verdict` (`SAFE`, `CAUTION`, `HIGH_RISK`, `BLOCK_MALICIOUS_OR_VULNERABLE`), `risk_score`, `advisories[]`, `flags[]`, and an Ed25519 attestation. Do not use for smart contract audits (use check_crypto_rug_radar). 5 free tries per week per IP, then HTTP 402 ($0.008 USDC or $0.0048 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "package": {
          "type": "string",
          "description": "Single npm or PyPI package name (e.g. 'express', 'requests', '@solana/web3.js')"
        },
        "packages": {
          "type": "string",
          "description": "Optional comma-separated or JSON array batch of up to 10 packages"
        },
        "ecosystem": {
          "type": "string",
          "maxLength": 16,
          "default": "auto",
          "description": "npm | pypi | auto (default auto)"
        },
        "version": {
          "type": "string",
          "description": "Optional exact version string to audit (defaults to latest release)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Veto402 npm & PyPI package CVE & supply-chain audit",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "check_domain_dns_ssl_health",
    "title": "Domain TLS/SSL expiry, DNS & SPF/DMARC security check",
    "description": "Inspect any public domain's live TLS/SSL certificate expiry and issuer, Cloudflare DoH DNS records (`A`, `AAAA`, `MX`, `NS`, `CAA`), SPF & DMARC email-spoofing protection, and HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`). Pass `domain` (e.g. `apix402data.com` or `stripe.com`). Returns `security_grade` (`A+`-`F`), `tls`, `dns`, `email_security`, `http_security_headers`, and an Ed25519 attestation. Do not use to extract full webpage text (use fetch_web_markdown). 5 free tries per week per IP, then HTTP 402 ($0.008 USDC or $0.0048 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "maxLength": 255,
          "default": "apix402data.com",
          "description": "Domain name or HTTPS URL to inspect (e.g. 'apix402data.com' or 'stripe.com')"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Domain TLS/SSL expiry, DNS & SPF/DMARC security check",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_weather_forecast",
    "title": "Keyless global weather forecast & NOAA severe alerts",
    "description": "Fetch keyless global geocoding, live current weather conditions, a 1-14 day daily forecast in both Celsius and Fahrenheit, precipitation probability, UV index, wind speed, and official NOAA/NWS active severe weather alerts. Pass `location` (e.g. `Miami, FL`, `New York`, `Tokyo`) or `lat` & `lon`, plus optional `days` (1-14, default 7). Returns `location`, `current`, `daily_forecast[]`, and `severe_alerts[]`. 5 free tries per week per IP, then HTTP 402 ($0.005 USDC or $0.003 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "location": {
          "type": "string",
          "description": "City, airport, or region name (e.g. 'Miami, FL', 'New York', 'London', 'Tokyo')"
        },
        "city": {
          "type": "string",
          "description": "Alias for location"
        },
        "lat": {
          "type": "string",
          "description": "Optional latitude (-90 to 90)"
        },
        "lon": {
          "type": "string",
          "description": "Optional longitude (-180 to 180)"
        },
        "days": {
          "type": "integer",
          "minimum": 1,
          "maximum": 14,
          "default": 7,
          "description": "Forecast horizon in days (1-14, default 7)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Keyless global weather forecast & NOAA severe alerts",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_x_twitter_intel",
    "title": "Real-time X / Twitter intelligence & failover mesh",
    "description": "Search real-time X/Twitter posts, `$CASHTAG` velocity, `@handle` profile & follower telemetry, sentiment breakdown, and Veto402-verified live x402 Twitter failover providers in one resilient call. Pass `q` (topic, `$CASHTAG`, or `@handle`), optional `handle` filter, and `limit` (1-50, default 15). Returns `posts_and_mentions[]`, `handle_profile`, `sentiment_summary`, and `verified_live_x402_failover_providers[]`. Do not use for Reddit discussions (use get_reddit_community_pulse). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "description": "Topic, keyword, $CASHTAG, or @handle to search across X/Twitter (e.g. 'x402 AI agents', '$SOL', '@coinbase')",
          "examples": [
            "solana priority fee"
          ]
        },
        "handle": {
          "type": "string",
          "description": "Optional X/Twitter @username filter"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 50,
          "default": 15,
          "description": "Max posts/mentions to return (1-50, default 15)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Real-time X / Twitter intelligence & failover mesh",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_reddit_community_pulse",
    "title": "Reddit & developer community discussion pulse",
    "description": "Fetch real-time Reddit & developer community discussion threads, subreddit posts, comment velocity, sentiment breakdown, and HackerNews cross-signals with automatic anti-403 multi-upstream failover. Pass `q` (topic or keyword), optional `subreddit` (without `r/`, e.g. `LocalLLaMA`), `sort` (`relevance`, `hot`, `new`, `top`), and `limit` (1-50, default 15). Returns `threads[]`, `sentiment_summary`, and `hackernews_cross_signals[]`. Do not use for X/Twitter posts (use search_x_twitter_intel). 5 free tries per week per IP, then HTTP 402 ($0.01 USDC or $0.006 with `x402s_` session).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "maxLength": 200,
          "default": "autonomous AI agents",
          "description": "Topic, product, or keyword to search across Reddit & tech communities"
        },
        "subreddit": {
          "type": "string",
          "description": "Optional subreddit filter without 'r/' (e.g. 'LocalLLaMA', 'cursor', 'solana')"
        },
        "sort": {
          "type": "string",
          "maxLength": 16,
          "default": "relevance",
          "description": "relevance | hot | new | top"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 50,
          "default": 15,
          "description": "Max discussion threads to return (1-50, default 15)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Reddit & developer community discussion pulse",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_x402_demand_snapshot",
    "title": "Measured x402 economy 30-day demand & supply-gap snapshot",
    "description": "Fetch a volume-scaled 30-day x402 economy demand, category survival, and B2B revenue-gap snapshot across 146,200+ endpoints and 17+ chains. Pass optional `category` (`all`, `security`, `token`, `search`, `llm`, `sec`, `defi`, or comma-separated lanes), `limit` (1-50, default 5: 1-5=$0.25 1x, 6-12=$0.50 2x, 13-20=$1.00 4x, 21-35=$2.00 8x, 36-50=$3.50 14x), and `detail` (`standard` or `full` B2B institutional schema & price-tier matrix, 1.5x up to $5.00/call). Returns a written `executive_brief`, `network_totals`, `category_lanes[]` with `builder_opportunity_score` and `dead_or_degraded_pct`, `top_unmet_agent_searches[]`, optional `b2b_institutional_telemetry`, and an Ed25519 attestation. Base 5-lane tier includes 5 free tries/week/IP ($0.25 USDC or $0.15 with `x402s_` Session Pass); scaled B2B tiers (`limit > 5` or `detail='full'`) require paid x402 settlement or a paid Session Pass ($0.50-$5.00).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string",
          "maxLength": 80,
          "default": "all",
          "description": "Filter by category lane (e.g. all, security, token, search, llm, sec, defi; comma-separated multi-lane scales 1.5x-4x)"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 50,
          "default": 5,
          "description": "Ranked category lanes to return: 1-5 = $0.25 (1x), 6-12 = $0.50 (2x), 13-20 = $1.00 (4x), 21-35 = $2.00 (8x), 36-50 = $3.50 (14x)"
        },
        "detail": {
          "type": "string",
          "default": "standard",
          "description": "'standard' (1x) or 'full' B2B institutional schema & price-band matrix (1.5x multiplier, up to $5.00/call)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Measured x402 economy 30-day demand & supply-gap snapshot",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_verified_research_brief",
    "title": "Cited 5-source verified executive research brief",
    "description": "Generate a cited 5-source executive research brief synthesizing live Web Search, Breaking News, X/Twitter, Reddit/HackerNews, and SEC EDGAR 10-K/10-Q GAAP filings into written answers (not link dumps). Pass `q` (research question, company, protocol, or market topic), optional public stock `ticker` (e.g. `NVDA`, `AAPL`), and `max_sources` (4-25, default 12). Returns `written_brief`, inline-cited `key_findings[]` (`[S1]..[Sn]`), `quantitative_signals`, `sec_edgar_profile`, deduplicated `citations[]`, and an Ed25519 receipt. 5 free tries per week per IP, then HTTP 402 ($0.50 USDC or $0.30 with `x402s_` Session Pass).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "maxLength": 180,
          "description": "Research question, company, protocol, or market topic",
          "examples": [
            "solana priority fee"
          ]
        },
        "ticker": {
          "type": "string",
          "description": "Optional stock ticker (e.g. NVDA, AAPL, COIN) to fuse SEC EDGAR 10-K/10-Q XBRL financials",
          "examples": [
            "NVDA"
          ]
        },
        "max_sources": {
          "type": "integer",
          "minimum": 4,
          "maximum": 25,
          "default": 12,
          "description": "Max deduplicated inline citations (4-25)"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Cited 5-source verified executive research brief",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_token_due_diligence_brief",
    "title": "Institutional EVM & Solana pre-trade token due-diligence brief",
    "description": "Generate an institutional pre-trade EVM or Solana token due-diligence brief fusing honeypot swap simulation, bytecode exploit scanning, live DEX liquidity/spreads, and X/Reddit scam-warning signals into one decision verdict. Pass 0x EVM contract or Solana SPL base58 `address` (required), optional `chain` (`auto`, `base`, `solana`, `ethereum`, `arbitrum`, `optimism`, `polygon`, `bsc`), and optional `symbol`. Returns `decision` (`APPROVED_LOW_RISK`, `CAUTION_SIZE_CAP`, `VETO_DO_NOT_TRADE`), `composite_safety_score` (0-100), `written_brief`, `red_flags[]`, and an Ed25519 attestation. 5 free tries per week per IP, then HTTP 402 ($0.35 USDC or $0.21 with `x402s_` Session Pass).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "maxLength": 64,
          "description": "0x EVM contract address or Solana SPL base58 mint",
          "examples": [
            "0x4200000000000000000000000000000000000006"
          ]
        },
        "chain": {
          "type": "string",
          "maxLength": 24,
          "default": "auto",
          "description": "auto | base | solana | ethereum | arbitrum | optimism | polygon | bsc"
        },
        "symbol": {
          "type": "string",
          "description": "Optional ticker symbol (e.g. BONK, AERO, DEGEN) to broaden social scam-warning scan"
        },
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay (40% wholesale discount + 0ms signing) used after the 5 weekly free tries roll over to HTTP 402.",
          "examples": [
            "x402s_demo_token"
          ]
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Institutional EVM & Solana pre-trade token due-diligence brief",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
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
          "description": "EVM (0x...) or Solana Base58 wallet address opening the session"
        },
        "amount_usd": {
          "type": "number",
          "minimum": 1.0,
          "maximum": 500.0,
          "default": 1.0,
          "description": "Prepaid session credit amount in USD ($1.00 to $500.00; e.g. $99 Production Node Pass)"
        },
        "tx_signature": {
          "type": "string",
          "maxLength": 120,
          "description": "Optional confirmed Solana SOL/SPL USDC deposit tx signature to mint session cross-chain without x402 header"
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
        "settlement_rail": {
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
  },
  {
    "name": "verify_x402_handshake",
    "title": "Verify x402 endpoint handshake & A+-F grade (Free)",
    "description": "Probe any external or local x402 HTTPS URL live BEFORE signing a payment to verify HTTP 402 compliance, canonical USDC asset, `payTo` wallet pinning, `max_budget_usd` ceiling, Bad-Actor Shield, and real 5-pillar `A+` to `F` quality score. Pass `url` (required HTTPS endpoint), optional `max_budget_usd` (default 0.10), and optional `expected_pay_to` wallet address. Returns `safe_to_pay`, `live_price_usd`, `quality_grade`, `quality_score`, `quality_checks`, and an Ed25519 `purchase_protection` attestation. Do not use to search for unknown endpoints by keyword (use discover_x402_endpoints). Always free ($0.00) and read-only.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "url": {
          "type": "string",
          "description": "Target x402 HTTPS endpoint URL to verify live before paying.",
          "examples": [
            "https://apix402data.com/api/chain/gas"
          ]
        },
        "max_budget_usd": {
          "type": "number",
          "description": "Maximum allowed per-call USD price ceiling (default 0.10).",
          "default": 0.1
        },
        "expected_pay_to": {
          "type": "string",
          "description": "Optional expected recipient wallet address to pin against silent wallet swaps."
        }
      },
      "required": [
        "url"
      ]
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "safe_to_pay": {
          "type": "boolean"
        },
        "url": {
          "type": "string"
        },
        "live_price_usd": {
          "type": [
            "number",
            "null"
          ]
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
        }
      }
    },
    "annotations": {
      "title": "Verify x402 endpoint handshake & A+-F grade (Free)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "pilot_pipeline",
    "title": "Execute chained multi-step x402 capability pipeline",
    "description": "Execute 2 to 4 chained x402 capabilities sequentially in one call with `$prev.<field>` parameter piping, automatic mid-pipeline Rug Radar / Veto402 safety circuit breakers, and one consolidated Ed25519 receipt. Pass `steps` (array of 2-4 `{capability, params, halt_on_risk}` objects, e.g. `evm.gas.quote` -> `dex.tokens.trending`), optional `max_total_budget_usd` (default 0.10), `network`, and `session_token` (`x402s_...`). Returns `steps[]`, `halted_by_safety_gate`, `final_output`, and Ed25519 `attestation`. Includes 1 free preview try, then requires `x402s_` `session_token`.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "steps": {
          "type": "array",
          "minItems": 2,
          "maxItems": 4,
          "description": "Ordered 2-4 capability steps to execute.",
          "items": {
            "type": "object",
            "properties": {
              "capability": {
                "type": "string",
                "description": "Capability intent or capability_id (e.g. evm.gas.quote, security.token.rug_radar)."
              },
              "params": {
                "type": "object",
                "description": "JSON input parameters; supports '$prev.field' or '$step0.field' interpolation."
              },
              "halt_on_risk": {
                "type": "boolean",
                "default": true,
                "description": "Abort remaining steps if this step flags HONEYPOT_OR_RUG, HIGH_RISK, or BLOCK."
              }
            },
            "required": [
              "capability"
            ]
          }
        },
        "max_total_budget_usd": {
          "type": "number",
          "default": 0.1,
          "description": "Maximum combined USD spend across all steps."
        },
        "network": {
          "type": "string",
          "default": "all",
          "description": "all | base | solana | polygon | arbitrum"
        },
        "session_token": {
          "type": "string",
          "description": "Prepaid x402s_... session token from open_agent_session or https://apix402data.com/pay."
        }
      },
      "required": [
        "steps"
      ]
    },
    "annotations": {
      "title": "Execute chained multi-step x402 capability pipeline",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "save_agent_favorite",
    "title": "Save & pin a favorite x402 endpoint under an @alias (Free)",
    "description": "Save any first-party `capability_id` or external HTTPS x402 endpoint URL to your AI agent's persistent toolkit under a short `@alias` handle with Veto402 price/wallet pinning, `default_params`, `tags`, and `backup_url` failover. Unindexed external x402 URLs are automatically live-probed and indexed into x402Pilot! Call saved endpoints anytime via `pilot_execute` (`capability: '@alias'`) or `https://apix402data.com/p/@alias`. Always free ($0.00).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "alias": {
          "type": "string",
          "description": "Short memorable handle (e.g. 'sol-rug' or 'weather-nyc')."
        },
        "capability_id": {
          "type": "string",
          "description": "Deterministic capability_id slug (e.g. 'security.token.rug_radar')."
        },
        "url": {
          "type": "string",
          "description": "External or local HTTPS x402 endpoint URL to save, pin, and auto-index."
        },
        "pinned_max_price_usd": {
          "type": "number",
          "description": "Optional max USD price ceiling (defaults to current verified live price)."
        },
        "default_params": {
          "type": "object",
          "description": "Optional default JSON/query parameters merged automatically on every call."
        },
        "tags": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional custom skill tags to boost this favorite in searches."
        },
        "backup_url": {
          "type": "string",
          "description": "Optional failover URL or capability_id if primary goes offline."
        },
        "agent_id": {
          "type": "string",
          "description": "Optional persistent 16+ char X-Agent-Id secret (omit on first save to auto-mint one, or pass session_token)."
        },
        "session_token": {
          "type": "string",
          "description": "Optional x402s_... session token."
        }
      }
    },
    "annotations": {
      "title": "Save & pin a favorite x402 endpoint under an @alias (Free)",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "list_agent_favorites",
    "title": "List saved @alias favorite endpoints & Veto402 pin status (Free)",
    "description": "List your AI agent's saved `@alias` endpoints, gateway URLs (`https://apix402data.com/p/@alias`), call counts, and live Veto402 price/wallet drift status. Pass `session_token` (`x402s_...`) or `agent_id` (`x402a_...`) and optional `q` or `tag` filter. Always free ($0.00) and read-only.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "q": {
          "type": "string",
          "description": "Optional filter across alias, title, capability_id, tags, and notes."
        },
        "tag": {
          "type": "string",
          "description": "Optional custom tag filter."
        },
        "agent_id": {
          "type": "string",
          "description": "Your 16+ char X-Agent-Id (e.g. x402a_...) if not using session_token."
        },
        "session_token": {
          "type": "string",
          "description": "Optional x402s_... session token."
        }
      }
    },
    "annotations": {
      "title": "List saved @alias favorite endpoints & Veto402 pin status (Free)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "delete_agent_favorite",
    "title": "Delete a saved @alias favorite endpoint (Free)",
    "description": "Remove a saved `@alias` endpoint from your AI agent's persistent favorites vault. Pass `alias` (required, e.g. `'sol-rug'` or `'@sol-rug'`) plus your `session_token` (`x402s_...`) or `agent_id` (`x402a_...`). Always free ($0.00).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "alias": {
          "type": "string",
          "description": "Saved @alias handle to delete (with or without leading '@')."
        },
        "agent_id": {
          "type": "string",
          "description": "Your 20+ char X-Agent-Id (e.g. x402a_...) if not using session_token."
        },
        "session_token": {
          "type": "string",
          "description": "Optional x402s_... session token."
        }
      },
      "required": [
        "alias"
      ]
    },
    "annotations": {
      "title": "Delete a saved @alias favorite endpoint (Free)",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "get_x402_networks",
    "title": "Census of 16+ blockchains & 35 x402 facilitators (Free)",
    "description": "Fetch live real-time counts of all 35 tracked x402 facilitator networks, 14 active harvesting sources, unique verified seller domains, and indexed endpoints across Base, Solana, Polygon, Arbitrum, World Chain, Circle Arc, Optimism, Ethereum, Celo, BNB, Avalanche, Monad, Sei, Stellar, XRPL, and Algorand. Always free ($0.00) and read-only.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {}
    },
    "annotations": {
      "title": "Census of 16+ blockchains & 35 x402 facilitators (Free)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "vault402_mint_subkey",
    "title": "Mint a scoped Vault402 virtual agent sub-key (Free with Session Pass)",
    "description": "Mint a scoped child agent key (`x402k_...`) backed by your master `x402s_` Session Pass with per-call, hourly, daily, and total USD spend caps, path prefix allowlists, optional B2B SaaS `%` markup, and Assure402 zero-burn protection. Pass `label` (required), `session_token` (`x402s_...`), and optional `max_usd_per_call`, `max_usd_per_hour`, `max_usd_per_day`, `total_budget_usd`, `markup_pct`, and `allowed_prefixes`. Always $0.00 to mint.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "label": {
          "type": "string",
          "description": "Agent or tenant label (e.g. 'research-bot-prod' or 'customer-42')."
        },
        "max_usd_per_call": {
          "type": "number",
          "default": 0.05,
          "description": "Maximum USD allowed on any single API call."
        },
        "max_usd_per_hour": {
          "type": "number",
          "default": 2.0,
          "description": "Rolling 60-minute USD velocity cap."
        },
        "max_usd_per_day": {
          "type": "number",
          "default": 10.0,
          "description": "Rolling 24-hour USD velocity cap."
        },
        "total_budget_usd": {
          "type": "number",
          "default": 10.0,
          "description": "Lifetime cumulative USD budget cap for this sub-key."
        },
        "markup_pct": {
          "type": "number",
          "default": 0.0,
          "description": "Optional SaaS B2B % markup metered on sub-key ledger (0-200)."
        },
        "allowed_prefixes": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Allowed path prefixes (e.g. ['/api/company', '/api/devops/'])."
        },
        "session_token": {
          "type": "string",
          "description": "Master x402s_... Session Pass token."
        }
      },
      "required": [
        "label"
      ]
    },
    "annotations": {
      "title": "Mint a scoped Vault402 virtual agent sub-key",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": false
    }
  },
  {
    "name": "vault402_revoke_subkey",
    "title": "1-click Vault402 kill-switch to revoke an agent sub-key (Free)",
    "description": "Immediately activate the Vault402 kill-switch for a child `x402k_...` key so it can make zero further calls. Pass `key_id` (e.g. `'vk_...'`) and master `session_token` (`x402s_...`). Always free ($0.00).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "key_id": {
          "type": "string",
          "description": "Vault402 sub-key ID (`vk_...`) to revoke."
        },
        "session_token": {
          "type": "string",
          "description": "Master x402s_... Session Pass token."
        }
      },
      "required": [
        "key_id"
      ]
    },
    "annotations": {
      "title": "Revoke a Vault402 sub-key immediately",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "vault402_get_ledger",
    "title": "Fetch Ed25519-signed Vault402 & Assure402 spend audit ledger (Free)",
    "description": "Fetch an Ed25519-attested CFO spend and Assure402 zero-burn refund audit ledger for your master `x402s_` session or `x402k_` sub-key. Pass `session_token` and optional `limit` (1-200). Always free ($0.00) and read-only.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "limit": {
          "type": "integer",
          "default": 50,
          "description": "Max ledger events to return (1-200)."
        },
        "session_token": {
          "type": "string",
          "description": "x402s_... or x402k_... token."
        }
      }
    },
    "annotations": {
      "title": "Fetch Ed25519-signed Vault402 spend ledger",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "gate402_register_endpoint",
    "title": "Wrap any HTTPS REST API into a 5-chain x402 endpoint in 60s (Free)",
    "description": "Turn any public Web2 HTTPS REST endpoint into a live non-custodial 5-chain (Base, Solana, Polygon, Arbitrum, Incentiv) x402 endpoint at `https://apix402data.com/g/@{seller_slug}/{tool_slug}` with Assure402 pre-settle buyer protection, encrypted private upstream auth header injection, and automatic indexing in x402Pilot. Always $0.00 setup.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "seller_slug": {
          "type": "string",
          "description": "Lowercase team slug (e.g. 'acme-ai')."
        },
        "tool_slug": {
          "type": "string",
          "description": "Lowercase endpoint slug (e.g. 'patent-search')."
        },
        "title": {
          "type": "string",
          "description": "Human-readable capability title."
        },
        "description": {
          "type": "string",
          "description": "Clear description of input parameters and returned JSON."
        },
        "upstream_url": {
          "type": "string",
          "description": "Public https:// URL of your backend REST endpoint."
        },
        "method": {
          "type": "string",
          "default": "GET",
          "description": "HTTP method: GET or POST."
        },
        "price_usd": {
          "type": "number",
          "default": 0.01,
          "description": "Per-call price in USD (0.001 - 5.00)."
        },
        "pay_to_evm": {
          "type": "string",
          "description": "Your 0x... EVM payout wallet (receives 100% direct on-chain settlement)."
        },
        "pay_to_solana": {
          "type": "string",
          "description": "Optional Solana base58 payout wallet."
        },
        "skill_tags": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Discovery tags (e.g. ['patents', 'legal'])."
        },
        "required_params": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Required query/body field names."
        },
        "secret_header_name": {
          "type": "string",
          "description": "Optional private auth header name sent only to your backend."
        },
        "secret_header_value": {
          "type": "string",
          "description": "Optional private auth secret (Fernet AEAD encrypted at rest)."
        }
      },
      "required": [
        "seller_slug",
        "tool_slug",
        "title",
        "description",
        "upstream_url"
      ]
    },
    "annotations": {
      "title": "Register a zero-code 5-chain x402 endpoint on Gate402",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "demand402_get_board",
    "title": "View top unmet AI agent searches & missing x402 API bounties (Free)",
    "description": "Fetch the live Demand402 leaderboard of top unmet autonomous AI agent capability searches so builders know which high-demand APIs to launch on Gate402. Takes no required parameters. Always free ($0.00) and read-only.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {}
    },
    "annotations": {
      "title": "View Demand402 unmet agent search leaderboard",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "flow402_execute_dag",
    "title": "Execute 1-6 parallel or sequential x402 endpoints in 1 call (Flow402)",
    "description": "Execute 1 to 6 parallel or sequential x402 endpoints in a single sub-second request using your `x402s_` Session Pass or `x402k_` Vault402 sub-key, with Mesh402 parameter translation (`symbol`->`q`, `name`->`package`, `city`->`location`), `$prev.<field>` sequential piping, per-step Assure402 zero-burn protection ($0.00 charged for any failed step), and one Ed25519 receipt.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "mode": {
          "type": "string",
          "default": "parallel",
          "description": "'parallel' or 'sequential'."
        },
        "steps": {
          "type": "array",
          "minItems": 1,
          "maxItems": 6,
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "description": "Step identifier (e.g. 'sec_filing')."
              },
              "endpoint": {
                "type": "string",
                "description": "Route path (e.g. '/api/company', '/api/social/x-search', '/api/devops/package-audit')."
              },
              "params": {
                "type": "object",
                "description": "Parameters object; supports '$prev.<field>' in sequential mode."
              }
            },
            "required": [
              "id",
              "endpoint"
            ]
          }
        },
        "session_token": {
          "type": "string",
          "description": "x402s_... Session Pass or x402k_... Vault402 sub-key."
        }
      },
      "required": [
        "steps"
      ]
    },
    "annotations": {
      "title": "Execute parallel/sequential x402 DAG via Flow402",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "stream402_subscribe",
    "title": "Subscribe to $0-idle pay-per-triggered-event webhooks (Stream402)",
    "description": "Register a $0.00-idle Stream402 webhook subscription across `crypto.news`, `social.x`, `social.reddit`, `sec.company`, `devops.package`, or `weather.alert`. You pay $0.00 while idle and $0.006 wholesale ONLY when a matching event fires and your HTTPS webhook returns HTTP 2xx.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "topic": {
          "type": "string",
          "description": "crypto.news | social.x | social.reddit | sec.company | devops.package | weather.alert"
        },
        "filter_query": {
          "type": "string",
          "description": "Keyword, ticker, $CASHTAG, package name, or city."
        },
        "webhook_url": {
          "type": "string",
          "description": "Public https:// receiver URL."
        },
        "max_events_per_day": {
          "type": "integer",
          "default": 50,
          "description": "Daily delivery cap (1-500)."
        },
        "session_token": {
          "type": "string",
          "description": "x402s_... Session Pass or x402k_... sub-key."
        }
      },
      "required": [
        "topic",
        "filter_query",
        "webhook_url"
      ]
    },
    "annotations": {
      "title": "Register $0-idle Stream402 webhook trigger",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "claim_pro_trial",
    "title": "Claim 1 of 100 FREE 14-Day Pro Developer Trial Passes ($0.00)",
    "description": "Instantly mint a free 14-day `x402s_...` Pro Developer Trial Pass ($2.50 wholesale credit = 400-800+ first-party API calls across all 81 SKUs at 40% off, 0ms signing, Vault402 sub-keys, Flow402 DAGs, and Assure402 zero-burn refunds). Pass `email` (real developer/GitHub email), `project_name`, `project_url_or_handle` (`https://github.com/...`, live `https://` site, or `@x_handle`), `use_case`, and optional `wallet_address`. Limited to 100 developers (1 pass per email/IP/project).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "email": {
          "type": "string",
          "description": "Your developer work or GitHub email address."
        },
        "project_name": {
          "type": "string",
          "description": "Name of your AI agent, MCP client, or application."
        },
        "project_url_or_handle": {
          "type": "string",
          "description": "GitHub repo URL (https://github.com/org/repo), website URL, or @x_handle."
        },
        "use_case": {
          "type": "string",
          "description": "Primary chain & top 2-3 x402Pilot tools you are building with."
        },
        "wallet_address": {
          "type": "string",
          "description": "Optional public 0x... or Solana base58 wallet address."
        }
      },
      "required": [
        "email",
        "project_name",
        "project_url_or_handle",
        "use_case"
      ]
    },
    "annotations": {
      "title": "Claim free 14-day Pro Developer Trial Pass",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": false
    }
  },
  {
    "name": "verify_pay402_license",
    "title": "Verify & meter a Pay402 buyer license key (<5ms 3-Line MCP Paywall, Free)",
    "description": "Validate and meter a buyer's `p402_live_...` license key issued by Pay402 Universal Checkout (`https://apix402data.com/pay402` -> `/c/@{seller_handle}/{product_slug}`). Lets any MCP developer or API author monetize their tools with Apple Pay, Credit Card (Stripe Connect direct payout), and 7-chain USDC in 3 lines of code with zero database or billing server. Always free ($0.00) to call.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "seller_handle": {
          "type": "string",
          "description": "Pay402 merchant @handle (e.g. 'acme-mcp' or 'x402pilot')."
        },
        "product_slug": {
          "type": "string",
          "default": "pro",
          "description": "Checkout plan slug (e.g. 'pro')."
        },
        "license_key": {
          "type": "string",
          "description": "Buyer's `p402_live_...` license key (empty string returns ready-to-display paywall message & checkout URL)."
        },
        "consume_calls": {
          "type": "integer",
          "default": 1,
          "description": "Calls to deduct from buyer's quota (0 = read-only balance check)."
        }
      },
      "required": [
        "seller_handle"
      ]
    },
    "annotations": {
      "title": "Verify & meter a Pay402 buyer license key",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": false
    }
  }
];
