#!/usr/bin/env node
// Check of one x402 seller for CI. It passes only when the audit ran and says safe_to_pay: true. Everything else fails.
const setting = (...names) => names.map((n) => String(process.env[n] || "").trim()).find(Boolean) || "";
const fail = (why) => {
  console.error(`FAILED: ${why}`);
  process.exit(1);
};

const url = setting("INPUT_URL") || String(process.argv[2] || "").trim();
const token = setting("INPUT_TOKEN", "X402_SESSION_TOKEN").replace(/^bearer\s+/i, "");
const method = (setting("INPUT_METHOD") || "POST").toUpperCase();
const most = setting("INPUT_MAX_PRICE_USD");
const FREE_KEY = "A free pass is at https://apix402data.com/trial. In a workflow: token: ${{ secrets.X402_SESSION_TOKEN }}";

if (!url) fail("no address to check. Set the input url.");
if (!token) fail(`no API key, so nothing was checked. ${FREE_KEY}`);
if (!["GET", "POST"].includes(method)) fail("method is GET or POST.");
if (most && !(Number(most) >= 0 && Number(most) <= 1000)) fail("max_price_usd is a number from 0 to 1000.");

let status;
let text;
try {
  const res = await fetch("https://apix402data.com/v1/route", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ capability: "preflight_402", params: { url, method, ...(most ? { max_acceptable_usd: Number(most) } : {}) } }),
    signal: AbortSignal.timeout(60_000),
  });
  status = res.status;
  text = await res.text();
} catch (err) {
  fail(`the check could not be made (${err?.name || "error"}). Nothing is known about this seller.`);
}
let answer = null;
try {
  answer = JSON.parse(text);
} catch {
  // decided below: an answer that is not JSON is not a yes
}
// On one line and without "##[", so that no text of a seller can act as a workflow command.
console.log(JSON.stringify(answer ?? text.slice(0, 2000)).replaceAll("##[", "#\\u0023["));
if (status === 402) fail(`the key has no calls or credit left, or is not valid, so nothing was checked. ${FREE_KEY}`);
if (status !== 200) fail(`the check was not made: HTTP ${status}.`);
if (answer?.safe_to_pay !== true) {
  const wrongMethod = answer?.checks?.returns_402 === false ? ` It did not answer ${method} with a 402: is the input method right?` : "";
  fail(`this seller is not safe to pay. The reasons are in warnings above.${wrongMethod}`);
}
console.log("PASSED: the seller answered with a 402 that is safe to pay.");
