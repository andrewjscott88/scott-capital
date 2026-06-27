import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const bucketName = process.env.BUCKET_NAME;
const stateKey = process.env.STATE_KEY || "agent-state.json";
const region = process.env.AWS_REGION || "us-east-1";
const s3 = new S3Client({ region });
const candlesEdgeBaseUrl = normalizeBaseUrl(process.env.CANDLES_EDGE_BASE_URL || "");

const book = {
  BTC: { name: "Bitcoin", type: "Crypto", weight: 16, reference: 80880, bear: 62000, base: 108000, bull: 135000, conviction: 88, risk: 72, watch: "ETF flows and liquidity impulse" },
  SOL: { name: "Solana", type: "Crypto", weight: 9, reference: 95.12, bear: 58, base: 132, bull: 185, conviction: 82, risk: 66, watch: "Network revenue and uptime stability" },
  TSLA: { name: "Tesla", type: "Equity", weight: 12, reference: 428.35, bear: 290, base: 475, bull: 620, conviction: 74, risk: 58, watch: "Autonomy milestones and margin trajectory" },
  MSTR: { name: "Strategy", type: "Equity", weight: 13, reference: 179.84, bear: 145, base: 340, bull: 520, conviction: 86, risk: 54, watch: "BTC NAV premium and capital-market access" },
  SLV: { name: "iShares Silver Trust", type: "Commodity Trust", weight: 9, reference: 70.11, bear: 52, base: 84, bull: 105, conviction: 80, risk: 62, watch: "Gold/silver ratio and industrial metals demand" },
  IAU: { name: "iShares Gold Trust", type: "Commodity Trust", weight: 10, reference: 89.25, bear: 76, base: 102, bull: 118, conviction: 78, risk: 74, watch: "Real yields, dollar trend, and central-bank demand" },
  VNQ: { name: "Vanguard Real Estate ETF", type: "ETF", weight: 8, reference: 96.39, bear: 84, base: 108, bull: 122, conviction: 70, risk: 64, watch: "Long rates, REIT spreads, and CRE credit stress" },
  NVDA: { name: "NVIDIA", type: "Equity", weight: 12, reference: 211.95, bear: 160, base: 270, bull: 340, conviction: 87, risk: 58, watch: "AI infrastructure demand and data center margin durability" },
  SPCX: { name: "SpaceX", type: "Equity", weight: 5, reference: 153, bear: 115, base: 175, bull: 225, conviction: 73, risk: 52, watch: "Float, lockups, launch cadence, and Starlink demand" },
  URNM: { name: "Sprott Uranium Miners ETF", type: "ETF", weight: 6, reference: 53.26, bear: 42, base: 66, bull: 84, conviction: 79, risk: 56, watch: "Uranium term price, utility contracting, and nuclear policy support" },
  COPX: { name: "Global X Copper Miners ETF", type: "ETF", weight: 6, reference: 76.48, bear: 60, base: 92, bull: 116, conviction: 76, risk: 58, watch: "Copper inventories, grid capex, and industrial demand" },
  TLT: { name: "iShares 20+ Year Treasury Bond ETF", type: "Treasury ETF / Hedge", direction: "Short", weight: 4, reference: 87.35, bear: 100, base: 82, bull: 72, conviction: 68, risk: 48, watch: "10-year and 30-year yields, real rates, and Treasury auction demand" }
};

const equitySymbols = Object.entries(book)
  .filter(([, position]) => position.type !== "Crypto")
  .map(([symbol]) => symbol);

async function fetchWithTimeout(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "ScottCapitalAgents/1.0" }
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

  const results = await Promise.allSettled(Object.keys(book).map(fetchCandlesEdgeQuote));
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
    quotes.BTC = quote("BTC", data.bitcoin.usd, data.bitcoin.usd_24h_change, "CoinGecko");
  }

  if (data.solana?.usd) {
    quotes.SOL = quote("SOL", data.solana.usd, data.solana.usd_24h_change, "CoinGecko");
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

    quotes[symbol] = quote(symbol, close, Number.isFinite(open) && open !== 0 ? ((close - open) / open) * 100 : null, "Stooq delayed quote");
  }

  return quotes;
}

async function fetchEquityQuotes() {
  const symbols = equitySymbols.map((symbol) => `${symbol.toLowerCase()}.us`).join(",");
  const url = `https://stooq.com/q/l/?s=${symbols}&f=sd2t2ohlcv&h&e=csv`;
  let quotes = {};

  try {
    const response = await fetchWithTimeout(url);
    quotes = parseStooqCsv(await response.text());
  } catch (error) {
    quotes = {};
  }

  const missingSymbols = equitySymbols.filter((symbol) => !quotes[symbol]);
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

  return quote(
    symbol,
    price,
    Number.isFinite(previousClose) && previousClose !== 0 ? ((price - previousClose) / previousClose) * 100 : null,
    "Yahoo Finance chart"
  );
}

