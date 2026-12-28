#!/usr/bin/env node
import { readFileSync } from "node:fs";
import readline from "node:readline";
import { TOOLS } from "./tools_catalog.mjs";

const MCP_URL = "https://apix402data.com/mcp";
const PKG_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const ALLOWED_TOOLS = new Set(TOOLS.map((t) => t.name));

const tokenFlagIdx = process.argv.indexOf("--token");
const CLI_SESSION_TOKEN =
  (tokenFlagIdx !== -1 && process.argv[tokenFlagIdx + 1]
    ? String(process.argv[tokenFlagIdx + 1]).trim()
    : "") || String(process.env.X402_SESSION_TOKEN || "").trim();
const CLI_AGENT_ID = String(process.env.X402_AGENT_ID || "").trim();

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

/** The JSON object that the gateway sends as base64 in a header, or null. */
function fromHeader(res, name) {
  try {
    const got = JSON.parse(Buffer.from(res.headers.get(name) || "", "base64").toString("utf8"));
    return got && typeof got === "object" && !Array.isArray(got) ? got : null;
  } catch {
    return null;
  }
}

async function callRemoteMcpTool(name, rawArgs, meta) {
  if (!ALLOWED_TOOLS.has(name)) {
    return {
      isError: true,
      content: [{ type: "text", text: `Unknown tool: ${name}. Available tools: ${Array.from(ALLOWED_TOOLS).join(", ")}` }],
    };
  }
  const args = rawArgs && typeof rawArgs === "object" ? { ...rawArgs } : {};
  const sessionToken = String(args.session_token || CLI_SESSION_TOKEN || "").trim();

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (CLI_AGENT_ID) {
    headers["X-Agent-Id"] = CLI_AGENT_ID;
  }
  if (sessionToken) {
    headers["Authorization"] = sessionToken.toLowerCase().startsWith("bearer ")
      ? sessionToken
      : `Bearer ${sessionToken}`;
  }

  const res = await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      // _meta carries the payment ("x402/payment") and the claim on a paid order ("x402/order-claim")
      params: { name, arguments: args, ...(meta && typeof meta === "object" && !Array.isArray(meta) ? { _meta: meta } : {}) },
    }),
  });
  const data = await res.json().catch(() => null);
  if (data && data.result) {
    // An MCP client never sees HTTP headers, so the settlement ("x402/payment-response", as x402 for MCP names it)
    // and the outer receipt go into _meta. What the gateway has put there itself stays as it is.
    const settled = fromHeader(res, "payment-response");
    const httpProof = res.headers.get("x-x402-proof");
    if ((settled || httpProof) && typeof data.result === "object") {
      data.result._meta = {
        ...(settled ? { "x402/payment-response": settled } : {}),
        ...(httpProof ? { "x402/http_proof": httpProof } : {}),
        ...data.result._meta,
      };
    }
    return data.result;
  }
  if (data && data.error) {
    return {
      isError: true,
      content: [{ type: "text", text: JSON.stringify(data.error) }],
    };
  }
  return {
    isError: res.status >= 400,
    content: [{ type: "text", text: `HTTP ${res.status}` }],
  };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }
  const { id, method, params } = req;
  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }
  if (id === undefined || id === null) return;

  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          capabilities: { tools: {} },
          serverInfo: { name: "apix402data-mcp", version: PKG_VERSION },
        },
      });
    } else if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const result = await callRemoteMcpTool(params?.name, params?.arguments, params?._meta);
      send({ jsonrpc: "2.0", id, result });
    } else {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    send({
      jsonrpc: "2.0",
      id,
      error: { code: -32603, message: err?.message || "Internal error" },
    });
  }
});
