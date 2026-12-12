# Installing Meridian by Mountain Wave MCP Server (v1.9.0)

Meridian is a remote Streamable HTTP MCP server hosted at `https://meridian.mountainwave.ai/mcp` with **120 annotated read-only tools** (or **20 flagship tools** at `https://meridian.mountainwave.ai/mcp?profile=core`). No local build, package installation, or runtime process is needed.

## Automated Setup Steps

1. Add the following remote HTTP MCP server entry to your client's MCP configuration file (for Cline: `cline_mcp_settings.json`; for Cursor: `.cursor/mcp.json`; for Claude Code: `claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp`):

```json
{
  "mcpServers": {
    "meridian": {
      "url": "https://meridian.mountainwave.ai/mcp",
      "type": "http",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

*(In Cline `cline_mcp_settings.json`, set `"type": "streamableHttp"`. To load only the 20 flagship cross-vertical tools, set `"url": "https://meridian.mountainwave.ai/mcp?profile=core"`.)*

2. **Authentication (Choose One):**
   - **OAuth 2.1 + Dynamic Client Registration (Recommended for Claude / ChatGPT / Cursor / VS Code):** Clients supporting RFC 9728 / RFC 8414 / RFC 7591 auto-discover `https://meridian.mountainwave.ai/.well-known/oauth-protected-resource/mcp` and `https://meridian.mountainwave.ai/.well-known/oauth-authorization-server` and issue a PKCE `S256` Bearer token in one click.
   - **Free Sandbox API Key (`500 calls/month`, no credit card):**
     ```bash
     curl -sS -X POST https://meridian.mountainwave.ai/api/v1/keys/sandbox \
       -H "Content-Type: application/json" \
       -d '{"email":"YOUR_EMAIL","name":"MCP Workspace"}'
     ```
     Then add `"headers": {"X-API-Key": "<returned_api_key>"}` inside the `meridian` entry.
   - **x402 Base Mainnet USDC Pay-Per-Call (`27` routes):** Point x402-enabled agents at `https://meridian.mountainwave.ai/x402/mcp` or `https://meridian.mountainwave.ai/x402/v1/*` (`https://meridian.mountainwave.ai/.well-known/x402.json`).

3. Verify connectivity by calling `tools/list` or invoking any tool such as `list_open_data_sources`, `search_patents`, `search_fda_510k`, `search_development_pipeline`, or `search_universal_hub`.

## Reference Links
- Official MCP Registry manifest: https://meridian.mountainwave.ai/.well-known/mcp/server.json
- MCP Server Card (SEP-1649): https://meridian.mountainwave.ai/.well-known/mcp/server-card.json
- OAuth 2.1 Authorization Server Metadata: https://meridian.mountainwave.ai/.well-known/oauth-authorization-server
- x402 Base Mainnet USDC manifest (27 routes): https://meridian.mountainwave.ai/.well-known/x402.json
- Enterprise Tier-A Columnar Samples & SQL DDL: https://meridian.mountainwave.ai/api/v1/enterprise/samples
- Python SDK & Framework Connectors: https://github.com/aaronwestphal/meridian-python
- OpenAPI docs: https://meridian.mountainwave.ai/docs
- Trust Center: https://meridian.mountainwave.ai/trust
