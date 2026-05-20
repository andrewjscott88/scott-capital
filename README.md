# Scott Capital

Institutional-style public research website for `scottcapital.tech`, powered by
Eveningstar AI market-intelligence workflows.

## Architecture

- Front end: crawlable static HTML route files plus shared `styles.css`,
  `nav.js`, and `script.js` for the live book and research workflow.
- Current book model: `data/current-book.js` provides the public `/positions`
  metadata for roles, risk buckets, exposure sleeves, and scenario framing.
- Research archive model: `data/research-archive.js` drives the dated
  `/research` archive and category filters.
- Routing: real route directories for `/about`, `/approach`, `/positions`,
  `/research`, `/research/bitcoin`, `/research/solana`, `/research/tesla`,
  `/research/mstr`, `/research/precious-metals`,
  `/research/portfolio-exposure-cash-reserve`, `/research/nvidia`,
  `/eveningstar-ai`, `/methodology`, `/contact`, `/legal`,
  `/legal/disclosures`, `/legal/privacy`, `/legal/terms`,
  `/legal/fraud-notice`, and `/legal/accessibility`.
- Local runtime: `server.js` serves public assets and `/api/quotes`.
- Quote API: `lambda/index.mjs` mirrors the local quote endpoint for production.
- Market intelligence: `agent/index.mjs` writes `agent-state.json` on a schedule.
- Deployment: `infra/deploy-aws.ps1` uploads static assets to S3, fronts them
  with CloudFront, creates Lambda Function URLs, and schedules the agent runner.

## Local Development

```powershell
docker compose up -d --build
```

Open `http://localhost:8081`.

Without Docker:

```powershell
node server.js
```

## Checks

```powershell
npm run check
```

The check script validates the Node server, browser scripts, quote Lambda, and
agent runner syntax.

## Production Shape

- Static assets: Amazon S3
- CDN/HTTPS/routing: Amazon CloudFront
- Quote API: AWS Lambda Function URL behind CloudFront `/api/*`
- Market intelligence: scheduled AWS Lambda writing `agent-state.json` to S3
- Preferred data source: Candles Edge via `CANDLES_EDGE_BASE_URL`
- DNS: Route 53 hosted zone for `scottcapital.tech`

## Deploy To AWS

```powershell
.\infra\deploy-aws.ps1
```

To connect production to Candles Edge:

```powershell
.\infra\deploy-aws.ps1 -CandlesEdgeBaseUrl "https://www.candlesedge.com"
```

The script writes deployment outputs to `aws-deploy-output.json`.

## Content Boundaries

The public site intentionally avoids claims about AUM, performance, clients,
registration status, and team facts. Legal, privacy, terms, and disclosure copy
is placeholder language and should be reviewed before regulated, advisory, or
fundraising use.
