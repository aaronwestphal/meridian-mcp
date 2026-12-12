# Meridian by Mountain Wave — Remote MCP Server & Public Records API

**574.8M+ US & Global Public Records via 1 REST API & 119 Native Streamable HTTP MCP Tools**

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-ai.mountainwave.meridian%2Fmeridian-0E7490)](https://registry.modelcontextprotocol.io/v0/servers?search=ai.mountainwave.meridian)
[![x402 v2 Base USDC](https://img.shields.io/badge/x402%20v2-Base%20Mainnet%20USDC-0052FF)](https://meridian.mountainwave.ai/.well-known/x402.json)
[![Trust Center](https://img.shields.io/badge/Trust%20Center-125%20Clearances-16A34A)](https://meridian.mountainwave.ai/trust)

Meridian by Mountain Wave unifies **574.8M+ verified public records** across **17 verticals** (FDA & Global Medical-Product Regulatory, USPTO Patents, SEC Form ADV/EDGAR/Form D, DOL ERISA 5500, USAspending GovCon, EPA, FEMA, FDIC/NCUA, CMS Federal Pricing, Construction Permits & Federal Courts) behind one REST API and **119 native Streamable HTTP MCP tools** at **`https://meridian.mountainwave.ai/mcp`**.

- **Website & Interactive Explorer:** https://meridian.mountainwave.ai
- **Remote MCP Endpoint (Streamable HTTP):** `POST https://meridian.mountainwave.ai/mcp`
- **Official MCP Registry ID:** `ai.mountainwave.meridian/meridian`
- **OpenAPI Specification:** https://meridian.mountainwave.ai/openapi.json
- **Interactive API Docs:** https://meridian.mountainwave.ai/docs
- **x402 v2 Discovery Manifest (Base Mainnet USDC + CDP Bazaar):** https://meridian.mountainwave.ai/.well-known/x402.json
- **Trust Center & Data Provenance:** https://meridian.mountainwave.ai/trust
- **Support:** support@mountainwave.ai

---

## Zero-Install Remote Quickstart

Meridian is a **hosted remote Streamable HTTP MCP server** — no local binary, Python environment, or Docker container required. Public tools respond immediately without a key at a low rate limit, or attach a free instant Sandbox key (`500 calls/month`, no card required) or x402 Base Mainnet USDC payment header.

### 1. Get a Free Instant Sandbox API Key (Optional, 500 calls/month)

```bash
curl -sS -X POST https://meridian.mountainwave.ai/api/v1/keys/sandbox \
  -H "Content-Type: application/json" \
  -d '{"email":"you@company.com","name":"My Workspace"}'
```

### 2. Connect from Claude Code

```bash
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp
```

With an optional Sandbox / Pro / Team API key:

```bash
claude mcp add --transport http meridian https://meridian.mountainwave.ai/mcp \
  --header "X-API-Key: YOUR_MERIDIAN_API_KEY"
```

### 3. Connect from Cursor, VS Code, Windsurf, or Cline (`mcp.json`)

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

*(You may omit the `headers` block entirely to test keyless public discovery right away.)*

### 4. Autonomous Pay-Per-Call with x402 v2 (Base Mainnet USDC, Gasless EIP-3009)

17 high-value endpoints accept autonomous per-call USDC micropayments (`$0.005–$0.25/call`) settled via the Coinbase CDP Facilitator on Base Mainnet (`eip155:8453`) with Coinbase Bazaar discovery metadata (`extensions.bazaar`):

```bash
# Inspect live x402 tariffs & Bazaar schemas
curl -sS https://meridian.mountainwave.ai/.well-known/x402.json

# Trigger a standard HTTP 402 Payment Required challenge (base64 PAYMENT-REQUIRED header)
curl -i "https://meridian.mountainwave.ai/api/v1/patents/search?q=catheter&payment=x402"
```

---

## Coverage Across 17 Public-Record Verticals

Backed by **465 open-data sources** (`446` Tier-A commercial-cleared, `235` query adapters) and **125 machine-readable Trust Center clearances** (`122` Tier-A commercial / `3` isolated `$0` non-commercial) at `GET https://meridian.mountainwave.ai/api/v1/legal/clearance`:

| Vertical | Highlighted Datasets |
| :--- | :--- |
| **US FDA & Global Regulatory** | FDA 510(k) clearances & predicate lineage graph, PMA, De Novo, MAUDE adverse events, Recalls, Complete Response Letters (CRLs), Inspections, Citations & Form 483s, Orange & Purple Book, Drug Shortages, NDC/DailyMed, EU EUDAMED & EMA, UK MHRA, Health Canada MDALL, Japan PMDA, Switzerland Swissmedic, Brazil ANVISA |
| **Patents & Multimodal IP** | USPTO patents, claims, citations, assignments, PTAB trials, multimodal patent drawing embeddings & design-around analysis |
| **Capital Markets & Wealth** | SEC EDGAR XBRL, `46.2K+` SEC Form ADV investment advisers (`298K+` fee tiers, `176K+` private funds, DRP disclosures), `778K+` SEC Form D financings, 13F holdings |
| **Employee Benefits & Labor** | `6.85M+` DOL ERISA Form 5500 benefit plans & `5.05M+` service providers, OSHA inspections, WARN notices |
| **Federal Procurement & Sanctions** | `238M+` USAspending federal awards (FY08–FY26), `219K+` SBIR/STTR grants, SAM.gov exclusions, OFAC sanctions |
| **Healthcare Pricing & Payer Metadata** | CMS NADAC pharmacy drug pricing, Part B ASP, Medicare Part D/B spending, CY2027 PFS/OPPS payment rates (excluding copyrighted AMA CPT® descriptions), `105M+` CMS Open Payments |
| **Construction & Geospatial** | `6.94M+` metro construction permits & `1.77M+` commercial development leads across major US cities, EPA NPDES/ECHO compliance, FEMA/NOAA hazards, 29-layer US geospatial atlas |
| **Banking, Macro & Courts** | FDIC/NCUA financial institutions, FRED/NY Fed/ECB macro series, federal court dockets & hearings |

---

## Plans & Pricing

- **Sandbox:** `$0/mo` — `500` API/MCP calls/month, instant self-serve key, no credit card required
- **Pro:** `$249/mo` (`$2,388/yr`) — Stripe Checkout (`https://meridian.mountainwave.ai/pricing`)
- **Team:** `$899/mo` (`$8,628/yr`) — 5 seats, high-volume API/MCP + team workflows
- **x402 Pay-Per-Call:** `$0.005–$0.25` USDC on Base Mainnet across 17 endpoints (no subscription required)
- **Enterprise / Bulk Feeds:** Custom Tier-A commercial Parquet / warehouse delivery — contact `support@mountainwave.ai`

---

## Postman Collection

Import [`postman/meridian_postman_collection.json`](./postman/meridian_postman_collection.json) directly into Postman to explore Meridian's REST endpoints and x402 challenges immediately.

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
