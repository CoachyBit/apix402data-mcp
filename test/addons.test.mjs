// One test for each problem that the audit of 2026-12-27 found in the add-ons. Nothing here goes over the network.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const read = (f) => readFileSync(join(ROOT, f), "utf8");

/** Runs a command of this package with a stand-in for fetch. What was asked comes back as `sent`. */
function run(file, { status = 200, body = {}, throws = false, headers = {}, env = {}, args = [], input } = {}) {
  const fake = `globalThis.fetch = async (url, init) => {
    process.stderr.write("SENT " + JSON.stringify({ url: String(url), headers: init.headers, body: JSON.parse(init.body) }) + "\\n");
    if (${throws}) throw new TypeError("offline");
    return new Response(${JSON.stringify(typeof body === "string" ? body : JSON.stringify(body))}, { status: ${status}, headers: ${JSON.stringify(headers)} });
  };`;
  const r = spawnSync(process.execPath, ["--import", `data:text/javascript,${encodeURIComponent(fake)}`, join(ROOT, file), ...args], {
    encoding: "utf8",
    input,
    env: { PATH: process.env.PATH, HOME: process.env.HOME, ...env },
  });
  const sent = r.stderr.split("\n").filter((l) => l.startsWith("SENT ")).map((l) => JSON.parse(l.slice(5)));
  return { code: r.status, out: r.stdout, err: r.stderr, sent };
}

const KEY = { INPUT_URL: "https://seller.example/data", INPUT_TOKEN: "x402f_example" };
const SAFE = { safe_to_pay: true, risk_level: "LOW", warnings: [], checks: { returns_402: true } };
const audit = (more = {}) => run("bin/ci_audit.mjs", { body: SAFE, env: KEY, ...more });

test("hosts-1: the Action passes only a seller that was checked and is safe", () => {
  const good = audit();
  assert.equal(good.code, 0, good.err);
  assert.deepEqual(good.sent, [
    {
      url: "https://apix402data.com/v1/route",
      headers: { "Content-Type": "application/json", Authorization: "Bearer x402f_example" },
      body: { capability: "preflight_402", params: { url: "https://seller.example/data", method: "POST" } },
    },
  ]);
  const unsafe = { safe_to_pay: false, risk_level: "CRITICAL", risk_score: 100, warnings: ["BAD_ACTOR_BLOCKLIST"] };
  const bad = {
    "an unsafe seller": { body: unsafe },
    "payment required": { status: 402, body: { error: "Payment required" } },
    "payment required, with a yes in it": { status: 402, body: SAFE },
    "the word true": { body: { ...SAFE, safe_to_pay: "true" } },
    "the number 1": { body: { ...SAFE, safe_to_pay: 1 } },
    "no verdict": { body: {} },
    "null": { body: "null" },
    "a list": { body: [SAFE] },
    "not JSON": { body: "<html>ok</html>" },
    "nothing": { body: "" },
    "another 2xx": { status: 202, body: SAFE },
    "bad request": { status: 400, body: SAFE },
    "too many calls": { status: 429, body: SAFE },
    "a server error": { status: 503, body: SAFE },
    "no connection": { throws: true },
  };
  for (const [name, how] of Object.entries(bad)) {
    const r = audit(how);
    assert.equal(r.code, 1, name);
    assert.match(r.err, /FAILED: /, name);
    assert.doesNotMatch(r.out, /PASSED/, name);
  }
});

test("hosts-1: without a key or an address the Action fails and asks nobody", () => {
  for (const env of [{ ...KEY, INPUT_TOKEN: "" }, { ...KEY, INPUT_TOKEN: "  " }, { INPUT_URL: KEY.INPUT_URL }]) {
    const r = audit({ env });
    assert.deepEqual([r.code, r.sent], [1, []]);
    assert.match(r.err, /no API key, so nothing was checked.*apix402data\.com\/trial/);
  }
  for (const env of [{ INPUT_TOKEN: "x402f_example" }, { ...KEY, INPUT_URL: "" }, { ...KEY, INPUT_METHOD: "PUT" }, { ...KEY, INPUT_MAX_PRICE_USD: "cheap" }, { ...KEY, INPUT_MAX_PRICE_USD: "-1" }]) {
    const r = audit({ env });
    assert.deepEqual([r.code, r.sent], [1, []], JSON.stringify(env));
  }
});

