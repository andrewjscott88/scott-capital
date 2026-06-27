const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 3000);

const fallbackQuotes = {
  BTC: { symbol: "BTC", price: 80880, changePct: null, source: "Model reference", stale: true },
  SOL: { symbol: "SOL", price: 95.12, changePct: null, source: "Model reference", stale: true },
  TSLA: { symbol: "TSLA", price: 428.35, changePct: null, source: "Model reference", stale: true },
  MSTR: { symbol: "MSTR", price: 179.84, changePct: null, source: "Model reference", stale: true },
  SLV: { symbol: "SLV", price: 70.11, changePct: null, source: "Model reference", stale: true },
  IAU: { symbol: "IAU", price: 89.25, changePct: null, source: "Model reference", stale: true },
  VNQ: { symbol: "VNQ", price: 96.39, changePct: null, source: "Model reference", stale: true },
  NVDA: { symbol: "NVDA", price: 211.95, changePct: null, source: "Model reference", stale: true },
  SPCX: { symbol: "SPCX", price: 153, changePct: null, source: "Model reference", stale: true },
  URNM: { symbol: "URNM", price: 53.26, changePct: null, source: "Model reference", stale: true },
  COPX: { symbol: "COPX", price: 76.48, changePct: null, source: "Model reference", stale: true },
  TLT: { symbol: "TLT", price: 87.35, changePct: null, source: "Model reference", stale: true }
};

const equitySymbols = ["TSLA", "MSTR", "SLV", "IAU", "VNQ", "NVDA", "SPCX", "URNM", "COPX", "TLT"];
const candlesEdgeBaseUrl = normalizeBaseUrl(process.env.CANDLES_EDGE_BASE_URL || "");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

const publicFiles = new Set([
  "/index.html",
  "/styles.css",
  "/script.js",
  "/nav.js",
  "/data/current-book.js",
  "/data/research-archive.js",
  "/brand-logo.svg",
  "/favicon.svg",
  "/scott_capital.jpg",
  "/agent-state.json",
  "/robots.txt",
  "/sitemap.xml"
]);

const publicRoutes = new Map([
  ["/", "/index.html"],
  ["/about", "/about/index.html"],
  ["/approach", "/approach/index.html"],
  ["/positions", "/positions/index.html"],
  ["/research", "/research/index.html"],
  ["/research/bitcoin", "/research/bitcoin/index.html"],
  ["/research/solana", "/research/solana/index.html"],
  ["/research/tesla", "/research/tesla/index.html"],
  ["/research/mstr", "/research/mstr/index.html"],
  ["/research/precious-metals", "/research/precious-metals/index.html"],
  ["/research/portfolio-exposure-cash-reserve", "/research/portfolio-exposure-cash-reserve/index.html"],
  ["/research/nvidia", "/research/nvidia/index.html"],
  ["/eveningstar-ai", "/eveningstar-ai/index.html"],
  ["/methodology", "/methodology/index.html"],
  ["/legal", "/legal/index.html"],
  ["/legal/disclosures", "/legal/disclosures/index.html"],
  ["/legal/privacy", "/legal/privacy/index.html"],
  ["/legal/terms", "/legal/terms/index.html"],
  ["/legal/fraud-notice", "/legal/fraud-notice/index.html"],
  ["/legal/accessibility", "/legal/accessibility/index.html"]
]);

const structuredDataScriptHashes = [
  "'sha256-g0WZrMhnJHn3bLK7eTRChEaAOgLSpUB9Bl4alJ9eetU='",
  "'sha256-dAsVciy8uPo/CPnnWlE7q2GTNuG1aTVemR6m5QKaiic='",
  "'sha256-/6t+fgjPg6bF0hNB1dF4IVeafFScaiDIIiiIBguJ9/E='",
  "'sha256-WVNThpjhZ8hEWFC6ZjgIaF6Qnkam0OqC6AQjwbRGl+g='",
  "'sha256-JdsXlKpWcQDHdeIiHqtDWWWg2exGVs2iII2t2aWTgSk='",
  "'sha256-oJ7Of+hl4xCwP0caM3ikE6NCDneE/KkUil50X4+XzLs='",
  "'sha256-Jcn+/e7PjndForAMo4fxG4LWezkXIEHLvGOT2WLEwiQ='",
  "'sha256-FqnXBaAwrrugZjBW9J6Qoe7oApX+lmZXOnsJ2AmViK0='"
].join(" ");

