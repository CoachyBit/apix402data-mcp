export const TOOLS = [
  {
    "name": "intel_demand",
    "title": "Clean Buyer Demand Heatmap and Unmet Demand Board ($0.10)",
    "description": "Fetch clean non-synthetic x402 buyer demand heatmaps (no test calls), category revenue share, top settled endpoints (preserving historical retired telemetry), and unmet builder demand queries. Paid via HTTP 402 from call #1 ($0.10 USDC or prepaid `x402s_` Session Pass; excluded from free tier).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... Session Pass token (or pass Authorization: Bearer x402s_...)."
        }
      }
    },
    "annotations": {
      "title": "Clean buyer demand heatmap ($0.10)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "intel_benchmarks",
    "title": "Clean Latency, Uptime and Atomic Price Benchmarks ($0.10)",
    "description": "Fetch clean non-synthetic x402 endpoint latency, uptime, and integer atomic price percentiles across active supply and SHA-256 verified ZSTD Parquet partitions (no test calls). Paid via HTTP 402 from call #1 ($0.10 USDC or prepaid `x402s_` Session Pass; excluded from free tier).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... Session Pass token (or pass Authorization: Bearer x402s_...)."
        }
      }
    },
    "annotations": {
      "title": "Latency and price benchmarks ($0.10)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "intel_sellers",
    "title": "Clean Seller Reliability and Active Supply Rankings ($0.05)",
    "description": "Fetch clean non-synthetic x402 seller reliability rollups, active supply counts (strictly excluding retired routes from active supply), and circuit-breaker quarantine frequencies (no test calls). Paid via HTTP 402 from call #1 ($0.05 USDC or prepaid `x402s_` Session Pass; excluded from free tier).",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "session_token": {
          "type": "string",
          "description": "Optional prepaid x402s_... Session Pass token (or pass Authorization: Bearer x402s_...)."
        }
      }
    },
    "annotations": {
      "title": "Seller reliability rankings ($0.05)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "get_catalog",
    "title": "List Active Non-Retired Discovery Catalog Endpoints (Free)",
    "description": "List active, non-quarantined, non-retired endpoints in the apix402data.com catalog (`retired_excluded: true`) with QA grades, integer atomic pricing, accepted networks, and subscribe/unsubscribe lifecycle metadata. Always $0.00 free and read-only.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "category": {
          "type": "string",
          "description": "Optional category slug filter (e.g. 'data', 'subscriptions', 'general')."
        },
        "max_price_usd": {
          "type": "number",
          "description": "Optional maximum per-call USD price ceiling (0.0 - 100.0)."
        },
        "limit": {
          "type": "integer",
          "default": 100,
          "description": "Maximum catalog items to return (1-500)."
        },
        "view": {
          "type": "string",
          "enum": [
            "catalog",
            "reliability"
          ],
          "default": "catalog",
          "description": "'reliability' returns totals with sample sizes instead of endpoints: response times, calls not charged, seller uptime, wallet changes."
        }
      }
    },
    "annotations": {
      "title": "List active discovery catalog (Free)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "route_x402",
    "title": "Consolidated Capability Gateway Router (100 Free Calls per Month)",
    "description": "The 3 checks behind the smart router (`POST /v1/route`), by explicit `capability`: `preflight_402` (is this seller alive, is its quote sane, USDC, network and wallet), `payment_guard` (verdict before you sign: spend cap, token flags, wallet change) and `state_attestation` (signed proof of an on-chain state). To find, check and pay a seller in one step with failover use `POST /api/x402pilot` mode `route`. 100 free calls per month on Bearer `x402f_` or `x402s_` keys, then $0.02 (a large or batched request up to $0.40). Any other tool that used to be here is switched off and costs $0.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "capability": {
          "type": "string",
          "enum": [
            "preflight_402",
            "payment_guard",
            "state_attestation"
          ],
          "description": "Explicit consolidated capability slug to execute."
        },
        "category": {
          "type": "string",
          "description": "Optional capability category when selecting the top QA-scored endpoint dynamically."
        },
        "max_price_usd": {
          "type": "number",
          "description": "The most this call may cost, in USD. When you send it, a dearer call is refused and costs $0. Left out, 0.05 only picks a tool where no capability is named."
        },
        "min_qa_score": {
          "type": "integer",
          "default": 60,
          "description": "Minimum QA score required (0-100)."
        },
        "params": {
          "type": "object",
          "description": "JSON/query parameters forwarded to the target capability."
        },
        "session_token": {
          "type": "string",
          "description": "Optional x402f_... or x402s_... Bearer token."
        }
      }
    },
    "annotations": {
      "title": "Consolidated capability gateway router",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "subscribe",
    "title": "Subscribe to Webhook Events and Health Alerts (Idempotent, Free)",
    "description": "Create or reactivate an idempotent webhook subscription (`status = 'active'`) for endpoint health alerts, grade drops, or topic events. Delivery is not active yet: we store the subscription and send no events at this time. Calling `subscribe` twice with the same webhook_url and topic safely returns your existing active subscription without duplicating rows.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "webhook_url": {
          "type": "string",
          "description": "HTTPS webhook URL for HMAC-SHA256 signed event notifications."
        },
        "topic": {
          "type": "string",
          "default": "endpoint_health",
          "description": "Subscription topic (e.g. 'endpoint_health', 'grade_drop')."
        },
        "channel": {
          "type": "string",
          "default": "v1",
          "enum": [
            "v1",
            "stream402",
            "seller_alert"
          ],
          "description": "Subscription channel."
        },
        "filter_query": {
          "type": "string",
          "default": "",
          "description": "Optional keyword, ticker, or min_grade filter."
        },
        "target_endpoint_url": {
          "type": "string",
          "default": "",
          "description": "Optional target endpoint URL for seller_alert subscriptions."
        },
        "max_events_per_day": {
          "type": "integer",
          "default": 100,
          "description": "Daily event delivery ceiling (1-5000)."
        }
      },
      "required": [
        "webhook_url"
      ]
    },
    "annotations": {
      "title": "Subscribe to webhook events (Free)",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "unsubscribe",
    "title": "Unsubscribe from Webhooks (Always Free $0.00, No-Delete)",
    "description": "Immediately opt out of a webhook subscription (`status = 'unsubscribed'`). Permanently $0.00 free (never gated behind HTTP 402 or circuit-breaker blocks), idempotent (returns 200 OK if already unsubscribed), and preserves historical audit records without deleting rows.",
    "inputSchema": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "subscription_id": {
          "type": "string",
          "description": "Subscription ID (`sub_...` or `str_...`) to unsubscribe."
        },
        "webhook_url": {
          "type": "string",
          "description": "Alternative: unsubscribe all your active subscriptions with this HTTPS webhook URL; send webhook_secret with it."
        },
        "webhook_secret": {
          "type": "string",
          "description": "With webhook_url: the webhook_hmac_secret (`whsec_...`) you got when you subscribed."
        },
        "topic": {
          "type": "string",
          "description": "Optional topic filter when unsubscribing by webhook_url."
        }
      }
    },
    "annotations": {
      "title": "Unsubscribe from webhook events (Free)",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  }
];