test("hosts-1: the settings of the Action arrive", () => {
  const r = audit({ env: { ...KEY, INPUT_METHOD: "get", INPUT_MAX_PRICE_USD: "0.25" } });
  assert.deepEqual(r.sent[0].body.params, { url: KEY.INPUT_URL, method: "GET", max_acceptable_usd: 0.25 });
  const older = audit({ env: { INPUT_URL: KEY.INPUT_URL, INPUT_TOKEN: "", X402_SESSION_TOKEN: "Bearer x402s_example" } });
  assert.equal(older.sent[0].headers.Authorization, "Bearer x402s_example");
  const yml = read("action.yml");
  const given = [...yml.matchAll(/^ {8}(INPUT_\w+): \$\{\{ inputs\.(\w+) \}\}$/gm)].map((m) => [m[1], m[2]]);
  assert.deepEqual(given, [["INPUT_URL", "url"], ["INPUT_TOKEN", "token"], ["INPUT_METHOD", "method"], ["INPUT_MAX_PRICE_USD", "max_price_usd"]]);
  for (const [name, input] of given) {
    assert.match(yml, new RegExp(`^ {2}${input}:$`, "m"));
    assert.ok(read("bin/ci_audit.mjs").includes(`"${name}"`), name);
  }
  assert.doesNotMatch(yml, /MCP endpoint/); // a normal MCP server answers no 402 and can never pass
  assert.match(read("README.md"), /uses: CoachyBit\/apix402data-mcp@[^\n]*\n {2}with:\n {4}url: [^\n]*\n {4}token: \$\{\{ secrets\./);
});

test("hosts-1: the tag that the readme names has this Action", (t) => {
  const tag = `v${JSON.parse(read("package.json")).version}`;
  for (const f of ["README.md", "INTEGRATIONS.md"]) for (const [, named] of read(f).matchAll(/CoachyBit\/apix402data-mcp@(\S+)/g)) assert.equal(named, tag, f);
  const git = (...args) => spawnSync("git", args, { cwd: ROOT, encoding: "utf8" });
  if (git("rev-parse", "--quiet", "--verify", `refs/tags/${tag}`).status !== 0) return t.skip(`${tag} is not tagged here yet`);
  for (const f of ["action.yml", "bin/ci_audit.mjs"]) assert.equal(git("show", `${tag}:./${f}`).stdout, read(f), `${f} is another one in ${tag}: the Action changed, so it needs a new version`);
});

test("hosts-1: the text of a seller cannot act as a workflow command", () => {
  const r = audit({ body: { safe_to_pay: false, warnings: ["x\n::set-output name=a::b", "##[set-env name=A]b"] } });
  assert.equal(r.out.trim().split("\n").length, 1);
  assert.doesNotMatch(r.out, /^\s*::|##\[/m);
  assert.deepEqual(JSON.parse(r.out).warnings, ["x\n::set-output name=a::b", "##[set-env name=A]b"]);
});

test("hosts-2: Claude Code finds a marketplace in this repository, with this plugin in it", () => {
  const market = JSON.parse(read(".claude-plugin/marketplace.json"));
  const plugin = JSON.parse(read(".claude-plugin/plugin.json"));
  assert.ok(market.name && market.owner.name);
  assert.deepEqual(market.plugins.map((p) => [p.name, p.source]), [[plugin.name, "./"]]);
  for (const f of ["README.md", "INTEGRATIONS.md"]) assert.ok(read(f).includes(`/plugin install ${plugin.name} --marketplace CoachyBit/apix402data-mcp`), f);
});

test("hosts-3: each skill entry of the plugin is a folder with a SKILL.md", () => {
  const { skills, mcpServers } = JSON.parse(read(".claude-plugin/plugin.json"));
  assert.ok(skills.length);
  for (const s of skills) {
    assert.ok(statSync(join(ROOT, s)).isDirectory(), s);
    assert.match(readFileSync(join(ROOT, s, "SKILL.md"), "utf8"), /^---\nname: apix402data\ndescription: \S/);
  }
  assert.equal(JSON.parse(read(mcpServers)).mcpServers.apix402data.url, "https://apix402data.com/mcp");
});

test("hosts-4: Cline gets settings that Cline reads", () => {
  // Cline knows stdio, sse and streamableHttp. Any other type makes it refuse the whole file.
  for (const f of ["README.md", "INTEGRATIONS.md", "llms-install.md"]) {
    const parts = read(f).split("```json\n");
    let forCline = 0;
    for (let i = 1; i < parts.length; i++) {
      const code = parts[i].split("```")[0];
      if (!code.includes("mcpServers")) continue;
      const server = JSON.parse(code).mcpServers.apix402data;
      const intro = parts[i - 1].trimEnd().split("\n").at(-1);
      const named = /\bCline\b/.test(intro) && !/not Cline/.test(intro);
      if (named) {
        forCline++;
        assert.equal(server.type, "streamableHttp", `${f}: ${intro}`);
        assert.equal(server.url, "https://apix402data.com/mcp");
      }
    }
    assert.equal(forCline, 1, f);
  }
  assert.match(read("llms-install.md").split("Option A")[1], /streamableHttp/);
});

test("hosts-5: a payment inside the MCP message reaches the gateway", () => {
  const payment = { x402Version: 2, accepted: { scheme: "exact", network: "eip155:8453" }, payload: { signature: "0xmade-up" } };
  const call = (params) => {
    const input = `${JSON.stringify({ jsonrpc: "2.0", id: 7, method: "tools/call", params })}\n`;
    const r = run("bin/cli.mjs", { input, headers: { "x-x402-proof": "a.b.c" }, body: { jsonrpc: "2.0", id: 1, result: { content: [], _meta: { "x402/tool_proof": "d.e.f" } } } });
    return { sent: r.sent[0].body.params, answer: JSON.parse(r.out) };
  };
  for (const _meta of [{ "x402/payment": payment }, { "x402/payment": "eyJ4In0=" }, { "x402/order-claim": "ord_1", progressToken: 5 }]) {
    const { sent, answer } = call({ name: "intel_sellers", arguments: { limit: 3 }, _meta });
    assert.deepEqual(sent, { name: "intel_sellers", arguments: { limit: 3 }, _meta });
    assert.deepEqual(answer.result._meta, { "x402/tool_proof": "d.e.f", "x402/http_proof": "a.b.c" });
  }
  for (const more of [{}, { _meta: null }, { _meta: "x" }, { _meta: [1] }]) {
    assert.deepEqual(call({ name: "intel_sellers", arguments: {}, ...more }).sent, { name: "intel_sellers", arguments: {} });
  }
});

test("hosts-5: the settlement of the gateway comes back in the MCP answer", () => {
  const paid = { success: true, payer: "0xmade-up", transaction: "0xmade-up-tx", network: "eip155:8453" };
  const b64 = (v) => Buffer.from(JSON.stringify(v)).toString("base64");
  const input = `${JSON.stringify({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "intel_sellers", arguments: {} } })}\n`;
  const call = (headers, _meta) => {
    return JSON.parse(run("bin/cli.mjs", { input, headers, body: { jsonrpc: "2.0", id: 1, result: { content: [], ...(_meta ? { _meta } : {}) } } }).out).result._meta;
  };
  const both = { "payment-response": b64(paid), "x-x402-proof": "a.b.c" };
  assert.deepEqual(call(both, { "x402/tool_proof": "d.e.f" }), { "x402/payment-response": paid, "x402/http_proof": "a.b.c", "x402/tool_proof": "d.e.f" });
  assert.deepEqual(call({ "payment-response": b64(paid) }), { "x402/payment-response": paid }); // paid, but without a receipt of ours
  // what the gateway says in _meta itself is not overwritten
  const own = { "x402/payment-response": { success: true, transaction: "0xother" }, "x402/http_proof": "g.h.i" };
  assert.deepEqual(call(both, own), own);
  for (const bad of ["", "%%%", b64("text"), b64([paid]), b64(null)]) assert.equal(call({ "payment-response": bad }), undefined, bad);
  // a result that is no object has no place for it, and still arrives after the payment
  const text = run("bin/cli.mjs", { input, headers: both, body: { jsonrpc: "2.0", id: 1, result: "text" } });
  assert.equal(JSON.parse(text.out).result, "text");
});

test("hosts-7: the install guide says what is free without a key, and where a key comes from", () => {
  const guide = read("llms-install.md");
  assert.doesNotMatch(guide, /zero API keys/i);
  assert.match(guide, /Without a key the tools `get_catalog`, `subscribe` and `unsubscribe` are free/);
  for (const f of ["llms-install.md", "README.md", "INTEGRATIONS.md"]) assert.match(read(f), /https:\/\/apix402data\.com\/trial/, f);
});

test("hosts-8: the file for the service that has ended is gone", () => {
  assert.equal(existsSync(join(ROOT, "smithery.yaml")), false);
  assert.equal(JSON.parse(read("package.json")).files.includes("smithery.yaml"), false);
});