function quote(symbol, price, changePct, source) {
  return {
    symbol,
    price: Number(price),
    changePct: Number.isFinite(Number(changePct)) ? Number(changePct) : null,
    source,
    stale: false
  };
}

async function gatherQuotes() {
  const results = await Promise.allSettled([fetchCryptoQuotes(), fetchEquityQuotes(), fetchCandlesEdgeQuotes()]);
  const liveQuotes = {};

  for (const result of results) {
    if (result.status === "fulfilled") {
      Object.assign(liveQuotes, result.value);
    }
  }

  return Object.fromEntries(
    Object.entries(book).map(([symbol, position]) => [
      symbol,
      liveQuotes[symbol] || {
        symbol,
        price: position.reference,
        changePct: null,
        source: "Scott Capital model reference",
        stale: true
      }
    ])
  );
}

function classifyPosition(symbol, position, quoteData) {
  const directionMultiplier = position.direction === "Short" ? -1 : 1;
  const targetGapPct = (((position.base - quoteData.price) / quoteData.price) * 100) * directionMultiplier;
  const bullGapPct = (((position.bull - quoteData.price) / quoteData.price) * 100) * directionMultiplier;
  const drawdownToBearPct = (((position.bear - quoteData.price) / quoteData.price) * 100) * directionMultiplier;
  const move = quoteData.changePct;
  const technical = buildTechnicalSetup(position, quoteData, targetGapPct);

  let signal = "Hold research cadence";
  let priority = "normal";
  let nextAction = `Monitor ${position.watch}.`;

  if (quoteData.stale) {
    signal = "Market feed review";
    priority = "watch";
    nextAction = "Confirm live market feed before taking portfolio action.";
  } else if (targetGapPct >= 35 && position.conviction >= 82) {
    signal = "Add-on research candidate";
    priority = "high";
    nextAction = "Prepare sizing memo and define invalidation level before adding risk.";
  } else if (targetGapPct <= -10) {
    signal = "Trim or hedge review";
    priority = "high";
    nextAction = "Review whether price has outrun base-case underwriting.";
  } else if (Number.isFinite(move) && Math.abs(move) >= 5) {
    signal = "Volatility review";
    priority = "watch";
    nextAction = "Check catalyst quality and confirm whether move changes target asymmetry.";
  } else if (position.risk < 60) {
    signal = "Risk map update";
    priority = "watch";
    nextAction = "Re-check downside path and exposure concentration.";
  }

  return {
    symbol,
    name: position.name,
    price: round(quoteData.price, 2),
    changePct: round(move, 2),
    targetGapPct: round(targetGapPct, 1),
    bullGapPct: round(bullGapPct, 1),
    drawdownToBearPct: round(drawdownToBearPct, 1),
    conviction: position.conviction,
    signal,
    priority,
    nextAction,
    technical,
    source: quoteData.source,
    stale: quoteData.stale
  };
}

function buildTechnicalSetup(position, quoteData, targetGapPct) {
  const price = quoteData.price;
  const supports = cleanLevels(quoteData.technical?.supports)
    .filter((level) => level < price)
    .sort((a, b) => b - a);
  const resistances = cleanLevels(quoteData.technical?.resistances)
    .filter((level) => level > price)
    .sort((a, b) => a - b);
  const support = supports[0] || position.bear;
  const resistance = resistances[0] || position.base;
  const technicalTarget = resistance > price ? resistance : position.base;
  const stopReference = Math.max(position.bear, support * 0.97);
  const move = quoteData.changePct;

  let trend = "Neutral-positive";
  if (Number.isFinite(move) && move >= 2) {
    trend = "Bullish impulse";
  } else if (Number.isFinite(move) && move <= -2) {
    trend = "Pullback watch";
  } else if (targetGapPct >= 25) {
    trend = "Constructive setup";
  } else if (targetGapPct < 0) {
    trend = "Extended vs base";
  }

  let posture = "Balanced";
  if (price <= support * 1.03) {
    posture = "Near support";
  } else if (resistance > price && price >= resistance * 0.97) {
    posture = "Testing resistance";
  } else if (targetGapPct < 0) {
    posture = "Above base target";
  }

  return {
    trend,
    posture,
    support: round(support, 2),
    resistance: round(resistance, 2),
    stopReference: round(stopReference, 2),
    technicalTarget: round(technicalTarget, 2),
    bearTarget: position.bear,
    baseTarget: position.base,
    bullTarget: position.bull,
    source: supports.length || resistances.length ? "Candles Edge levels" : "Scott Capital model levels"
  };
}

