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
- DNS: Route 53 hosted zone for `scottcapital.tech`

Production keeps Docker as the local development runtime but does not require
an always-on server.

## Deploy To AWS

```powershell
.\infra\deploy-aws.ps1
```

The script writes deployment outputs to `aws-deploy-output.json`.
