# Meridian by Mountain Wave — Remote MCP Server & Public Records API

**574.8M+ US & Global Public Records via 1 REST API, 121 Annotated MCP Tools (MCP 2026-07-28 + 2025-11-25 + ChatGPT/Claude MCP Apps), OAuth 2.1 CIMD + DCR & 27 x402 USDC Routes**

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-ai.mountainwave.meridian%2Fmeridian%401.9.0-0E7490)](https://registry.modelcontextprotocol.io/v0/servers/ai.mountainwave.meridian%2Fmeridian/versions/latest)
[![OAuth 2.1 CIMD + DCR](https://img.shields.io/badge/OAuth%202.1-DCR%20%2B%20PKCE%20S256-4F46E5)](https://meridian.mountainwave.ai/.well-known/oauth-authorization-server)
[![x402 v2 Base USDC](https://img.shields.io/badge/x402%20v2-27%20Base%20USDC%20Routes-0052FF)](https://meridian.mountainwave.ai/.well-known/x402.json)
[![Trust Center](https://img.shields.io/badge/Trust%20Center-125%20Clearances-16A34A)](https://meridian.mountainwave.ai/trust)

Meridian by Mountain Wave unifies **574.8M+ verified public records** across **17 verticals** (FDA & Global Medical-Product Regulatory, USPTO Patents, SEC Form ADV/EDGAR/Form D, DOL ERISA 5500, USAspending GovCon, OFAC Sanctions, Construction Permits, EPA, FEMA, FDIC/NCUA, CMS Federal Pricing & Federal Courts) behind one REST API and **121 annotated Streamable HTTP MCP tools (plus 5 embedded interactive `ui://` MCP Apps / ChatGPT widgets, 6 prompts & SEP-1686 durable tasks)** at **`https://meridian.mountainwave.ai/mcp`**.

- **Website & Interactive Explorer:** https://meridian.mountainwave.ai
- **Remote MCP Endpoint (Full — 121 tools):** `POST https://meridian.mountainwave.ai/mcp`
- **Scoped Core MCP Endpoint (21 flagship tools + `discover_meridian_tools`):** `POST https://meridian.mountainwave.ai/mcp?profile=core`
- **Always-402 x402 MCP Endpoint:** `POST https://meridian.mountainwave.ai/x402/mcp`
- **Official MCP Registry ID:** `ai.mountainwave.meridian/meridian` (`1.9.0`)
- **OAuth 2.1 CIMD + DCR Discovery:** [`/.well-known/oauth-protected-resource/mcp`](https://meridian.mountainwave.ai/.well-known/oauth-protected-resource/mcp) · [`/.well-known/oauth-authorization-server`](https://meridian.mountainwave.ai/.well-known/oauth-authorization-server)
- **OpenAPI Specification:** https://meridian.mountainwave.ai/openapi.json
- **x402 v2 Manifest (27 Base Mainnet USDC + CDP Bazaar routes):** https://meridian.mountainwave.ai/.well-known/x402.json
- **Enterprise Commercial Tier-A Columnar Samples & SQL DDL:** https://meridian.mountainwave.ai/api/v1/enterprise/samples
- **Official Python SDK & Framework Connectors:** https://github.com/aaronwestphal/meridian-python (LangChain, CrewAI, LlamaIndex, OpenAI Agents, Coinbase AgentKit)
- **Apify Store 6-Actor Kit:** https://github.com/aaronwestphal/meridian-apify-actors
- **Trust Center & Data Provenance:** https://meridian.mountainwave.ai/trust
- **Support:** support@mountainwave.ai

---

## Zero-Install Remote Quickstart

Meridian is a **hosted remote Streamable HTTP MCP server** — no local binary, Python environment, or Docker container required. Choose any authentication rail:

1. **Keyless Discovery:** Public tools answer immediately without credentials at an anonymous rate limit.
2. **OAuth 2.1 + Dynamic Client Registration (RFC 9728 / 8414 / 7591 + PKCE S256):** Compatible with Claude, ChatGPT Connectors, Cursor, VS Code, and MCP Inspector — approve in one click to create a free 500/mo Sandbox key or link your existing `mrd_*` Pro/Team key.
3. **Instant Free Sandbox API Key (`500 calls/month`, no card):**
   ```bash
   curl -sS -X POST https://meridian.mountainwave.ai/api/v1/keys/sandbox \
     -H "Content-Type: application/json" \
     -d '{"email":"you@company.com","name":"My Workspace"}'
   ```
4. **Autonomous x402 v2 Base Mainnet USDC Pay-Per-Call (`27` routes, `$0.005–$0.25/call`):** Unconditional always-402 routes at `https://meridian.mountainwave.ai/x402/v1/*` and `https://meridian.mountainwave.ai/x402/mcp` (gasless EIP-3009 via Coinbase CDP Facilitator).

### Connect from Claude Code

```bash
# Full 120-tool catalog
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp

# Compact 20-tool flagship profile (ideal for small context windows)
claude mcp add --transport http meridian-core "https://meridian.mountainwave.ai/mcp?profile=core"
```

With an optional Sandbox / Pro / Team API key:

```bash
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp \
  --header "X-API-Key: YOUR_MERIDIAN_API_KEY"
```

### Connect from Cursor, VS Code, Windsurf, or Cline (`mcp.json`)

```json
{
  "mcpServers": {
    "meridian": {
      "type": "http",
      "url": "https://meridian.mountainwave.ai/mcp",
      "headers": {
        "X-API-Key": "${MERIDIAN_API_KEY}"
      }
    }
  }
}
```

*(Omit `headers` to connect keyless or use OAuth 2.1 CIMD + DCR automatically in OAuth-capable MCP clients.)*

### Autonomous Pay-Per-Call with x402 v2 (`27` Live Base Mainnet USDC Routes)

```bash
# Inspect all 27 live x402 tariffs & CDP Bazaar Draft 2020-12 schemas
curl -sS https://meridian.mountainwave.ai/.well-known/x402.json

# Trigger an unconditional HTTP 402 challenge (Patents, Permits, FDA, ERISA 5500, SEC ADV, GovCon, OFAC, Recall ML...)
curl -i "https://meridian.mountainwave.ai/x402/v1/patents/search?q=catheter"
curl -i "https://meridian.mountainwave.ai/x402/v1/hub/development-pipeline?city=NYC&limit=5"
curl -i "https://meridian.mountainwave.ai/x402/v1/hub/open-sources/dol_form_5500_plans/query?q=401k&limit=5"
```

---

## Coverage Across 17 Public-Record Verticals

Backed by **465 open-data sources** (`446` Tier-A commercial-cleared, `236` query adapters) and **125 machine-readable Trust Center clearances** (`122` Tier-A commercial / `3` isolated `$0` non-commercial) at `GET https://meridian.mountainwave.ai/api/v1/legal/clearance`:

| Vertical | Highlighted Datasets |
| :--- | :--- |
| **US FDA & Global Regulatory** | FDA 510(k) clearances & predicate lineage graph, PMA, De Novo, MAUDE adverse events, Recalls, Complete Response Letters (CRLs), Inspections, Citations & Form 483s, `0.9326` AUC Recall Risk ML, Orange & Purple Book, Drug Shortages, NDC/DailyMed, EU EUDAMED & EMA, UK MHRA, Health Canada MDALL, Japan PMDA, Switzerland Swissmedic, Brazil ANVISA |
| **Patents & Multimodal IP** | `14.5M+` USPTO patents, claims, citations, assignments, PTAB trials, semantic & multimodal patent drawing search |
| **Capital Markets & Wealth** | SEC EDGAR XBRL & Form 8-K earnings, `46.2K+` SEC Form ADV investment advisers (`298K+` fee tiers, `176K+` private funds, DRP disclosures), `778K+` SEC Form D financings, 13F holdings |
| **Employee Benefits & Labor** | `6.85M+` DOL ERISA Form 5500 retirement plans & `5.05M+` service providers, OSHA inspections, WARN notices |
| **Federal Procurement & Sanctions** | `238M+` USAspending federal awards (FY08–FY26) with corporate parent rollups, `219K+` SBIR/STTR grants, OFAC SDN & Commerce BIS Entity List KYB screening |
| **Healthcare Pricing & Payer Metadata** | CMS NADAC pharmacy drug pricing, Part B ASP, Medicare Part D/B spending, CY2027 PFS/OPPS payment rates (zero copyrighted AMA CPT® prose), `105M+` CMS Open Payments |
| **Construction & Geospatial** | `6.94M+` metro construction permits & `1.77M+` commercial development leads (with RFC 7946 GeoJSON support), EPA NPDES/ECHO compliance, FEMA/NOAA hazards, 29-layer US geospatial atlas |
| **Banking, Macro & Courts** | FDIC/NCUA financial institutions, FRED/NY Fed/ECB macro series, federal court dockets & hearings |

---

## Plans, SDKs & Enterprise Columnar Feeds

- **Sandbox:** `$0/mo` — `500` API/MCP calls/month, instant self-serve key or 1-click OAuth 2.1 CIMD + DCR, no credit card required
- **Pro:** `$249/mo` (`$2,388/yr`) — Stripe Checkout (`https://meridian.mountainwave.ai/pricing`)
- **Team:** `$899/mo` (`$8,628/yr`) — 5 seats, high-volume API/MCP + team workflows
- **x402 Pay-Per-Call:** `$0.005–$0.25` USDC on Base Mainnet across **27** routes (no subscription required)
- **Enterprise Bulk Data (`$30K–$150K/yr`):** Self-serve 400-row ZSTD Parquet evaluation samples & Snowflake/Databricks/DuckDB/BigQuery SQL DDL at `GET https://meridian.mountainwave.ai/api/v1/enterprise/samples` — delivery via Datarade, AWS Data Exchange, Snowflake Marketplace, Databricks Marketplace, or S3/GCS (`support@mountainwave.ai`)

---

## Postman Collection & Ecosystem Repos

- **Postman v2.1 Collection:** Import [`postman/meridian_postman_collection.json`](./postman/meridian_postman_collection.json) directly into Postman.
- **Python SDK + Agent Frameworks:** [`aaronwestphal/meridian-python`](https://github.com/aaronwestphal/meridian-python) (LangChain, CrewAI, LlamaIndex, OpenAI Agents SDK, Coinbase AgentKit).
- **Apify Store Actors:** [`aaronwestphal/meridian-apify-actors`](https://github.com/aaronwestphal/meridian-apify-actors) (6 Pay-Per-Event Actors).

---

## Provenance, Attribution & Legal Notices

- **Informational Research Only:** Meridian provides structured public-record research intelligence only — not legal, medical, clinical, regulatory, investment, or credit advice. Provided "AS IS" per https://meridian.mountainwave.ai/trust.
- **US Federal Works (17 U.S.C. § 105):** Includes public-domain data sourced from FDA/openFDA (not for clinical care; MAUDE `21 CFR § 803.16` non-admission; FAERS/VAERS non-causality; `21 CFR § 807.39` registration non-approval; Form 483 observations are preliminary), CMS (excluding copyrighted AMA CPT® / ADA CDT® verbatim prose), USPTO, SEC, DOL, USAspending, EPA, FEMA, NOAA, FDIC, NCUA, Census, and Federal Reserve / NY Fed (`newyorkfed.org` Terms of Use). Not endorsed by any federal agency.
- **International Open-Government Licenses:**
  - EU EUDAMED, Safety Gate, MDCG & EMA: licensed under CC BY 4.0 / Decision `2011/833/EU` (source credited; no agency emblems).
  - Health Canada: *"Contains information licensed under the Open Government Licence – Canada"* (`https://open.canada.ca/en/open-government-licence-canada`).
  - UK MHRA: *"Contains public sector information licensed under the Open Government Licence v3.0"*.
  - Japan PMDA: Public Data License (PDL 1.0) with source attribution and derivative-processing notice.
  - France ANSM: Licence Ouverte / Etalab 2.0.
  - Switzerland Swissmedic: Swiss Copyright Act (CopA Art. 5).
  - Brazil ANVISA: *"Source: ANVISA — Agência Nacional de Vigilância Sanitária (dados.anvisa.gov.br)"* (Decree 8.777/2016 / CC BY 4.0).
- **Non-Commercial Isolation:** Isolated `$0` non-commercial sources (such as WHO Prequalification and WHO ICTRP) are strictly excluded from paid commercial feeds and billed endpoints. See `GET https://meridian.mountainwave.ai/api/v1/legal/clearance` for per-dataset clearance tiers and statutory notices.
