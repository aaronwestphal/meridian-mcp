# Installing Meridian by Mountain Wave MCP Server (v1.9.1)

Meridian is a hosted Streamable HTTP MCP server at `https://meridian.mountainwave.ai/mcp` exposing **125 annotated MCP tools** (or **25 flagship tools** at `https://meridian.mountainwave.ai/mcp?profile=core`) across **17 public-record verticals** (`574.8M+` records, `238` open-data query adapters), plus zero-dependency `npx` and `uvx` stdio bridges for local stdio-only hosts.

## Automated Setup Steps

### 1. Remote Streamable HTTP (Recommended — Claude Code, Cursor, Windsurf, ChatGPT, Claude Desktop)

**Claude Code:**
```bash
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp
```

**Cursor (`.cursor/mcp.json`) / Generic MCP Client:**
```json
{
  "mcpServers": {
    "meridian": {
      "url": "https://meridian.mountainwave.ai/mcp",
      "type": "http"
    }
  }
}
```

**Windsurf (`~/.codeium/windsurf/mcp_config.json`):**
```json
{
  "mcpServers": {
    "meridian": {
      "serverUrl": "https://meridian.mountainwave.ai/mcp"
    }
  }
}
```

*(To load only the 25 flagship cross-vertical tools, set the URL to `https://meridian.mountainwave.ai/mcp?profile=core`.)*

### 2. Local Stdio Bridge (`npx` / `uvx` — for Stdio-Only Hosts)

```json
{
  "mcpServers": {
    "meridian": {
      "command": "npx",
      "args": ["-y", "github:aaronwestphal/meridian-mcp"],
      "env": {
        "MERIDIAN_API_KEY": "YOUR_OPTIONAL_API_KEY"
      }
    }
  }
}
```

Or with Python `uvx`:
```bash
uvx --from git+https://github.com/aaronwestphal/meridian-mcp meridian-mcp
```

### 3. Authentication (Optional to Start)

- **OAuth 2.1 + Dynamic Client Registration (Recommended for Claude / ChatGPT / Cursor / VS Code):** Clients supporting RFC 9728 / RFC 8414 / RFC 7591 auto-discover `https://meridian.mountainwave.ai/.well-known/oauth-protected-resource/mcp` and `https://meridian.mountainwave.ai/.well-known/oauth-authorization-server` and issue a PKCE `S256` Bearer token in one click.
- **Free Sandbox API Key (`500 calls/month`, no credit card):**
  ```bash
  curl -sS -X POST https://meridian.mountainwave.ai/api/v1/keys/sandbox \
    -H "Content-Type: application/json" \
    -d '{"email":"YOUR_EMAIL","name":"MCP Workspace"}'
  ```
  Then pass `"headers": {"X-API-Key": "<returned_api_key>"}` (HTTP) or `MERIDIAN_API_KEY=<returned_api_key>` (stdio bridge).
- **x402 Base Mainnet USDC Pay-Per-Call (`27` routes):** Point x402-enabled agents at `https://meridian.mountainwave.ai/x402/mcp` or `https://meridian.mountainwave.ai/x402/v1/*` (`https://meridian.mountainwave.ai/.well-known/x402.json`).

### 4. Verify Connectivity

Call `tools/list` or invoke any tool such as `discover_meridian_tools`, `search_patents`, `search_fda_510k`, `query_meridian_construction_early_signals`, `get_construction_entity_360_dossier`, `search_development_pipeline`, or `search_universal_hub`.

## Reference Links
- Official MCP Registry manifest: https://meridian.mountainwave.ai/.well-known/mcp/server.json
- MCP Server Card (SEP-1649): https://meridian.mountainwave.ai/.well-known/mcp/server-card.json
- mcptry Live Health & Playground: https://mcptry.com/servers/ai.mountainwave.meridian/meridian
- OAuth 2.1 Authorization Server Metadata: https://meridian.mountainwave.ai/.well-known/oauth-authorization-server
- x402 Base Mainnet USDC manifest (27 routes): https://meridian.mountainwave.ai/.well-known/x402.json
- Enterprise Tier-A Columnar Samples & SQL DDL: https://meridian.mountainwave.ai/api/v1/enterprise/samples
- Python SDK & Framework Connectors: https://github.com/aaronwestphal/meridian-python
- OpenAPI docs: https://meridian.mountainwave.ai/docs
- Trust Center: https://meridian.mountainwave.ai/trust
