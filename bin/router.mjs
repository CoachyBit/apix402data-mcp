#!/usr/bin/env node
const BASE_URL = "https://apix402data.com";

export async function routeCapability(capability, params = {}, token = process.env.X402_SESSION_TOKEN || "") {
  const headers = { "Content-Type": "application/json", Accept: "application/json" };
  if (token) {
    headers["Authorization"] = token.toLowerCase().startsWith("bearer ") ? token : `Bearer ${token}`;
  }
  const res = await fetch(`${BASE_URL}/v1/route`, {
    method: "POST",
    headers,
    body: JSON.stringify({ capability, params }),
  });
  return { status: res.status, headers: Object.fromEntries(res.headers.entries()), data: await res.json().catch(() => null) };
}

export async function getCatalog(query = {}) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null) qs.set(k, String(v));
  }
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  const res = await fetch(`${BASE_URL}/v1/catalog${suffix}`, { headers: { Accept: "application/json" } });
  return res.json();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const cap = process.argv[2];
  if (!cap || cap === "--catalog") {
    getCatalog({ limit: 25 }).then((d) => console.log(JSON.stringify(d, null, 2)));
  } else {
    const rawParams = process.argv[3] ? JSON.parse(process.argv[3]) : {};
    routeCapability(cap, rawParams).then((d) => console.log(JSON.stringify(d, null, 2)));
  }
}
