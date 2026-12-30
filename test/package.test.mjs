import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { requirePay402 } from "../bin/pay402.mjs";
import { TOOLS } from "../bin/tools_catalog.mjs";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const { version } = JSON.parse(read("package.json"));
const answer = (status, body) => {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
  };
  return calls;
};
const ask = (more) => requirePay402({ seller: "@Acme", plan: "pro", key: "p402_live_a.b", ...more });

test("a key counts only when the gateway confirms it", async () => {
  const calls = answer(200, { valid: true, remaining_calls: 9, expires_at: "2027-01-01T00:00:00+00:00" });
  assert.deepEqual(await ask(), { valid: true, key: "p402_live_a.b", remainingCalls: 9, expiresAt: "2027-01-01T00:00:00+00:00" });
  assert.deepEqual(calls, [{ url: "https://apix402data.com/api/pay402/verify-key", body: { seller_handle: "acme", product_slug: "pro", license_key: "p402_live_a.b", consume_calls: 1 } }]);
});

test("everything else is refused", async () => {
  answer(200, { valid: false, reason: "invalid_signature", mcp_paywall_message: "Pay here" });
  const no = await ask({ key: "anything" });
  assert.equal(no.valid, false);
  assert.equal(no.reason, "invalid_signature");
  assert.equal(no.mcpError.content[0].text, "Pay here");
  for (const [status, body] of [[500, { valid: true }], [429, { error: "slow down" }], [200, "<html>"], [200, { valid: "true" }], [200, "null"]]) {
    answer(status, body);
    assert.equal((await ask()).reason, "verification_unavailable", `${status} ${JSON.stringify(body)}`);
  }
  globalThis.fetch = async () => { throw new TypeError("offline"); };
  assert.equal((await ask()).valid, false);
});

test("without a key or a seller nothing is sent", async () => {
  const calls = answer(200, { valid: true });
  assert.equal((await ask({ key: " " })).valid, false);
  assert.equal((await ask({ seller: undefined })).valid, false);
  assert.equal((await requirePay402()).valid, false);
  assert.equal(calls.length, 0);
});

test("one version and one tool list everywhere", () => {
  for (const f of ["server.json", "gemini-extension.json", ".claude-plugin/plugin.json", "mcp_manifest.json"]) assert.equal(JSON.parse(read(f)).version, version, f);
  for (const f of ["README.md", "SKILL.md", "GEMINI.md", "llms-install.md", "package.json", ".claude-plugin/plugin.json", "specs/x402-proof-of-data-and-assurance.md"]) {
    assert.deepEqual([...new Set(read(f).match(/v6\.\d+\.\d+/g))].filter((v) => v !== "v6.1.5" || f !== "README.md"), [`v${version}`], f);
  }
  assert.deepEqual(JSON.parse(read("tools_catalog.json")), TOOLS);
  const init = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
  const out = spawnSync(process.execPath, [new URL("../bin/cli.mjs", import.meta.url).pathname], { input: `${init}\n`, encoding: "utf8" });
  assert.equal(JSON.parse(out.stdout).result.serverInfo.version, version);
});