const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":
    `default-src 'self'; script-src 'self' ${structuredDataScriptHashes}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'`
};

function writeHead(response, status, headers = {}) {
  response.writeHead(status, {
    ...securityHeaders,
    ...headers
  });
}

function sendJson(response, status, payload) {
  writeHead(response, status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

async function fetchWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "ScottCapital/1.0" }
    });
    if (!response.ok) {
      throw new Error(`${url} returned ${response.status}`);
    }
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeBaseUrl(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function isCryptoSymbol(symbol) {
  return symbol === "BTC" || symbol === "SOL";
}

function normalizeCandlesEdgeQuote(symbol, payload) {
  const raw = payload?.quote || payload;
  const price = Number(raw?.price);
  if (!Number.isFinite(price)) {
    return null;
  }

  return {
    symbol,
    price,
    changePct: Number.isFinite(Number(raw?.change_pct ?? raw?.changePct)) ? Number(raw.change_pct ?? raw.changePct) : null,
    source: `Candles Edge ${raw?.source || "internal"}`,
    technical: {
      supports: cleanLevels(raw?.supports),
      resistances: cleanLevels(raw?.resistances),
      updatedAt: raw?.updated_at || raw?.updatedAt || null
    },
    stale: false
  };
}

function cleanLevels(values) {
  if (!Array.isArray(values)) {
    return [];
  }
  return values.map(Number).filter((value) => Number.isFinite(value) && value > 0).slice(0, 3);
}

async function fetchCandlesEdgeQuote(symbol) {
  if (!candlesEdgeBaseUrl) {
    return null;
  }

  const path = isCryptoSymbol(symbol)
    ? `/api/public/quote?asset=${encodeURIComponent(symbol)}&venue=binance`
    : `/api/market/stock/quote?symbol=${encodeURIComponent(symbol)}`;
  const response = await fetchWithTimeout(`${candlesEdgeBaseUrl}${path}`);
  return normalizeCandlesEdgeQuote(symbol, await response.json());
}

async function fetchCandlesEdgeQuotes() {
  if (!candlesEdgeBaseUrl) {
    return {};
  }

  const results = await Promise.allSettled(Object.keys(fallbackQuotes).map(fetchCandlesEdgeQuote));
  const quotes = {};
  for (const result of results) {
    if (result.status === "fulfilled" && result.value) {
      quotes[result.value.symbol] = result.value;
    }
  }
  return quotes;
}

async function fetchCryptoQuotes() {
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,solana&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true";
  const response = await fetchWithTimeout(url);
  const data = await response.json();
  const quotes = {};

  if (data.bitcoin?.usd) {
    quotes.BTC = {
      symbol: "BTC",
      price: Number(data.bitcoin.usd),
      changePct: Number(data.bitcoin.usd_24h_change),
      marketCap: Number(data.bitcoin.usd_market_cap),
      volume: Number(data.bitcoin.usd_24h_vol),
      source: "CoinGecko",
      stale: false
    };
  }

  if (data.solana?.usd) {
    quotes.SOL = {
      symbol: "SOL",
      price: Number(data.solana.usd),
      changePct: Number(data.solana.usd_24h_change),
      marketCap: Number(data.solana.usd_market_cap),
      volume: Number(data.solana.usd_24h_vol),
      source: "CoinGecko",
      stale: false
    };
  }

  return quotes;
}

function parseStooqCsv(csv) {
  const [headerLine, ...lines] = csv.trim().split(/\r?\n/);
  const headers = headerLine.split(",");
  const quotes = {};

  for (const line of lines) {
    const values = line.split(",");
    const row = Object.fromEntries(headers.map((header, index) => [header, values[index]]));
    const symbol = row.Symbol?.replace(".US", "").toUpperCase();
    const close = Number(row.Close);
    const open = Number(row.Open);

    if (!symbol || !Number.isFinite(close)) {
      continue;
    }

    quotes[symbol] = {
      symbol,
      price: close,
      changePct: Number.isFinite(open) && open !== 0 ? ((close - open) / open) * 100 : null,
      source: "Stooq delayed quote",
      stale: false
    };
  }

  return quotes;
}

async function fetchEquityQuotes() {
  const url = `https://stooq.com/q/l/?s=${equitySymbols.map((symbol) => `${symbol.toLowerCase()}.us`).join(",")}&f=sd2t2ohlcv&h&e=csv`;
  let quotes = {};

  try {
    const response = await fetchWithTimeout(url);
    quotes = parseStooqCsv(await response.text());
  } catch (error) {
    quotes = {};
  }

  const missingSymbols = equitySymbols.filter((symbol) => !quotes[symbol]);
  if (missingSymbols.length === 0) {
    return quotes;
  }

  const yahooResults = await Promise.allSettled(missingSymbols.map(fetchYahooQuote));
  for (const result of yahooResults) {
    if (result.status === "fulfilled" && result.value) {
      quotes[result.value.symbol] = result.value;
    }
  }

  return quotes;
}

async function fetchYahooQuote(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?range=1d&interval=1m`;
  const response = await fetchWithTimeout(url);
  const data = await response.json();
  const result = data.chart?.result?.[0];
  const meta = result?.meta;

  if (!meta) {
    return null;
  }

  const price = Number(meta.regularMarketPrice || meta.previousClose);
  const previousClose = Number(meta.previousClose || meta.chartPreviousClose);
  if (!Number.isFinite(price)) {
    return null;
  }

  return {
    symbol,
    price,
    changePct: Number.isFinite(previousClose) && previousClose !== 0 ? ((price - previousClose) / previousClose) * 100 : null,
    source: "Yahoo Finance chart",
    stale: false
  };
}

async function getQuotes() {
  const results = await Promise.allSettled([fetchCryptoQuotes(), fetchEquityQuotes(), fetchCandlesEdgeQuotes()]);
  const liveQuotes = {};

  for (const result of results) {
    if (result.status === "fulfilled") {
      Object.assign(liveQuotes, result.value);
    }
  }

  return {
    updatedAt: new Date().toISOString(),
    live: Object.keys(liveQuotes).length > 0,
    quotes: {
      ...fallbackQuotes,
      ...liveQuotes
    }
  };
}

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const requestedPath = publicPath(url.pathname);

  if (!requestedPath) {
    writeHead(response, 400, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Bad request");
    return;
  }

  if (publicRoutes.has(requestedPath)) {
    await sendPublicFile(response, publicRoutes.get(requestedPath));
    return;
  }

  if (!publicFiles.has(requestedPath)) {
    if (url.pathname.startsWith("/api/")) {
      sendJson(response, 404, { error: "Not found" });
      return;
    }

    writeHead(response, 404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  await sendPublicFile(response, requestedPath);
}

function publicPath(pathname) {
  try {
    const decoded = decodeURIComponent(pathname);
    if (decoded.includes("\0")) {
      return null;
    }

    const normalized = path.posix.normalize(decoded);
    if (!normalized.startsWith("/") || normalized.startsWith("/..")) {
      return null;
    }

    if (normalized === "/") {
      return "/";
    }
    return normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
  } catch (error) {
    return null;
  }
}

async function sendPublicFile(response, publicFile) {
  const filePath = path.join(root, publicFile.slice(1));

  try {
    const file = await fs.readFile(filePath);
    const extension = path.extname(filePath);
    writeHead(response, 200, {
      "Content-Type": mimeTypes[extension] || "application/octet-stream",
      "Cache-Control": extension === ".html" ? "no-store" : "public, max-age=3600"
    });
    response.end(file);
  } catch (error) {
    writeHead(response, 404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.url.startsWith("/api/health")) {
      sendJson(response, 200, { ok: true, service: "scott-capital-web" });
      return;
    }

    if (request.url.startsWith("/api/quotes")) {
      sendJson(response, 200, await getQuotes());
      return;
    }

    await serveStatic(request, response);
  } catch (error) {
    sendJson(response, 500, { error: "Server error" });
  }
});

server.listen(port, () => {
  console.log(`Scott Capital listening on ${port}`);
});
