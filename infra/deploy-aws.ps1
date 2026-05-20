param(
  [string]$DomainName = "scottcapital.tech",
  [string]$Region = "us-east-1",
  [string]$CandlesEdgeBaseUrl = ""
)

$ErrorActionPreference = "Stop"

function Write-Step($Message) {
  Write-Host ""
  Write-Host "==> $Message" -ForegroundColor Cyan
}

function ConvertFrom-AwsJson($Json) {
  if ([string]::IsNullOrWhiteSpace($Json)) {
    return $null
  }
  return $Json | ConvertFrom-Json
}

function Test-AwsValue($Value) {
  return -not [string]::IsNullOrWhiteSpace($Value) -and $Value -ne "None" -and $Value -ne "null"
}

function Write-Utf8NoBom($Path, $Content) {
  $Encoding = New-Object System.Text.UTF8Encoding $false
  [System.IO.File]::WriteAllText($Path, $Content, $Encoding)
}

function Invoke-AwsText {
  param([Parameter(ValueFromRemainingArguments = $true)][string[]]$AwsArgs)
  $PreviousErrorActionPreference = $ErrorActionPreference
  $ErrorActionPreference = "Continue"
  try {
    $Output = & aws @AwsArgs 2>&1
    $ExitCode = $LASTEXITCODE
  } finally {
    $ErrorActionPreference = $PreviousErrorActionPreference
  }
  if ($ExitCode -ne 0) {
    throw (($Output | Out-String).Trim())
  }
  return (($Output | Out-String).Trim())
}

function Invoke-AwsJson {
  param([Parameter(ValueFromRemainingArguments = $true)][string[]]$AwsArgs)
  return ConvertFrom-AwsJson (Invoke-AwsText @AwsArgs)
}

$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $ProjectRoot

if (-not $CandlesEdgeBaseUrl) {
  $CandlesEdgeBaseUrl = $env:CANDLES_EDGE_BASE_URL
}
$CandlesEdgeBaseUrl = "$CandlesEdgeBaseUrl".Trim().TrimEnd("/")

$Account = Invoke-AwsJson sts get-caller-identity
$AccountId = $Account.Account
$BucketName = "scottcapital-tech-site-$AccountId"
$RoleName = "scottcapital-quotes-lambda-role"
$FunctionName = "scottcapital-quotes-api"
$AgentFunctionName = "scottcapital-agent-runner"
$AgentRuleName = "scottcapital-agent-every-15m"
$AgentStateKey = "agent-state.json"
$OacName = "scottcapital-tech-oac"
$DistributionComment = "Scott Capital production site"
$WwwDomain = "www.$DomainName"
$OutputPath = Join-Path $ProjectRoot "aws-deploy-output.json"

Write-Step "Ensuring S3 bucket $BucketName"
$BucketExists = $true
try {
  Invoke-AwsText s3api head-bucket --bucket $BucketName | Out-Null
} catch {
  $BucketExists = $false
}

if (-not $BucketExists) {
  if ($Region -eq "us-east-1") {
    Invoke-AwsText s3api create-bucket --bucket $BucketName --region $Region | Out-Null
  } else {
    Invoke-AwsText s3api create-bucket --bucket $BucketName --region $Region --create-bucket-configuration LocationConstraint=$Region | Out-Null
  }
}

Invoke-AwsText s3api put-public-access-block `
  --bucket $BucketName `
  --public-access-block-configuration "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true" | Out-Null

