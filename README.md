# Meridian by Mountain Wave — Remote MCP Server & Stdio Bridge CLI

**574.8M+ US & Global Public Records via 1 REST API, 125 Annotated MCP Tools (MCP 2026-07-28 + 2025-11-25 + ChatGPT/Claude MCP Apps), 238 Open-Data Query Adapters, OAuth 2.1 CIMD + DCR & 27 x402 USDC Routes**

[![mcptry](https://mcptry.com/badge/ai.mountainwave.meridian/meridian.svg)](https://mcptry.com/servers/ai.mountainwave.meridian/meridian)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-ai.mountainwave.meridian%2Fmeridian%401.9.1-0E7490)](https://registry.modelcontextprotocol.io/v0/servers/ai.mountainwave.meridian%2Fmeridian/versions/latest)
[![OAuth 2.1 CIMD + DCR](https://img.shields.io/badge/OAuth%202.1-DCR%20%2B%20PKCE%20S256-4F46E5)](https://meridian.mountainwave.ai/.well-known/oauth-authorization-server)
[![x402 v2 Base USDC](https://img.shields.io/badge/x402%20v2-27%20Base%20USDC%20Routes-0052FF)](https://meridian.mountainwave.ai/.well-known/x402.json)
[![Trust Center](https://img.shields.io/badge/Trust%20Center-125%20Clearances-16A34A)](https://meridian.mountainwave.ai/trust)

Meridian by Mountain Wave unifies **574.8M+ verified public records** across **17 verticals** — including **Construction Intelligence** (**81.7K pre-permit early signals**, **327K multi-state contractor licenses**, **200K DOL OSHA construction inspections**, **6.94M+ metro permits**, and **1.77M+ commercial development leads**), US FDA & 8-Authority Global Regulatory, USPTO Patents, SEC Form ADV/EDGAR/Form D, DOL ERISA Form 5500, USAspending GovCon, OFAC Sanctions, CMS Federal Pricing, EPA, FEMA, FDIC/NCUA, and Federal Courts — behind one REST API, **238 open-data query adapters**, and **125 annotated Streamable HTTP MCP tools** (plus **5 embedded interactive `ui://` MCP Apps / ChatGPT widgets**, prompts, and SEP-1686 durable tasks) at **`https://meridian.mountainwave.ai/mcp`**.

- **Website & Interactive Explorer:** https://meridian.mountainwave.ai
- **Remote MCP Endpoint (Full — 125 tools):** `POST https://meridian.mountainwave.ai/mcp`
- **Scoped Core MCP Endpoint (25 flagship tools + `discover_meridian_tools`):** `POST https://meridian.mountainwave.ai/mcp?profile=core`
- **Always-402 x402 MCP Endpoint:** `POST https://meridian.mountainwave.ai/x402/mcp`
- **Official MCP Registry ID:** `ai.mountainwave.meridian/meridian` (`1.9.1`)
- **mcptry Live Health & Playground:** https://mcptry.com/servers/ai.mountainwave.meridian/meridian
- **OAuth 2.1 CIMD + DCR Discovery:** [`/.well-known/oauth-protected-resource/mcp`](https://meridian.mountainwave.ai/.well-known/oauth-protected-resource/mcp) · [`/.well-known/oauth-authorization-server`](https://meridian.mountainwave.ai/.well-known/oauth-authorization-server)
- **OpenAPI Specification:** https://meridian.mountainwave.ai/openapi.json
- **x402 v2 Manifest (27 Base Mainnet USDC + CDP Bazaar routes):** https://meridian.mountainwave.ai/.well-known/x402.json
- **Enterprise Commercial Tier-A Columnar Samples & SQL DDL:** https://meridian.mountainwave.ai/api/v1/enterprise/samples
- **Official Python SDK & Framework Connectors:** https://github.com/aaronwestphal/meridian-python (LangChain, CrewAI, LlamaIndex, OpenAI Agents, Coinbase AgentKit)
- **Apify Store 6-Actor Kit:** https://github.com/aaronwestphal/meridian-apify-actors
- **Trust Center & Data Provenance:** https://meridian.mountainwave.ai/trust
- **Support:** support@mountainwave.ai

---

## Authentication Options (All Optional to Start)

1. **Keyless Discovery:** Public tools answer immediately without credentials at an anonymous rate limit.
2. **Instant Free Sandbox API Key (`500 calls/month`, no card):**
   ```bash
   curl -sS -X POST https://meridian.mountainwave.ai/api/v1/keys/sandbox \
     -H "Content-Type: application/json" \
     -d '{"email":"you@company.com","name":"My Workspace"}'
   ```
3. **OAuth 2.1 + Dynamic Client Registration (RFC 9728 / 8414 / 7591 + PKCE S256):** Supported natively by Claude, ChatGPT Connectors, Cursor, VS Code, Windsurf, and MCP Inspector — approve in one click to mint a free Sandbox key or link an existing `mrd_*` Pro/Team key.
4. **Autonomous x402 v2 Base Mainnet USDC Pay-Per-Call (`27` routes, `$0.005–$0.25/call`):** Gasless EIP-3009 USDC settlement via Coinbase CDP Facilitator at `https://meridian.mountainwave.ai/x402/v1/*` and `https://meridian.mountainwave.ai/x402/mcp` (manifest: `/.well-known/x402.json`).

---

## One-Command & Copy-Paste Client Setup

### Claude Code (`claude mcp add`)

```bash
# Full 125-tool catalog (keyless or OAuth 2.1)
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp

# Compact 25-tool core profile (ideal for smaller context windows)
claude mcp add --transport http meridian-core "https://meridian.mountainwave.ai/mcp?profile=core"

# With a Sandbox / Pro / Team API key
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp \
  --header "X-API-Key: YOUR_MERIDIAN_API_KEY"
```

### Claude Desktop

**Option A — Native Remote Connector (Recommended):**
Open **Claude Desktop -> Settings -> Connectors -> Add custom connector**, enter:
- **Name:** `Meridian`
- **Remote MCP Server URL:** `https://meridian.mountainwave.ai/mcp`

**Option B — Local Stdio Bridge (`claude_desktop_config.json`):**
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
*(Or use `"command": "uvx"` with `"args": ["--from", "git+https://github.com/aaronwestphal/meridian-mcp", "meridian-mcp"]`.)*

### Cursor (`.cursor/mcp.json`)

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
*(Omit `headers` to connect keyless or via OAuth 2.1.)*

### Windsurf (`~/.codeium/windsurf/mcp_config.json`)

```json
{
  "mcpServers": {
    "meridian": {
      "serverUrl": "https://meridian.mountainwave.ai/mcp",
      "headers": {
        "X-API-Key": "YOUR_OPTIONAL_API_KEY"
      }
    }
  }
}
```

### ChatGPT Connectors (Apps & Connectors)

1. Open **ChatGPT -> Settings -> Apps & Connectors -> Create** (Developer Mode).
2. Set **MCP Server URL** to `https://meridian.mountainwave.ai/mcp` (or `https://meridian.mountainwave.ai/mcp?profile=core`).
3. Choose **OAuth** (auto-discovers `/.well-known/oauth-protected-resource/mcp` + `/.well-known/oauth-authorization-server` via RFC 9728/8414/7591) or **No Authentication**.
4. Five dual-standard `ui://` widgets render directly inside ChatGPT Apps SDK & MCP Apps hosts.

### `npx` Stdio-to-HTTP CLI (Node 20+, Zero Dependencies)

Run immediately from GitHub (no local clone required):

```bash
# Full 125-tool server over stdio
npx -y github:aaronwestphal/meridian-mcp

# Core 25-tool profile with optional API key
MERIDIAN_API_KEY=mrd_sbx_... npx -y github:aaronwestphal/meridian-mcp --profile core
```

*(Once published to the npm registry, `npx -y meridian-mcp` runs the identical CLI.)*

### `uvx` Stdio-to-HTTP CLI (Python 3.10+, Zero Dependencies)

Run immediately with [`uv`](https://docs.astral.sh/uv/):

```bash
# Full 125-tool server over stdio
uvx --from git+https://github.com/aaronwestphal/meridian-mcp meridian-mcp

# Filter to Construction Intelligence vertical
MERIDIAN_API_KEY=mrd_sbx_... uvx --from git+https://github.com/aaronwestphal/meridian-mcp meridian-mcp --vertical municipal_civic
```

*(Once published to PyPI, `uvx meridian-mcp` runs the identical CLI.)*

#### CLI Options (Both Node & Python Wrappers)

| Flag | Env Var | Default | Description |
| :--- | :--- | :--- | :--- |
| `--url <url>` | `MERIDIAN_MCP_URL` | `https://meridian.mountainwave.ai/mcp` | Remote Streamable HTTP MCP endpoint |
| `--profile <name>` | — | *(all 125 tools)* | Optional profile (`core` for 25 flagship tools) |
| `--vertical <id>` | — | *(all 17 verticals)* | Optional vertical filter (e.g. `municipal_civic`, `medtech`) |
| `--api-key <key>` | `MERIDIAN_API_KEY` | *(keyless)* | Optional Sandbox/Pro/Team `X-API-Key` header |
| `--protocol-version <ver>` | — | *(auto-negotiated)* | Optional `MCP-Protocol-Version` header override |
| `--timeout <n>` | — | `60000` ms / `60` s | Per-request HTTP timeout |

---

## Coverage Across All 17 Public-Record Verticals

Backed by **574.8M+ records**, **465+ open-data sources**, **238 query adapters**, **125 MCP tools**, and **125 machine-readable Trust Center clearances** (`GET https://meridian.mountainwave.ai/api/v1/legal/clearance`):

| # | Vertical (`vertical` filter) | Highlighted Public Datasets & Capabilities |
| :-: | :--- | :--- |
| 1 | **Construction & Municipal Civic** (`municipal_civic`) | **Construction Intelligence**: **81.7K pre-permit early signals** (planning boards, zoning, RFPs, public specs), **327K multi-state contractor licenses**, **200K DOL OSHA construction inspections**, **6.94M+ metro building permits**, **1.77M+ commercial/healthcare/ASC development leads** with Entity 360 & RFC 7946 GeoJSON |
| 2 | **Medical Devices & Healthcare** (`medtech`) | FDA 510(k) clearances & multi-hop predicate lineage graphs, PMA, De Novo, GUDID, MAUDE adverse events, Recalls, Inspections/Form 483s, `0.9326` AUC Recall-Risk ML, CRLs, Drug Shortages, 8-Authority Global Regulatory Crosswalk (US/EU/CA/UK/JP/AU/CH/BR), CMS Open Payments (`105M+`), CMS Federal Pricing, ClinicalTrials.gov, `14.5M+` USPTO patents & multimodal drawings |
| 3 | **Federal Procurement** (`federal_procurement`) | `238M+` USAspending federal awards (FY08–FY26), corporate parent rollups, DoD/VA/HHS/NASA/DOE contracts, `219K+` SBIR/STTR awards & Grants.gov |
| 4 | **Capital Markets & Advisers** (`capital_markets_advisers`) | SEC EDGAR XBRL & Form 8-K/earnings, `46.2K+` SEC Form ADV investment advisers (`298K+` fee tiers, `176K+` private funds, ownership networks), `778K+` Form D financings, 13F holdings & N-CEN |
| 5 | **Workforce, Benefits & Lending** (`workforce_benefits_lending`) | `6.85M+` DOL ERISA Form 5500 plans & `5.05M+` service providers, DOL H-1B LCA & PERM wages, SBA 7(a)/504/PPP FOIA loans, IRS SOI ZIP wealth & Census ACS |
| 6 | **Global Trade & Sanctions** (`global_trade_sanctions`) | OFAC SDN, ITA Consolidated Screening List / BIS Entity List, UN Security Council, UK FCDO, GLEIF LEI (CC0), USITC HTSUS tariffs & international registries |
| 7 | **Macroeconomics & Central Banks** (`macro_financial_markets`) | US Treasury Fiscal Data, FRED, NY Fed rates, World Bank, IMF WEO, ECB SDMX, Bank of Canada, BCB, ESEF/UKSEF XBRL & DeFi/macro indicators |
| 8 | **Cybersecurity & Open Tech** (`cyber_tech_infrastructure`) | CISA KEV, NIST NVD CVEs, Red Hat Security, OSV.dev, cloud pricing, Hugging Face/OpenRouter catalogs, CelesTrak SATCAT satellites & Wikidata |
| 9 | **Open Science & Life Sciences** (`science_life_sciences`) | OpenAlex, arXiv, bioRxiv, NIH RePORTER grants, NASA NTRS, CDC PLACES, CMS Medicaid NADAC & Part D drug pricing, NPI Registry, UniProt, ChEMBL, PDB, AlphaFold DB & PubChem |
| 10 | **State Business Registries** (`state_registries`) | State corporate filings, SOS business registries & multi-state professional/contractor licensing boards |
| 11 | **Environmental & EPA** (`environmental_epa`) | EPA TRI toxic releases, SDWIS drinking water, ECHO/NPDES compliance & USGS hydrology |
| 12 | **Legal & Federal Courts** (`legal_courts`) | Federal & state court dockets, Supreme Court precedent, GovInfo legislation, 21 CFR / eCFR, DOJ/FTC antitrust & SEC enforcement actions |
| 13 | **Political & Campaign Finance** (`political_campaign_finance`) | OpenFEC committees, receipts/disbursements & federal/state lobbying disclosures |
| 14 | **Banking & IRS 990 Nonprofits** (`banking_nonprofits`) | FDIC BankFind, NCUA credit unions, bank failures, IRS Exempt Organizations BMF & Form 990/990-PF filings |
| 15 | **Transport & Product Safety** (`transport_product_safety`) | CPSC consumer recalls, NHTSA vehicle recalls/complaints/vPIC, FAA fleet/registrations & airport enplanements |
| 16 | **Disasters & Hazards** (`disasters_hazards`) | OpenFEMA disaster declarations, NIFC wildfire perimeters, NOAA HURDAT2/SWPC/NWS severe weather, GDACS & USGS 26-year seismic archive |
| 17 | **Energy & Grid Infrastructure** (`energy_infrastructure`) | EIA/WRI power plants, EPA Greenhouse Gas Reporting Program (GHGP), DOE AFDC alternative-fuel stations, FERC/NRC & data-center power arbitrage |

---

## Autonomous Pay-Per-Call with x402 v2 (`27` Base Mainnet USDC Routes)

```bash
# Inspect all 27 live x402 tariffs & CDP Bazaar Draft 2020-12 schemas
curl -sS https://meridian.mountainwave.ai/.well-known/x402.json

# Trigger unconditional HTTP 402 payment requirements (Patents, Permits, FDA, ERISA 5500, SEC ADV, GovCon, OFAC...)
curl -i "https://meridian.mountainwave.ai/x402/v1/patents/search?q=catheter"
curl -i "https://meridian.mountainwave.ai/x402/v1/hub/development-pipeline?city=NYC&limit=5"
curl -i "https://meridian.mountainwave.ai/x402/mcp" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_fda_510k","arguments":{"product_code":"QBJ"}}}'
```

---

## Plans, SDKs & Enterprise Columnar Feeds

- **Sandbox:** `$0/mo` — `500` API/MCP calls/month, instant self-serve key (`POST /api/v1/keys/sandbox`) or 1-click OAuth 2.1 CIMD + DCR, no card required
- **Pro:** `$249/mo` (`$199/mo` annual) — `15,000` API/MCP calls/month via Stripe Checkout (`https://meridian.mountainwave.ai/pricing`)
- **Team:** `$899/mo` (`$719/mo` annual) — `150,000` API/MCP calls/month, 5 seats
- **x402 Pay-Per-Call:** `$0.005–$0.25` USDC on Base Mainnet across **27** routes (no subscription required)
- **Enterprise Bulk Feeds (`$30K–$150K/yr`):** Self-serve Tier-A evaluation samples & Snowflake/Databricks/DuckDB/BigQuery SQL DDL at `GET https://meridian.mountainwave.ai/api/v1/enterprise/samples` (`support@mountainwave.ai`)

---

## Postman Collection, Ecosystem Repos & Maintainer Publishing

- **Postman v2.1 Collection:** Import [`postman/meridian_postman_collection.json`](./postman/meridian_postman_collection.json).
- **Python SDK + Agent Frameworks:** [`aaronwestphal/meridian-python`](https://github.com/aaronwestphal/meridian-python) (LangChain, CrewAI, LlamaIndex, OpenAI Agents SDK, Coinbase AgentKit).
- **Apify Store Actors:** [`aaronwestphal/meridian-apify-actors`](https://github.com/aaronwestphal/meridian-apify-actors) (6 Pay-Per-Event Actors).
- **Publishing CLI wrappers to npm / PyPI (maintainers):**
  ```bash
  npm publish --access public
  uv build && uv publish
  ```

---

## Provenance, Attribution & Legal Notices

- **Informational Research Only:** Meridian provides structured public-record research intelligence only — not legal, medical, clinical, regulatory, investment, or credit advice. Provided "AS IS" per https://meridian.mountainwave.ai/trust.
- **US Federal Works (17 U.S.C. § 105):** Includes public-domain data sourced from FDA/openFDA (not for clinical care; MAUDE `21 CFR § 803.16` non-admission; FAERS/VAERS non-causality; `21 CFR § 807.39` registration non-approval; Form 483 observations are preliminary), CMS (excluding copyrighted AMA CPT® / ADA CDT® verbatim prose), USPTO, SEC, DOL/OSHA, USAspending, EPA, FEMA, NOAA, FDIC, NCUA, Census, and Federal Reserve / NY Fed (`newyorkfed.org` Terms of Use). Not endorsed by any federal agency.
- **International Open-Government Licenses:**
  - EU EUDAMED, Safety Gate, MDCG & EMA: licensed under CC BY 4.0 / Decision `2011/833/EU` (source credited; no agency emblems).
  - Health Canada: *"Contains information licensed under the Open Government Licence – Canada"* (`https://open.canada.ca/en/open-government-licence-canada`).
  - UK MHRA: *"Contains public sector information licensed under the Open Government Licence v3.0"*.
  - Japan PMDA: Public Data License (PDL 1.0) with source attribution and derivative-processing notice.
  - France ANSM: Licence Ouverte / Etalab 2.0.
  - Switzerland Swissmedic: Swiss Copyright Act (CopA Art. 5).
  - Brazil ANVISA: *"Source: ANVISA — Agência Nacional de Vigilância Sanitária (dados.anvisa.gov.br)"* (Decree 8.777/2016 / CC BY 4.0).
- **Non-Commercial Isolation:** Isolated `$0` non-commercial sources (such as WHO Prequalification and WHO ICTRP) are strictly excluded from paid commercial feeds and billed endpoints. See `GET https://meridian.mountainwave.ai/api/v1/legal/clearance` for per-dataset clearance tiers and statutory notices.