function buildActions(positionStates) {
  const priorities = { high: 0, watch: 1, normal: 2 };
  return Object.values(positionStates)
    .filter((state) => state.priority !== "normal")
    .sort((a, b) => priorities[a.priority] - priorities[b.priority] || b.targetGapPct - a.targetGapPct)
    .slice(0, 6)
    .map((state) => ({
      agent: "Research priorities",
      symbol: state.symbol,
      priority: state.priority,
      title: `${state.symbol}: ${state.signal}`,
      detail: state.nextAction
    }));
}

function buildAlerts(positionStates) {
  return Object.values(positionStates)
    .filter((state) => state.priority === "high" || state.stale || Math.abs(state.changePct || 0) >= 5)
    .slice(0, 6)
    .map((state) => ({
      agent: "Risk lens",
      symbol: state.symbol,
      severity: state.priority === "high" ? "high" : "watch",
      title: state.stale ? `${state.symbol} reference feed` : `${state.symbol} ${state.signal}`,
      detail: state.stale
        ? `${state.symbol} is using Scott Capital model reference data.`
        : `${state.targetGapPct}% to base target; ${state.drawdownToBearPct}% to bear case.`
    }));
}

function buildPortfolio(positionStates) {
  const weightedGap = Object.values(positionStates).reduce((total, state) => {
    return total + (state.targetGapPct * book[state.symbol].weight) / 100;
  }, 0);
  const highPriorityCount = Object.values(positionStates).filter((state) => state.priority === "high").length;
  const fallbackCount = Object.values(positionStates).filter((state) => state.stale).length;
  const posture = highPriorityCount >= 3 ? "Active review" : fallbackCount >= 3 ? "Data validation" : "Normal monitoring";

  return {
    posture,
    weightedBaseGapPct: round(weightedGap, 1),
    highPriorityCount,
    fallbackCount,
    summary:
      `${posture}: Eveningstar AI sees a weighted base-case gap of ${round(weightedGap, 1)}% across the book with ${highPriorityCount} high-priority intelligence item${highPriorityCount === 1 ? "" : "s"}.`
  };
}

function buildAgents(quotes, positionStates, actions, alerts) {
  const totalCount = Object.keys(book).length;
  const liveCount = Object.values(quotes).filter((item) => !item.stale).length;
  const candlesEdgeCount = Object.values(quotes).filter((item) => String(item.source || "").startsWith("Candles Edge")).length;
  const referenceCount = totalCount - liveCount;
  return [
    {
      name: "Market context",
      status: liveCount > 0 ? "complete" : "fallback",
      output: referenceCount
        ? `Resolved ${liveCount}/${totalCount} live market inputs; ${referenceCount} still use Scott Capital model references.`
        : `Resolved ${liveCount}/${totalCount} live market inputs; Candles Edge supplied ${candlesEdgeCount}.`
    },
    {
      name: "Risk lens",
      status: "complete",
      output: `${alerts.length} risk or volatility item${alerts.length === 1 ? "" : "s"} flagged for review.`
    },
    {
      name: "Research priorities",
      status: "complete",
      output: `${actions.length} intelligence item${actions.length === 1 ? "" : "s"} generated from target gaps, conviction, and risk scores.`
    },
    {
      name: "Site intelligence",
      status: bucketName ? "complete" : "local",
      output: bucketName ? `Published the latest Eveningstar AI read for the website to consume.` : "Generated the latest intelligence read locally without S3 publishing."
    }
  ];
}

function round(value, digits) {
  if (!Number.isFinite(value)) {
    return null;
  }
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

async function runInternalAgents() {
  const generatedAt = new Date().toISOString();
  const quotes = await gatherQuotes();
  const positions = Object.fromEntries(
    Object.entries(book).map(([symbol, position]) => [symbol, classifyPosition(symbol, position, quotes[symbol])])
  );
  const actions = buildActions(positions);
  const alerts = buildAlerts(positions);
  const portfolio = buildPortfolio(positions);
  const agents = buildAgents(quotes, positions, actions, alerts);

  return {
    version: 1,
    generatedAt,
    cycleId: `sc-${generatedAt.replace(/[-:.TZ]/g, "").slice(0, 12)}`,
    engine: "Eveningstar AI intelligence engine",
    externalLlm: false,
    dataSource: candlesEdgeBaseUrl ? "Candles Edge preferred" : "direct feeds preferred",
    candlesEdgeConnected: Boolean(candlesEdgeBaseUrl),
    portfolio,
    agents,
    actions,
    alerts,
    positions
  };
}

async function publishState(state) {
  if (!bucketName) {
    return;
  }

  await s3.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: stateKey,
      Body: JSON.stringify(state, null, 2),
      ContentType: "application/json; charset=utf-8",
      CacheControl: "no-store"
    })
  );
}

export async function handler() {
  const state = await runInternalAgents();
  await publishState(state);

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    body: JSON.stringify({ ok: true, generatedAt: state.generatedAt, actions: state.actions.length, alerts: state.alerts.length })
  };
}