Write-Step "Uploading static site assets"
Invoke-AwsText s3 cp .\index.html "s3://$BucketName/index.html" --content-type "text/html; charset=utf-8" --cache-control "no-store" | Out-Null
Invoke-AwsText s3 cp .\styles.css "s3://$BucketName/styles.css" --content-type "text/css; charset=utf-8" --cache-control "no-cache" | Out-Null
Invoke-AwsText s3 cp .\script.js "s3://$BucketName/script.js" --content-type "text/javascript; charset=utf-8" --cache-control "no-cache" | Out-Null
Invoke-AwsText s3 cp .\nav.js "s3://$BucketName/nav.js" --content-type "text/javascript; charset=utf-8" --cache-control "no-cache" | Out-Null
Invoke-AwsText s3 cp .\data\current-book.js "s3://$BucketName/data/current-book.js" --content-type "text/javascript; charset=utf-8" --cache-control "no-cache" | Out-Null
Invoke-AwsText s3 cp .\data\research-archive.js "s3://$BucketName/data/research-archive.js" --content-type "text/javascript; charset=utf-8" --cache-control "no-cache" | Out-Null
Invoke-AwsText s3 cp .\agent-state.json "s3://$BucketName/$AgentStateKey" --content-type "application/json; charset=utf-8" --cache-control "no-store" | Out-Null
Invoke-AwsText s3 cp .\scott_capital.jpg "s3://$BucketName/scott_capital.jpg" --content-type "image/jpeg" --cache-control "public,max-age=86400" | Out-Null
Invoke-AwsText s3 cp .\favicon.svg "s3://$BucketName/favicon.svg" --content-type "image/svg+xml" --cache-control "public,max-age=86400" | Out-Null
Invoke-AwsText s3 cp .\brand-logo.svg "s3://$BucketName/brand-logo.svg" --content-type "image/svg+xml" --cache-control "public,max-age=86400" | Out-Null
Invoke-AwsText s3 cp .\robots.txt "s3://$BucketName/robots.txt" --content-type "text/plain; charset=utf-8" --cache-control "public,max-age=3600" | Out-Null
Invoke-AwsText s3 cp .\sitemap.xml "s3://$BucketName/sitemap.xml" --content-type "application/xml; charset=utf-8" --cache-control "public,max-age=3600" | Out-Null

$StaticRoutes = @(
  @{ Source = ".\about\index.html"; Key = "about" },
  @{ Source = ".\approach\index.html"; Key = "approach" },
  @{ Source = ".\positions\index.html"; Key = "positions" },
  @{ Source = ".\research\index.html"; Key = "research" },
  @{ Source = ".\research\bitcoin\index.html"; Key = "research/bitcoin" },
  @{ Source = ".\research\solana\index.html"; Key = "research/solana" },
  @{ Source = ".\research\tesla\index.html"; Key = "research/tesla" },
  @{ Source = ".\research\mstr\index.html"; Key = "research/mstr" },
  @{ Source = ".\research\precious-metals\index.html"; Key = "research/precious-metals" },
  @{ Source = ".\research\portfolio-exposure-cash-reserve\index.html"; Key = "research/portfolio-exposure-cash-reserve" },
  @{ Source = ".\research\nvidia\index.html"; Key = "research/nvidia" },
  @{ Source = ".\eveningstar-ai\index.html"; Key = "eveningstar-ai" },
  @{ Source = ".\methodology\index.html"; Key = "methodology" },
  @{ Source = ".\legal\index.html"; Key = "legal" },
  @{ Source = ".\legal\disclosures\index.html"; Key = "legal/disclosures" },
  @{ Source = ".\legal\privacy\index.html"; Key = "legal/privacy" },
  @{ Source = ".\legal\terms\index.html"; Key = "legal/terms" },
  @{ Source = ".\legal\fraud-notice\index.html"; Key = "legal/fraud-notice" },
  @{ Source = ".\legal\accessibility\index.html"; Key = "legal/accessibility" }
)

foreach ($Route in $StaticRoutes) {
  Invoke-AwsText s3 cp $Route.Source "s3://$BucketName/$($Route.Key)" --content-type "text/html; charset=utf-8" --cache-control "no-store" | Out-Null
  Invoke-AwsText s3 cp $Route.Source "s3://$BucketName/$($Route.Key)/index.html" --content-type "text/html; charset=utf-8" --cache-control "no-store" | Out-Null
}

$RemovedStaticKeys = @(
  "contact",
  "contact/index.html"
)

foreach ($Key in $RemovedStaticKeys) {
  Invoke-AwsText s3 rm "s3://$BucketName/$Key" | Out-Null
}

