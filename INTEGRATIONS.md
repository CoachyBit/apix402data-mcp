# Integrations

Everything here uses the same 15 public paths and 7 MCP tools. `X402_SESSION_TOKEN` is a pass (`x402s_...`) or a free key (`x402f_...`). Leave the header out for the free tools `get_catalog`, `subscribe` and `unsubscribe`. A free 14-day pass is at https://apix402data.com/trial; `POST https://apix402data.com/v1/free-key` with `{"email": "..."}` gives a free key.

## MCP in one line

**Claude Code**
```bash
claude mcp add --transport http apix402data https://apix402data.com/mcp --header "Authorization: Bearer $X402_SESSION_TOKEN"
```

**Claude Code, as a plugin** (the 7 tools and the skill)
```
/plugin install apix402data --marketplace CoachyBit/apix402data-mcp
```

**Any MCP client** (Cursor, Windsurf, Gemini CLI; not Cline)
```json
{"mcpServers": {"apix402data": {"type": "http", "url": "https://apix402data.com/mcp", "headers": {"Authorization": "Bearer x402s_..."}}}}
```

**Cline** (`type` has to be `streamableHttp`: with `http` Cline refuses the whole file and loads none of your servers)
```json
{"mcpServers": {"apix402data": {"type": "streamableHttp", "url": "https://apix402data.com/mcp", "headers": {"Authorization": "Bearer x402s_..."}}}}
```

**LangChain** (`pip install langchain-mcp-adapters`)
```python
tools = await MultiServerMCPClient({"apix402data": {"transport": "streamable_http", "url": "https://apix402data.com/mcp", "headers": {"Authorization": f"Bearer {token}"}}}).get_tools()
```

**CrewAI** (`from crewai.mcp import MCPServerHTTP`)
```python
agent = Agent(role="Researcher", goal="...", backstory="...", mcps=[MCPServerHTTP(url="https://apix402data.com/mcp", headers={"Authorization": f"Bearer {token}"})])
```

**AutoGen** (`pip install "autogen-ext[mcp]"`)
```python
tools = await mcp_server_tools(StreamableHttpServerParams(url="https://apix402data.com/mcp", headers={"Authorization": f"Bearer {token}"}))
```

## Guard the payments your agent makes: `X402_GATEWAY`

A small proxy on your own machine. Your agent keeps its wallet and signs as before; the proxy never sees a key.

```bash
npx -y -p apix402data-mcp apix402data-proxy     # X402_GATEWAY=http://127.0.0.1:8403
```
```python
client = httpx.AsyncClient(base_url="http://127.0.0.1:8403/https://seller.example")   # the x402 client around it stays the same
```

- The 402 of a seller is checked first (`POST /api/x402pilot`, mode `gate`: 100 free checks a month, then a prepaid pass). An unsafe HTTP 402 never reaches your agent: it gets HTTP 403 and the reason. If the check cannot be made, nothing is paid.
- A signed payment is let through only if it pays the checked wallet the checked amount, within your limits.
- A redirect of a seller is followed within that seller only. Cookies are not passed on, and neither is a quote that was not checked.
- A seller that suddenly names another wallet is stopped until you say `apix402data-proxy approve-wallet <host> <network> <wallet>`.
- Receipts and the budget of the day are files in `~/.x402-gateway`, readable by you only.
- What leaves for apix402data.com: the address of the seller without its query, the method, your limit and the wallets of the quote. Never the request body, headers or the payment.

| Setting | Default | |
|---|---|---|
| `X402_SPENDING_TIER` | `pilot` | most per call: `pilot` $0.05, `micro` $0.10, `standard` $0.50, `pro` $2.50 |
| `X402_DAILY_USD` | `5` | most per UTC day |
| `X402_SESSION_TOKEN` | none | pass or key for the checks |
| `X402_GATEWAY_PORT` | `8403` | listens on 127.0.0.1 only |
| `X402_GATEWAY_DIR` | `~/.x402-gateway` | |

Limits of this version: GET and POST; `exact` payments in USDC on Base, Polygon, Arbitrum and Solana; one process per folder. An x402 v1 payment does not name its token, so that is not checked. On Solana the proxy checks what the payment says it pays, not the bytes of the transaction. A paid MCP server works when it takes `PAYMENT-SIGNATURE` as an HTTP header; a payment inside an MCP message is refused, because it could not be checked. An MCP server can also name a price inside a normal answer (HTTP 200); the proxy passes that on unchecked, and refuses the payment for it, so do not let your agent pay such a price around the proxy. Bodies must be UTF-8 text.

## Check signatures offline

```bash
npx -y -p apix402data-mcp apix402data-verify receipt.jws --body answer.json --jwks jwks.json
npx -y -p apix402data-mcp apix402data-verify --chain refusals.json --jwks jwks.json
npx -y -p apix402data-mcp apix402data-verify --chain seller-record.json --jwks jwks.json
```
Exit code 0 means valid. With `--jwks` as a file nothing goes over the network. `--chain` also checks that no record is missing between the first and the last one you give it; it cannot see records that you do not have. A signature proves who sent the data and that it was not changed. It does not prove that the data is right.

## Other payment protocols

| Protocol | Today | How to use it with these paths |
|---|---|---|
| x402 v1, v2 | supported | direct, or through `X402_GATEWAY` |
| Stripe MPP | supported on the tools whose 402 offers it | answer the `WWW-Authenticate: Payment` challenge |
| Google AP2 | not a payment rail here (HTTP 400, $0) | turn the limit of the mandate into `max_acceptable_usd` or a spending tier, and keep the signed receipt with the mandate |
| OpenAI and Stripe ACP | not a payment rail here (HTTP 400, $0) | as for AP2; check a seller with `POST /api/x402pilot` mode `gate` before checkout |
| AWS Marketplace, Cloudflare, Circle Gateway | not a payment rail here (HTTP 400, $0) | none yet |
