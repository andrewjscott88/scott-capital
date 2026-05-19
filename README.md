# Scott Capital

Eveningstar AI-powered hedge fund research interface for `scottcapital.tech`.

## Local Development

```powershell
docker compose up -d --build
```

Open `http://localhost:8081`.

## Cheap AWS Production Shape

- Static assets: Amazon S3
- CDN/HTTPS/routing: Amazon CloudFront
- Quote API: AWS Lambda Function URL behind CloudFront `/api/*`
- Market intelligence: scheduled AWS Lambda writing `agent-state.json` to S3
- Preferred data source: Candles Edge via `CANDLES_EDGE_BASE_URL`
- DNS: Route 53 hosted zone for `scottcapital.tech`

Production keeps Docker as the local development runtime but does not require
an always-on server.

## Deploy To AWS

```powershell
.\infra\deploy-aws.ps1
```

To connect production to Candles Edge:

```powershell
.\infra\deploy-aws.ps1 -CandlesEdgeBaseUrl "https://www.candlesedge.com"
```

The script writes deployment outputs to `aws-deploy-output.json`.