Write-Step "Ensuring Lambda execution role"
$RoleArn = $null
try {
  $Role = Invoke-AwsJson iam get-role --role-name $RoleName
  $RoleArn = $Role.Role.Arn
} catch {
  $AssumeRolePath = Join-Path $env:TEMP "scottcapital-lambda-trust.json"
  Write-Utf8NoBom $AssumeRolePath @"
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "lambda.amazonaws.com"
      },
      "Action": "sts:AssumeRole"
    }
  ]
}
"@

  $Role = Invoke-AwsJson iam create-role --role-name $RoleName --assume-role-policy-document "file://$AssumeRolePath"
  $RoleArn = $Role.Role.Arn
  Invoke-AwsText iam attach-role-policy --role-name $RoleName --policy-arn arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole | Out-Null
  Start-Sleep -Seconds 12
}

Write-Step "Granting agent write access to site state"
$AgentS3PolicyPath = Join-Path $env:TEMP "scottcapital-agent-s3-policy.json"
Write-Utf8NoBom $AgentS3PolicyPath @"
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::$BucketName/$AgentStateKey"
    }
  ]
}
"@
Invoke-AwsText iam put-role-policy --role-name $RoleName --policy-name ScottCapitalAgentStateWriter --policy-document "file://$AgentS3PolicyPath" | Out-Null

Write-Step "Packaging and deploying Lambda quote API"
$ZipPath = Join-Path $env:TEMP "scottcapital-quotes.zip"
if (Test-Path $ZipPath) {
  Remove-Item -LiteralPath $ZipPath -Force
}
Compress-Archive -Path .\lambda\index.mjs -DestinationPath $ZipPath -Force

$QuoteEnvPath = Join-Path $env:TEMP "scottcapital-quotes-env.json"
Write-Utf8NoBom $QuoteEnvPath @"
{
  "Variables": {
    "CANDLES_EDGE_BASE_URL": "$CandlesEdgeBaseUrl"
  }
}
"@

$FunctionExists = $true
try {
  Invoke-AwsText lambda get-function --function-name $FunctionName --region $Region | Out-Null
} catch {
  $FunctionExists = $false
}

if ($FunctionExists) {
  Invoke-AwsText lambda update-function-code --function-name $FunctionName --zip-file "fileb://$ZipPath" --region $Region | Out-Null
  Invoke-AwsText lambda wait function-updated --function-name $FunctionName --region $Region | Out-Null
  Invoke-AwsText lambda update-function-configuration --function-name $FunctionName --runtime nodejs20.x --handler index.handler --timeout 10 --memory-size 256 --environment "file://$QuoteEnvPath" --region $Region | Out-Null
} else {
  Invoke-AwsText lambda create-function `
    --function-name $FunctionName `
    --runtime nodejs20.x `
    --role $RoleArn `
    --handler index.handler `
    --zip-file "fileb://$ZipPath" `
    --timeout 10 `
    --memory-size 256 `
    --architectures arm64 `
    --environment "file://$QuoteEnvPath" `
    --region $Region | Out-Null
}

Invoke-AwsText lambda wait function-updated --function-name $FunctionName --region $Region | Out-Null

$FunctionUrl = $null
try {
  $UrlConfig = Invoke-AwsJson lambda get-function-url-config --function-name $FunctionName --region $Region
  $FunctionUrl = $UrlConfig.FunctionUrl
} catch {
  $UrlConfig = Invoke-AwsJson lambda create-function-url-config --function-name $FunctionName --auth-type NONE --region $Region
  $FunctionUrl = $UrlConfig.FunctionUrl
}

try {
  Invoke-AwsText lambda add-permission `
    --function-name $FunctionName `
    --statement-id AllowFunctionUrlInvoke `
    --action lambda:InvokeFunctionUrl `
    --principal "*" `
    --function-url-auth-type NONE `
    --region $Region | Out-Null
} catch {
  Write-Host "Lambda Function URL permission already exists or is not required." -ForegroundColor DarkYellow
}

try {
  Invoke-AwsText lambda add-permission `
    --function-name $FunctionName `
    --statement-id AllowPublicFunctionUrlInvoke `
    --action lambda:InvokeFunction `
    --principal "*" `
    --invoked-via-function-url `
    --region $Region | Out-Null
} catch {
  Write-Host "Lambda Function invoke permission already exists or is not required." -ForegroundColor DarkYellow
}

$FunctionUrlDomain = ([uri]$FunctionUrl).Host