test("the documents say what the tool list and the manifest say", () => {
  const manifest = JSON.parse(read("mcp_manifest.json"));
  assert.deepEqual(manifest.tools.map((t) => [t.name, t.description, t.input_schema]), TOOLS.map((t) => [t.name, t.description, t.inputSchema]));
  const capabilities = TOOLS.find((t) => t.name === "route_x402").inputSchema.properties.capability.enum.length;
  const { paid, mcp_tools } = manifest.counts;
  const largest = manifest.tools.find((t) => t.name === "route_x402").description.match(/up to (\$\d+\.\d\d)/)[1];
  const indexed = new Set();
  for (const f of ["README.md", "SKILL.md", "GEMINI.md", "INTEGRATIONS.md", "llms-install.md", "gemini-extension.json", "server.json", "package.json", ".claude-plugin/plugin.json",
    "specs/x402-proof-of-data-and-assurance.md", "mcp_manifest.json", "tools_catalog.json"]) {
    const text = read(f).replace(/[`*]/g, "");
    const says = (re) => [...text.matchAll(re)].map((m) => Number(m[1]));
    assert.deepEqual(says(/\b(\d+)[ -](?:active |routed )?capabilit/gi).filter((n) => n !== capabilities), [], `${f}: capabilities`);
    assert.deepEqual(says(/\b(\d+) (?:public )?(?:paid )?HTTP 402 resources/gi).filter((n) => n !== paid), [], `${f}: paid resources`);
    assert.deepEqual(says(/\b(\d+) (?:Streamable HTTP )?MCP tools/gi).filter((n) => n !== mcp_tools), [], `${f}: tools`);
    for (const [, n, k] of text.matchAll(/\b(\d{3})(,000|K)\+(?! dead)/g)) indexed.add(n);
    for (const line of text.split("\n")) {
      if (/\$0\.01[-–]\$0\.02/.test(line)) assert.ok(line.includes(largest), `${f}: the largest price is missing: ${line.slice(0, 120)}`);
      for (const [path, alias] of [["/api/x402pilot", "/api/pilot402"], ["/api/census", "/api/census402"]]) {
        const old = line.search(new RegExp(`${alias}\\b`));
        if (old >= 0) assert.ok(line.slice(0, old).search(new RegExp(`${path}(?!\\w)`)) >= 0, `${f}: ${alias} comes before ${path}`);
      }
      assert.doesNotMatch(line, /policy of (?:the|your) pass[^.]*names? it/, f);
    }
  }
  assert.equal(indexed.size, 1, `one number of endpoints: ${[...indexed]}`);
});

test("nothing here calls or offers what the gateway does not serve any more", () => {
  const gone = `/api/gate402 /api/verify402 gate402 verify402 gateway402 exploit pretrade
    agent_preflight approval_purge assure_stats chat_completions clean_url company_filings crypto_news discover_endpoints domain_health evm_gas evm_tx_decode evm_wallet_holdings
    execute_clearinghouse execution_firewall flow_dag gas_sponsor_check gate_catalog gate_register mesh_contracts news_feed nonce_unstick package_audit polymarket_markets reputation_mesh
    route_select rpc_consensus rpc_proxy rug_radar solana_jupiter_quote solana_priority_fee solana_token_risk solana_tx_decode solana_wallet_holdings state_gate token_prices     token_snapshot vault_keys vault_ledger vault_revoke wallet_attest web_search whale_flows zk_receipt_verify`.split(/\s+/);
  assert.equal(gone.length, 7 + 43); // token_risk is not in it: it is still an action of Pilot mode verify
  const shipped = Object.values(JSON.parse(spawnSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: new URL("..", import.meta.url), encoding: "utf8" }).stdout))[0].files.map((f) => f.path);
  for (const f of new Set([...shipped, "GEMINI.md", "llms-install.md", "gemini-extension.json", ".claude-plugin/plugin.json", "action.yml"])) {
    if (!/\.(md|mjs|json|yml|yaml)$/.test(f)) continue;
    const text = read(f);
    assert.deepEqual(gone.filter((name) => new RegExp(`(?<![\\w/])${name}(?!\\w)`).test(text)), [], f);
  }
  assert.deepEqual(TOOLS.find((t) => t.name === "route_x402").inputSchema.properties.capability.enum, ["preflight_402", "payment_guard", "state_attestation"]);
});

test("the documents ship, their schemas parse, and nothing internal is in them", () => {
  const packed = Object.values(JSON.parse(spawnSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: new URL("..", import.meta.url), encoding: "utf8" }).stdout))[0].files.map((f) => f.path);
  for (const f of ["bin/proxy.mjs", "bin/verify.mjs", "INTEGRATIONS.md", "specs/schemas/refund.schema.json"]) assert.ok(packed.includes(f), f);
  // A pass is x402f_, x402s_ or x402k_, sometimes with a short word before the random part (x402s_ses_...). The random part has a digit, a name such as x402s_session does not.
  const inside = /\/Users\/|x402_data|\.db\b|100\.(66|103)\.|qwen|x402(librarian|recon|arbiter)|route_manifest|\bx402[sfk]_(?:[a-z]{2,8}_)?(?=[A-Za-z]*\d)[A-Za-z0-9]{12,}/;
  const made = "0a1b2c3d4e5f60718293a4b5"; // made up here
  for (const pass of [`x402f_${made}`, `x402k_${made}`, `x402s_ses_${made}.${made}01234567`]) assert.match(`{"pass": "${pass}"}`, inside, pass.slice(0, 10));
  assert.doesNotMatch("Bearer x402s_ses_... or x402f_ and x402s_ keys", inside);
  for (const f of packed) {
    assert.doesNotMatch(f, /\.(py|db|sqlite|env|pem|plist|jsonl)$|HANDOFF|TODO|AGENTS|vip_/i);
    if (f.endsWith(".json")) JSON.parse(read(f));
    if (/\.(md|mjs|json|yml|yaml)$/.test(f)) assert.doesNotMatch(read(f), inside, f);
  }
});

test("the commands also start through the link that npm makes", () => {
  const dir = mkdtempSync(join(tmpdir(), "bin dir-"));
  for (const [name, args, want] of [["router", ["x", "{broken"], /JSON/], ["verify", [], /apix402data-verify/]]) {
    symlinkSync(fileURLToPath(new URL(`../bin/${name}.mjs`, import.meta.url)), join(dir, name));
    const r = spawnSync(process.execPath, [join(dir, name), ...args], { encoding: "utf8" });
    assert.notEqual(r.status, 0, name);
    assert.match(r.stderr, want, name);
  }
});

test("the schema of the refusal log knows every kind of record", () => {
  const s = JSON.parse(read("specs/schemas/x402-restraint.schema.json")).properties;
  assert.deepEqual([...s.kind.enum].sort(), ["paused", "refunded", "refusal", "settled"]);
  assert.ok(s.refunded_usd);
  assert.ok(JSON.parse(read("specs/schemas/x402-seller-record.schema.json")).properties.standing);
});

test("the examples of the spec are made up", () => {
  const spec = read("specs/x402-proof-of-data-and-assurance.md");
  assert.match(spec, /^- \*\*Authors:\*\* apix402data \(`https:\/\/apix402data\.com`\)$/m);
  for (const [hex] of spec.matchAll(/(?<![0-9a-zA-Z])(?:0x)?[0-9a-fA-F]{40,}/g)) assert.match(hex, /^(0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913|(0x)?([0-9a-f])\3+)$/);
  assert.doesNotMatch(spec, /\d{10}-\d{2}-(?!000000)\d{6}/);
});

test("the publish guard is whole or gone: private and a prepublishOnly that stops", () => {
  const pkg = JSON.parse(read("package.json")), stop = pkg.scripts.prepublishOnly;
  assert.equal(pkg.private === true, stop !== undefined, "the owner takes out both lines for one release, or none");
  if (stop === undefined) return;
  const run = spawnSync(stop, { shell: true, encoding: "utf8" });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /STOP: not approved for publishing/);
});
