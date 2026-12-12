# Installing Meridian by Mountain Wave MCP Server

Meridian is a remote Streamable HTTP MCP server hosted at `https://meridian.mountainwave.ai/mcp`. No local build, package installation, or runtime process is needed.

## Automated Setup Steps

1. Add the following remote HTTP MCP server entry to your client's MCP configuration file (for Cline: `cline_mcp_settings.json`; for Cursor: `.cursor/mcp.json`; for Claude Code: `claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp`):

```json
{
  "mcpServers": {
    "meridian": {
      "url": "https://meridian.mountainwave.ai/mcp",
      "type": "http",  // use "streamableHttp" in Cline cline_mcp_settings.json
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

2. (Optional) To increase monthly quota from anonymous discovery limits to `500 calls/month` free, provision a Sandbox API key with no credit card required:

```bash
curl -sS -X POST https://meridian.mountainwave.ai/api/v1/keys/sandbox \
  -H "Content-Type: application/json" \
  -d '{"email":"YOUR_EMAIL","name":"Cline Workspace"}'
```

Then add `"headers": {"X-API-Key": "<returned_api_key>"}` inside the `meridian` server entry.

3. Verify connectivity by calling `tools/list` or invoking any read tool such as `list_open_data_sources`, `search_patents`, `search_fda_510k`, or `search_universal_hub`.

## Reference Links
- Official MCP Registry manifest: https://meridian.mountainwave.ai/.well-known/mcp/server.json
- x402 Base Mainnet USDC manifest: https://meridian.mountainwave.ai/.well-known/x402.json
- OpenAPI docs: https://meridian.mountainwave.ai/docs
- Trust Center: https://meridian.mountainwave.ai/trust