Write-Step "Packaging and deploying market intelligence runner"
$AgentZipPath = Join-Path $env:TEMP "scottcapital-agent-runner.zip"
if (Test-Path $AgentZipPath) {
  Remove-Item -LiteralPath $AgentZipPath -Force
}
Compress-Archive -Path .\agent\index.mjs -DestinationPath $AgentZipPath -Force

$AgentEnvPath = Join-Path $env:TEMP "scottcapital-agent-env.json"
Write-Utf8NoBom $AgentEnvPath @"
{
  "Variables": {
    "BUCKET_NAME": "$BucketName",
    "STATE_KEY": "$AgentStateKey",
    "CANDLES_EDGE_BASE_URL": "$CandlesEdgeBaseUrl"
  }
}
"@

$AgentFunctionExists = $true
try {
  Invoke-AwsText lambda get-function --function-name $AgentFunctionName --region $Region | Out-Null
} catch {
  $AgentFunctionExists = $false
}

if ($AgentFunctionExists) {
  Invoke-AwsText lambda update-function-code --function-name $AgentFunctionName --zip-file "fileb://$AgentZipPath" --region $Region | Out-Null
  Invoke-AwsText lambda wait function-updated --function-name $AgentFunctionName --region $Region | Out-Null
  Invoke-AwsText lambda update-function-configuration `
    --function-name $AgentFunctionName `
    --runtime nodejs20.x `
    --handler index.handler `
    --timeout 30 `
    --memory-size 256 `
    --environment "file://$AgentEnvPath" `
    --region $Region | Out-Null
} else {
  Invoke-AwsText lambda create-function `
    --function-name $AgentFunctionName `
    --runtime nodejs20.x `
    --role $RoleArn `
    --handler index.handler `
    --zip-file "fileb://$AgentZipPath" `
    --timeout 30 `
    --memory-size 256 `
    --architectures arm64 `
    --environment "file://$AgentEnvPath" `
    --region $Region | Out-Null
}

Invoke-AwsText lambda wait function-updated --function-name $AgentFunctionName --region $Region | Out-Null
$AgentFunctionArn = Invoke-AwsText lambda get-function --function-name $AgentFunctionName --region $Region --query "Configuration.FunctionArn" --output text

Write-Step "Scheduling market intelligence runner"
$AgentRuleArn = Invoke-AwsText events put-rule `
  --name $AgentRuleName `
  --schedule-expression "rate(15 minutes)" `
  --state ENABLED `
  --description "Runs Scott Capital market intelligence background cycle" `
  --region $Region `
  --query RuleArn `
  --output text

try {
  Invoke-AwsText lambda add-permission `
    --function-name $AgentFunctionName `
    --statement-id AllowEventBridgeInvokeScottCapitalAgent `
    --action lambda:InvokeFunction `
    --principal events.amazonaws.com `
    --source-arn $AgentRuleArn `
    --region $Region | Out-Null
} catch {
  Write-Host "Agent EventBridge permission already exists or is not required." -ForegroundColor DarkYellow
}

Invoke-AwsText events put-targets `
  --rule $AgentRuleName `
  --targets "Id=ScottCapitalAgent,Arn=$AgentFunctionArn" `
  --region $Region | Out-Null

Write-Step "Running market intelligence once now"
$AgentInvokeOutputPath = Join-Path $env:TEMP "scottcapital-agent-invoke.json"
Invoke-AwsText lambda invoke `
  --function-name $AgentFunctionName `
  --cli-binary-format raw-in-base64-out `
  --payload "{}" `
  --region $Region `
  $AgentInvokeOutputPath | Out-Null

Write-Step "Ensuring CloudFront origin access control"
$OacId = Invoke-AwsText cloudfront list-origin-access-controls --query "OriginAccessControlList.Items[?Name=='$OacName'].Id | [0]" --output text
if (-not (Test-AwsValue $OacId)) {
  $OacConfigPath = Join-Path $env:TEMP "scottcapital-oac.json"
  Write-Utf8NoBom $OacConfigPath @"
{
  "Name": "$OacName",
  "Description": "Scott Capital S3 origin access",
  "SigningProtocol": "sigv4",
  "SigningBehavior": "always",
  "OriginAccessControlOriginType": "s3"
}
"@
  $Oac = Invoke-AwsJson cloudfront create-origin-access-control --origin-access-control-config "file://$OacConfigPath"
  $OacId = $Oac.OriginAccessControl.Id
}

Write-Step "Ensuring CloudFront distribution"
$ExistingDistribution = Invoke-AwsJson cloudfront list-distributions --query "DistributionList.Items[?Comment=='$DistributionComment'] | [0]" --output json

if ($ExistingDistribution) {
  $DistributionId = $ExistingDistribution.Id
  $CloudFrontDomain = $ExistingDistribution.DomainName
} else {
  $DistributionConfigPath = Join-Path $env:TEMP "scottcapital-cloudfront.json"
  $CallerReference = "scottcapital-$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
  Write-Utf8NoBom $DistributionConfigPath @"
{
  "CallerReference": "$CallerReference",
  "Comment": "$DistributionComment",
  "Enabled": true,
  "DefaultRootObject": "index.html",
  "PriceClass": "PriceClass_100",
  "HttpVersion": "http2",
  "IsIPV6Enabled": true,
  "Origins": {
    "Quantity": 2,
    "Items": [
      {
        "Id": "s3-origin",
        "DomainName": "$BucketName.s3.$Region.amazonaws.com",
        "OriginAccessControlId": "$OacId",
        "S3OriginConfig": {
          "OriginAccessIdentity": ""
        }
      },
      {
        "Id": "lambda-quotes-origin",
        "DomainName": "$FunctionUrlDomain",
        "CustomOriginConfig": {
          "HTTPPort": 80,
          "HTTPSPort": 443,
          "OriginProtocolPolicy": "https-only",
          "OriginSslProtocols": {
            "Quantity": 1,
            "Items": ["TLSv1.2"]
          },
          "OriginReadTimeout": 30,
          "OriginKeepaliveTimeout": 5
        }
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-origin",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["GET", "HEAD"],
      "CachedMethods": {
        "Quantity": 2,
        "Items": ["GET", "HEAD"]
      }
    },
    "Compress": true,
    "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6",
    "TrustedSigners": {
      "Enabled": false,
      "Quantity": 0
    },
    "TrustedKeyGroups": {
      "Enabled": false,
      "Quantity": 0
    }
  },
  "CacheBehaviors": {
    "Quantity": 1,
    "Items": [
      {
        "PathPattern": "api/*",
        "TargetOriginId": "lambda-quotes-origin",
        "ViewerProtocolPolicy": "redirect-to-https",
        "AllowedMethods": {
          "Quantity": 3,
          "Items": ["GET", "HEAD", "OPTIONS"],
          "CachedMethods": {
            "Quantity": 2,
            "Items": ["GET", "HEAD"]
          }
        },
        "Compress": true,
        "CachePolicyId": "4135ea2d-6df8-44a3-9df3-4b5a84be39ad",
        "OriginRequestPolicyId": "b689b0a8-53d0-40ab-baf2-68738e2966ac",
        "TrustedSigners": {
          "Enabled": false,
          "Quantity": 0
        },
        "TrustedKeyGroups": {
          "Enabled": false,
          "Quantity": 0
        }
      }
    ]
  },
  "CustomErrorResponses": {
    "Quantity": 2,
    "Items": [
      {
        "ErrorCode": 403,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 10
      },
      {
        "ErrorCode": 404,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 10
      }
    ]
  },
  "Restrictions": {
    "GeoRestriction": {
      "RestrictionType": "none",
      "Quantity": 0
    }
  },
  "ViewerCertificate": {
    "CloudFrontDefaultCertificate": true
  }
}
"@

  $Distribution = Invoke-AwsJson cloudfront create-distribution --distribution-config "file://$DistributionConfigPath"
  $DistributionId = $Distribution.Distribution.Id
  $CloudFrontDomain = $Distribution.Distribution.DomainName
}

Write-Step "Granting CloudFront read access to S3"
$BucketPolicyPath = Join-Path $env:TEMP "scottcapital-bucket-policy.json"
Write-Utf8NoBom $BucketPolicyPath @"
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontServicePrincipalReadOnly",
      "Effect": "Allow",
      "Principal": {
        "Service": "cloudfront.amazonaws.com"
      },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::$BucketName/*",
      "Condition": {
        "StringEquals": {
          "AWS:SourceArn": "arn:aws:cloudfront::${AccountId}:distribution/${DistributionId}"
        }
      }
    }
  ]
}
"@
Invoke-AwsText s3api put-bucket-policy --bucket $BucketName --policy "file://$BucketPolicyPath" | Out-Null

try {
  Invoke-AwsText cloudfront create-invalidation --distribution-id $DistributionId --paths "/*" | Out-Null
} catch {
  Write-Host "CloudFront invalidation skipped." -ForegroundColor DarkYellow
}

Write-Step "Preparing Route 53 hosted zone and ACM certificate"
$HostedZone = Invoke-AwsJson route53 list-hosted-zones-by-name --dns-name $DomainName --max-items 1 --query "HostedZones[?Name=='$DomainName.'] | [0]" --output json
if (-not $HostedZone) {
  $HostedZone = Invoke-AwsJson route53 create-hosted-zone --name $DomainName --caller-reference "scottcapital-$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
  $HostedZoneId = $HostedZone.HostedZone.Id
} else {
  $HostedZoneId = $HostedZone.Id
}

$CertificateArn = Invoke-AwsText acm list-certificates --region us-east-1 --certificate-statuses PENDING_VALIDATION ISSUED --query "CertificateSummaryList[?DomainName=='$DomainName'].CertificateArn | [0]" --output text
if (-not (Test-AwsValue $CertificateArn)) {
  $CertificateArn = Invoke-AwsText acm request-certificate `
    --domain-name $DomainName `
    --subject-alternative-names $WwwDomain `
    --validation-method DNS `
    --region us-east-1 `
    --query CertificateArn `
    --output text
  Start-Sleep -Seconds 8
}

$Certificate = Invoke-AwsJson acm describe-certificate --certificate-arn $CertificateArn --region us-east-1
$ValidationChanges = @()
foreach ($Option in $Certificate.Certificate.DomainValidationOptions) {
  if ($Option.ResourceRecord) {
    $ValidationChanges += @{
      Action = "UPSERT"
      ResourceRecordSet = @{
        Name = $Option.ResourceRecord.Name
        Type = $Option.ResourceRecord.Type
        TTL = 300
        ResourceRecords = @(@{ Value = $Option.ResourceRecord.Value })
      }
    }
  }
}

if ($ValidationChanges.Count -gt 0) {
  $ValidationBatchPath = Join-Path $env:TEMP "scottcapital-validation-records.json"
  Write-Utf8NoBom $ValidationBatchPath (@{ Changes = $ValidationChanges } | ConvertTo-Json -Depth 10)
  Invoke-AwsText route53 change-resource-record-sets --hosted-zone-id $HostedZoneId --change-batch "file://$ValidationBatchPath" | Out-Null
}

$HostedZoneDetails = Invoke-AwsJson route53 get-hosted-zone --id $HostedZoneId
$NameServers = @($HostedZoneDetails.DelegationSet.NameServers)

$Output = [ordered]@{
  accountId = $AccountId
  region = $Region
  bucketName = $BucketName
  lambdaFunctionName = $FunctionName
  lambdaFunctionUrl = $FunctionUrl
  agentFunctionName = $AgentFunctionName
  agentScheduleRule = $AgentRuleName
  agentStateUrl = "https://$CloudFrontDomain/$AgentStateKey"
  candlesEdgeBaseUrlConfigured = Test-AwsValue $CandlesEdgeBaseUrl
  cloudFrontDistributionId = $DistributionId
  cloudFrontDomain = $CloudFrontDomain
  productionUrl = "https://$CloudFrontDomain"
  route53HostedZoneId = $HostedZoneId
  route53NameServers = $NameServers
  certificateArn = $CertificateArn
  certificateStatus = $Certificate.Certificate.Status
  customDomainStatus = "Update registrar nameservers to Route 53, wait for ACM validation, then attach certificate and aliases."
}

Write-Utf8NoBom $OutputPath ($Output | ConvertTo-Json -Depth 6)

Write-Step "Deployment outputs"
$Output | ConvertTo-Json -Depth 6
