#!/usr/bin/env node
const url = process.env.INPUT_URL || process.argv[2] || "https://apix402data.com/v1/catalog";
const res = await fetch("https://apix402data.com/v1/route", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    ...(process.env.X402_SESSION_TOKEN ? { Authorization: `Bearer ${process.env.X402_SESSION_TOKEN}` } : {}),
  },
  body: JSON.stringify({ capability: "preflight_402", params: { url } }),
});
const body = await res.text();
console.log(body);
process.exit(res.status === 200 || res.status === 402 ? 0 : 1);
