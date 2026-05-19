const positions = {
  BTC: {
    name: "Bitcoin",
    type: "Crypto",
    weight: 16,
    reference: 80880,
    bear: 62000,
    base: 108000,
    bull: 135000,
    conviction: 88,
    scores: { momentum: 86, fundamentals: 82, liquidity: 96, risk: 72, narrative: 93 },
    summary:
      "BTC is the monetary beta anchor of the book. The thesis is built around scarce supply, deep liquidity, institutional access, and renewed demand when financial conditions loosen.",
    whyNow:
      "The asset remains below its prior cycle peak while exchange-traded access, treasury adoption, and liquidity sensitivity keep the asymmetry attractive.",
    valuation:
      "Base target assumes partial retracement toward the prior cycle high, ETF flow normalization, and no full euphoria multiple.",
    catalysts: ["ETF flow acceleration", "Treasury allocation headlines", "Breakout above resistance", "Macro liquidity easing"],
    risks: ["Risk-off deleveraging", "Regulatory shock", "Miner distribution", "Higher real rates"],
    invalidation: "Sustained breakdown below the bear case with falling liquidity and no ETF demand response.",
    monitor: ["ETF net flows", "Real rates", "Exchange balances", "Long-term holder supply"],
    drivers: [
      { id: "liquidity", label: "Liquidity impulse", min: -20, max: 25, value: 8, unit: "%" },
      { id: "adoption", label: "Institutional adoption", min: -15, max: 30, value: 12, unit: "%" },
      { id: "stress", label: "Risk stress haircut", min: 0, max: 35, value: 8, unit: "%" }
    ]
  },
  SOL: {
    name: "Solana",
    type: "Crypto",
    weight: 9,
    reference: 95.12,
    bear: 58,
    base: 132,
    bull: 185,
    conviction: 82,
    scores: { momentum: 84, fundamentals: 78, liquidity: 80, risk: 66, narrative: 89 },
    summary:
      "SOL is the high-beta network exposure. The model favors Solana where throughput, consumer crypto, DeFi liquidity, and developer activity can convert into fee demand.",
    whyNow:
      "Solana remains one of the clearest liquid ways to express an application-led crypto recovery without moving too far down the liquidity curve.",
    valuation:
      "Base target assumes a recovery multiple below the prior all-time high and above the current consolidation range.",
    catalysts: ["Higher app revenue", "Stable uptime", "Consumer crypto adoption", "Broader alt risk appetite"],
    risks: ["Outages", "Validator concentration", "Token supply pressure", "L1 and L2 competition"],
    invalidation: "Network reliability or liquidity deteriorates while app revenue fails to confirm the recovery thesis.",
    monitor: ["Daily active addresses", "Fees and MEV", "DEX volume", "Validator health"],
    drivers: [
      { id: "activity", label: "Network activity", min: -25, max: 35, value: 14, unit: "%" },
      { id: "riskAppetite", label: "Alt risk appetite", min: -30, max: 40, value: 12, unit: "%" },
      { id: "supply", label: "Supply pressure haircut", min: 0, max: 35, value: 10, unit: "%" }
    ]
  },
  TSLA: {
    name: "Tesla",
    type: "Equity",
    weight: 12,
    reference: 428.35,
    bear: 290,
    base: 475,
    bull: 620,
    conviction: 74,
    scores: { momentum: 76, fundamentals: 70, liquidity: 88, risk: 58, narrative: 83 },
    summary:
      "TSLA is the large-cap optionality sleeve. Eveningstar AI separates the auto margin cycle from embedded expectations for energy storage, autonomy, robotaxi, and robotics.",
    whyNow:
      "The position keeps exposure to asymmetric AI and autonomy optionality while remaining liquid enough to resize quickly if execution misses.",
    valuation:
      "Base target carries a modest premium to the reference price while respecting valuation risk and the need for visible operating progress.",
    catalysts: ["Delivery stabilization", "Energy storage scale", "Autonomy milestones", "Software attach rates"],
    risks: ["Valuation compression", "Pricing pressure", "Execution delays", "Regulatory scrutiny"],
    invalidation: "Auto margins weaken while autonomy and energy catalysts fail to produce measurable progress.",
    monitor: ["Gross margin", "Deliveries", "Energy deployments", "FSD and robotaxi milestones"],
    drivers: [
      { id: "auto", label: "Auto margin recovery", min: -20, max: 25, value: 5, unit: "%" },
      { id: "ai", label: "Autonomy option value", min: -15, max: 45, value: 16, unit: "%" },
      { id: "multiple", label: "Multiple compression haircut", min: 0, max: 35, value: 12, unit: "%" }
    ]
  },
  MSTR: {
    name: "Strategy",
    type: "Equity",
    weight: 13,
    reference: 179.84,
    bear: 145,
    base: 340,
    bull: 520,
    conviction: 86,
    scores: { momentum: 88, fundamentals: 74, liquidity: 82, risk: 54, narrative: 96 },
    summary:
      "MSTR is levered BTC equity exposure with a separate capital-markets variable. The thesis depends on bitcoin NAV, financing access, issuance discipline, and premium behavior.",
    whyNow:
      "The stock can compound BTC upside through market structure and capital access, but the position requires active monitoring of premium and leverage.",
    valuation:
      "Base target assumes BTC-linked convexity remains investable and the equity retains a meaningful, but not euphoric, premium to bitcoin holdings.",
    catalysts: ["BTC appreciation", "Accretive capital raises", "Premium expansion", "Institutional demand for BTC treasury exposure"],
    risks: ["BTC drawdown", "Dilution", "Leverage sensitivity", "Premium compression"],
    invalidation: "BTC weakens while MSTR loses its equity premium or capital access becomes materially less favorable.",
    monitor: ["BTC per share", "NAV premium", "Convertible activity", "Equity issuance terms"],
    drivers: [
      { id: "btcBeta", label: "BTC sensitivity", min: -35, max: 55, value: 22, unit: "%" },
      { id: "premium", label: "NAV premium expansion", min: -30, max: 45, value: 18, unit: "%" },
      { id: "dilution", label: "Dilution/leverage haircut", min: 0, max: 40, value: 14, unit: "%" }
    ]
  },
  SLV: {
    name: "iShares Silver Trust",
    type: "Commodity Trust",
    weight: 9,
    reference: 70.11,
    bear: 52,
    base: 84,
    bull: 105,
    conviction: 80,
    scores: { momentum: 86, fundamentals: 76, liquidity: 84, risk: 62, narrative: 88 },
    summary:
      "SLV adds silver exposure with both monetary-metal and industrial-demand characteristics. The position gives the book inflation sensitivity without relying only on gold.",
    whyNow:
      "Silver has stronger cyclicality than gold and can respond sharply when industrial demand, monetary hedging, and retail participation align.",
    valuation:
      "Base target assumes silver holds a higher regime range while avoiding a full squeeze-style extension to the 52-week high.",
    catalysts: ["Industrial demand", "Gold/silver ratio compression", "Real-rate decline", "Physical supply tightness"],
    risks: ["Commodity volatility", "Dollar strength", "Industrial slowdown", "Trust premium/discount drift"],
    invalidation: "Silver loses momentum while real rates rise and industrial demand weakens.",
    monitor: ["Gold/silver ratio", "Real rates", "Trust premium/discount", "Industrial metals complex"],
    drivers: [
      { id: "metalsMomentum", label: "Metals momentum", min: -25, max: 35, value: 13, unit: "%" },
      { id: "industrialDemand", label: "Industrial demand", min: -20, max: 30, value: 9, unit: "%" },
      { id: "volatility", label: "Volatility haircut", min: 0, max: 35, value: 12, unit: "%" }
    ]
  },
  IAU: {
    name: "iShares Gold Trust",
    type: "Commodity Trust",
    weight: 10,
    reference: 89.25,
    bear: 76,
    base: 102,
    bull: 118,
    conviction: 78,
    scores: { momentum: 78, fundamentals: 82, liquidity: 88, risk: 74, narrative: 72 },
    summary:
      "IAU is the portfolio's defensive hard-asset ballast. It diversifies equity and crypto beta while preserving direct exposure to gold bullion price behavior.",
    whyNow:
      "Gold remains useful when inflation uncertainty, fiscal pressure, and geopolitical risk challenge confidence in nominal assets.",
    valuation:
      "Base target assumes gold remains bid as a reserve asset while upside is moderated by already-elevated spot levels.",
    catalysts: ["Central-bank demand", "Lower real yields", "Geopolitical risk", "Dollar weakness"],
    risks: ["Real-rate spike", "Dollar rally", "Risk-on rotation away from hedges", "Premium/discount drift"],
    invalidation: "Gold breaks down despite macro stress and real rates stop supporting the hedge thesis.",
    monitor: ["Real yields", "DXY", "Central-bank buying", "ETF flows"],
    drivers: [
      { id: "realYields", label: "Real-yield support", min: -20, max: 30, value: 8, unit: "%" },
      { id: "reserveDemand", label: "Reserve demand", min: -15, max: 25, value: 7, unit: "%" },
      { id: "hedgeFade", label: "Hedge fade haircut", min: 0, max: 30, value: 8, unit: "%" }
    ]
  },
  VNQ: {
    name: "Vanguard Real Estate ETF",
    type: "ETF",
    weight: 8,
    reference: 96.39,
    bear: 84,
    base: 108,
    bull: 122,
    conviction: 70,
    scores: { momentum: 72, fundamentals: 68, liquidity: 82, risk: 64, narrative: 62 },
    summary:
      "VNQ adds rate-sensitive real-asset equity exposure. It diversifies the book with REIT income, property replacement value, and a different macro response profile.",
    whyNow:
      "Real estate has been recovering with lower-rate expectations, stronger REIT balance sheets, and improving investor appetite for income exposure.",
    valuation:
      "Base target assumes moderate multiple support from lower yields plus income contribution, without pricing a full real estate melt-up.",
    catalysts: ["Lower long rates", "REIT earnings stability", "Dividend demand", "Commercial real estate sentiment repair"],
    risks: ["Higher yields", "CRE credit stress", "Office exposure headlines", "Weak property transactions"],
    invalidation: "Rates rise and REIT fundamentals weaken enough to offset the income and recovery thesis.",
    monitor: ["10-year Treasury yield", "REIT spreads", "Dividend yield", "CRE credit indicators"],
    drivers: [
      { id: "rateRelief", label: "Rate relief", min: -20, max: 25, value: 7, unit: "%" },
      { id: "incomeDemand", label: "Income demand", min: -10, max: 20, value: 5, unit: "%" },
      { id: "creStress", label: "CRE stress haircut", min: 0, max: 30, value: 9, unit: "%" }
    ]
  },
  NVDA: {
    name: "NVIDIA",
    type: "Equity",
    weight: 12,
    reference: 211.95,
    bear: 160,
    base: 270,
    bull: 340,
    conviction: 87,
    scores: { momentum: 88, fundamentals: 90, liquidity: 96, risk: 58, narrative: 94 },
    summary:
      "NVDA is the AI infrastructure core of the equity book. The thesis is anchored in accelerated compute demand, data center scale, software ecosystem lock-in, and exceptional operating leverage.",
    whyNow:
      "Hyperscale AI capex remains the clearest durable demand pool in technology, and NVIDIA continues to sit at the center of compute, networking, and platform adoption.",
    valuation:
      "Base target is near the current external one-year target area and assumes continued data center growth with some valuation discipline after a major rerating.",
    catalysts: ["Data center revenue growth", "Next-generation GPU cycle", "Networking attach", "Sovereign and enterprise AI demand"],
    risks: ["Valuation compression", "AI capex digestion", "Customer concentration", "Custom silicon competition"],
    invalidation: "AI infrastructure demand slows materially while margins or competitive position compress.",
    monitor: ["Data center revenue", "Gross margin", "Hyperscaler capex", "Backlog and supply commentary"],
    drivers: [
      { id: "datacenter", label: "Data center growth", min: -20, max: 45, value: 18, unit: "%" },
      { id: "platform", label: "Platform leverage", min: -10, max: 30, value: 11, unit: "%" },
      { id: "valuationRisk", label: "Valuation haircut", min: 0, max: 45, value: 17, unit: "%" }
    ]
  }
};

const plainEnglish = {
  BTC: {
    what: "Bitcoin is a digital asset designed to be scarce, portable, and independent of any single company.",
    whyOwn: "It gives the book direct exposure to digital scarcity and institutional crypto adoption.",
    watch: "ETF demand, real interest rates, exchange balances, and whether buyers defend major support.",
    changeMind: "The thesis weakens if liquidity dries up, ETF demand fades, or bitcoin breaks key support and cannot recover.",
    risk: "Can drop fast when investors cut risk."
  },
  SOL: {
    what: "Solana is a fast blockchain used for apps, trading, payments, and consumer crypto projects.",
    whyOwn: "It adds high-upside crypto network exposure beyond bitcoin.",
    watch: "Network usage, app revenue, outages, developer activity, and whether crypto risk appetite improves.",
    changeMind: "The thesis weakens if the network becomes unreliable or app activity fails to grow.",
    risk: "Higher upside, but higher volatility."
  },
  TSLA: {
    what: "Tesla is an electric vehicle, energy storage, and autonomy company.",
    whyOwn: "It gives the book exposure to autonomy, robotics, energy storage, and a large liquid technology stock.",
    watch: "Vehicle margins, deliveries, energy growth, and visible progress in autonomy.",
    changeMind: "The thesis weakens if margins fall while autonomy and energy catalysts fail to show progress.",
    risk: "Needs strong execution to justify the valuation."
  },
  MSTR: {
    what: "Strategy is a public company that effectively trades like leveraged bitcoin exposure.",
    whyOwn: "It can amplify bitcoin upside when capital markets and investor demand are favorable.",
    watch: "Bitcoin price, net asset value premium, debt, dilution, and capital raise terms.",
    changeMind: "The thesis weakens if bitcoin falls and the stock loses its premium to bitcoin holdings.",
    risk: "Moves harder than bitcoin in both directions."
  },
  SLV: {
    what: "SLV is a trust that tracks silver prices.",
    whyOwn: "It adds a metal with both inflation-hedge and industrial-demand characteristics.",
    watch: "Silver momentum, the gold/silver ratio, real rates, and industrial metals demand.",
    changeMind: "The thesis weakens if silver loses momentum while real rates rise and industrial demand cools.",
    risk: "Commodity prices can swing sharply."
  },
  IAU: {
    what: "IAU is a trust that tracks gold prices.",
    whyOwn: "It gives the book defensive hard-asset exposure when confidence in paper assets weakens.",
    watch: "Real yields, the dollar, central-bank buying, geopolitics, and gold ETF flows.",
    changeMind: "The thesis weakens if gold breaks down even while macro risk remains elevated.",
    risk: "A stronger dollar or higher real rates can pressure gold."
  },
  VNQ: {
    what: "VNQ is an ETF holding real estate investment trusts.",
    whyOwn: "It diversifies the book with property, income, and rate-sensitive real asset exposure.",
    watch: "Long-term interest rates, REIT spreads, dividends, and commercial real estate stress.",
    changeMind: "The thesis weakens if rates rise and real estate fundamentals deteriorate at the same time.",
    risk: "Sensitive to interest rates and property-market stress."
  },
  NVDA: {
    what: "NVIDIA sells the chips and systems powering much of modern AI infrastructure.",
    whyOwn: "It is the core AI infrastructure exposure in the equity book.",
    watch: "Data center revenue, margins, hyperscaler spending, supply, and custom chip competition.",
    changeMind: "The thesis weakens if AI infrastructure demand slows or margins compress materially.",
    risk: "Depends on continued AI spending."
  }
};

let quotes = {};
let quotesReady = false;
let agentState = null;
let activeMemo = "BTC";
let activeModel = "BTC";
let activeWorkspace = "pipeline";
let modelState = {};

const viewButtons = document.querySelectorAll("[data-view-target]");
const navButtons = document.querySelectorAll(".nav-button");
const views = document.querySelectorAll(".app-view");
const quoteGrid = document.querySelector("#quote-grid");
const positionGrid = document.querySelector("#position-grid");
const technicalGrid = document.querySelector("#technical-grid");
const terminalNav = document.querySelector("#terminal-nav");
const terminalDetail = document.querySelector("#terminal-detail");
const exposureBars = document.querySelector("#exposure-bars");
const modelSelect = document.querySelector("#model-select");
const modelControls = document.querySelector("#model-controls");
const modelOutput = document.querySelector("#model-output");
const quoteStatus = document.querySelector("[data-quote-status]");
const quoteTime = document.querySelector("[data-quote-time]");
const tickerTape = document.querySelector("[data-ticker-tape]");
const refreshQuotesButton = document.querySelector("[data-refresh-quotes]");
const workspaceButtons = document.querySelectorAll("[data-workspace-tab]");
const workspaceMain = document.querySelector("#workspace-main");
const agentHeroStatus = document.querySelector("[data-agent-hero-status]");
const agentStatus = document.querySelector("[data-agent-status]");
const agentPosture = document.querySelector("[data-agent-posture]");
const agentSummary = document.querySelector("[data-agent-summary]");
const agentUpdated = document.querySelector("[data-agent-updated]");
const agentRunList = document.querySelector("[data-agent-run-list]");
const agentActions = document.querySelector("[data-agent-actions]");
const agentAlerts = document.querySelector("[data-agent-alerts]");

const intelligenceLabels = {
  "Market Context Agent": "Market context",
  "Portfolio Risk Agent": "Risk lens",
  "Research Actions Agent": "Research priorities",
  "Site Publisher Agent": "Site intelligence"
};

function showView(targetId) {
  views.forEach((view) => {
    view.classList.toggle("active", view.id === targetId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.viewTarget === targetId);
  });

  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function money(value, compact = false) {
  const maximumFractionDigits = value >= 1000 ? 0 : 2;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits
  }).format(value);
}

function percent(value) {
  if (!Number.isFinite(value)) {
    return "n/a";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function text(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getQuote(symbol) {
  const position = positions[symbol];
  if (!quotesReady && !quotes[symbol]) {
    return {
      symbol,
      price: position.reference,
      changePct: null,
      source: "Loading market data",
      stale: false,
      loading: true
    };
  }

  return quotes[symbol] || {
    symbol,
    price: position.reference,
    changePct: null,
    source: "Model reference",
    stale: true
  };
}

function quotePriceLabel(quote) {
  return quote.loading ? "Loading" : money(quote.price);
}

function quoteChangeLabel(quote) {
  if (quote.loading) {
    return "syncing";
  }
  return Number.isFinite(quote.changePct) ? percent(quote.changePct) : "Model ref";
}

function quoteSourceLabel(quote) {
  if (quote.loading) {
    return "Loading market data";
  }
  return `${quote.source || "Market data"}${quote.stale ? " fallback" : ""}`;
}

function targetUpside(symbol) {
  const quote = getQuote(symbol);
  return ((positions[symbol].base - quote.price) / quote.price) * 100;
}

function targetRangePosition(value, position) {
  const range = position.bull - position.bear;
  if (!Number.isFinite(value) || range <= 0) {
    return 50;
  }
  return clamp(((value - position.bear) / range) * 100, 0, 100);
}

function renderTargetRange(symbol) {
  const position = positions[symbol];
  const quote = getQuote(symbol);
  const current = targetRangePosition(quote.price, position);
  const base = targetRangePosition(position.base, position);
  const currentLabel = quote.loading ? "Loading" : money(quote.price, true);
  return `
    <div class="plain-target-range" style="--current:${current}%; --base:${base}%">
      <div class="range-rail">
        <span class="range-marker current" aria-label="${symbol} current price"></span>
        <span class="range-marker base" aria-label="${symbol} base target"></span>
      </div>
      <div class="range-labels">
        <span>Bear ${money(position.bear, true)}</span>
        <span>Current ${currentLabel}</span>
        <span>Base ${money(position.base, true)}</span>
        <span>Bull ${money(position.bull, true)}</span>
      </div>
    </div>
  `;
}

function numberOr(value, fallback) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function cleanLevels(values) {
  if (!Array.isArray(values)) {
    return [];
  }
  return values.map(Number).filter((value) => Number.isFinite(value) && value > 0).slice(0, 3);
}

function buildFallbackTechnical(symbol) {
  const position = positions[symbol];
  const quote = getQuote(symbol);
  const upside = targetUpside(symbol);
  const move = quote.changePct;
  const supports = cleanLevels(quote.technical?.supports)
    .filter((level) => level < quote.price)
    .sort((a, b) => b - a);
  const resistances = cleanLevels(quote.technical?.resistances)
    .filter((level) => level > quote.price)
    .sort((a, b) => a - b);
  const support = supports[0] || position.bear;
  const resistance = resistances[0] || position.base;

  let trend = "Neutral-positive";
  if (Number.isFinite(move) && move >= 2) {
    trend = "Bullish impulse";
  } else if (Number.isFinite(move) && move <= -2) {
    trend = "Pullback watch";
  } else if (upside >= 25) {
    trend = "Constructive setup";
  } else if (upside < 0) {
    trend = "Extended vs base";
  }

  let posture = "Balanced";
  if (quote.price <= support * 1.03) {
    posture = "Near support";
  } else if (resistance > quote.price && quote.price >= resistance * 0.97) {
    posture = "Testing resistance";
  } else if (upside < 0) {
    posture = "Above base target";
  }

  return {
    trend,
    posture,
    support,
    resistance,
    stopReference: Math.max(position.bear, support * 0.97),
    technicalTarget: resistance > quote.price ? resistance : position.base,
    bearTarget: position.bear,
    baseTarget: position.base,
    bullTarget: position.bull,
    source: supports.length || resistances.length ? "Candles Edge levels" : "Scott Capital model levels"
  };
}

function getTechnical(symbol) {
  const fallback = buildFallbackTechnical(symbol);
  const technical = agentState?.positions?.[symbol]?.technical || {};
  return {
    trend: technical.trend || fallback.trend,
    posture: technical.posture || fallback.posture,
    support: numberOr(technical.support, fallback.support),
    resistance: numberOr(technical.resistance, fallback.resistance),
    stopReference: numberOr(technical.stopReference, fallback.stopReference),
    technicalTarget: numberOr(technical.technicalTarget, fallback.technicalTarget),
    bearTarget: numberOr(technical.bearTarget, fallback.bearTarget),
    baseTarget: numberOr(technical.baseTarget, fallback.baseTarget),
    bullTarget: numberOr(technical.bullTarget, fallback.bullTarget),
    source: technical.source || fallback.source
  };
}

function scoreClass(value) {
  if (value >= 84) return "strong";
  if (value >= 74) return "watch";
  return "caution";
}

function renderTickerTape() {
  tickerTape.innerHTML = Object.keys(positions)
    .map((symbol) => {
      const quote = getQuote(symbol);
      const change = quote.loading ? "syncing" : Number.isFinite(quote.changePct) ? percent(quote.changePct) : "model ref";
      const direction = Number.isFinite(quote.changePct) && quote.changePct < 0 ? "negative" : "positive";
      return `<span><b>${symbol}</b> ${quotePriceLabel(quote)} <em class="${direction}">${change}</em></span>`;
    })
    .join("");
}

function renderQuotes() {
  quoteGrid.innerHTML = Object.keys(positions)
    .map((symbol) => {
      const quote = getQuote(symbol);
      const position = positions[symbol];
      const agentPosition = agentState?.positions?.[symbol];
      const upside = targetUpside(symbol);
      const direction = Number.isFinite(quote.changePct) && quote.changePct < 0 ? "negative" : "positive";
      const targetGap = quote.loading ? "Target gap syncing" : `Target gap ${percent(upside)}`;
      return `
        <article class="quote-card reveal">
          <div class="quote-card-top">
            <div>
              <span>${symbol}</span>
              <h4>${position.name}</h4>
            </div>
            <strong class="${scoreClass(position.conviction)}">${position.conviction}</strong>
          </div>
          <div class="quote-price">${quotePriceLabel(quote)}</div>
          <div class="quote-meta">
            <span class="${direction}">${quoteChangeLabel(quote)}</span>
            <span>${targetGap}</span>
          </div>
          <div class="target-meter" aria-label="${symbol} target progress">
            <span style="width: ${Math.max(4, Math.min(100, (quote.price / position.base) * 100))}%"></span>
          </div>
          <small>${quoteSourceLabel(quote)}</small>
          ${agentPosition ? `<small class="agent-chip">${text(agentPosition.signal)}</small>` : ""}
        </article>
      `;
    })
    .join("");
}

function renderExposure() {
  const totalWeight = Object.values(positions).reduce((total, position) => total + position.weight, 0);
  const reserveWeight = Math.max(0, 100 - totalWeight);
  const positionRows = Object.entries(positions).map(([symbol, position]) => `
      <article>
        <div>
          <strong>${symbol}</strong>
          <span>${position.type} / ${position.weight}% weight</span>
        </div>
        <div class="bar"><span style="width: ${position.weight}%"></span></div>
      </article>
    `);
  const reserveRow = reserveWeight
    ? `
      <article>
        <div>
          <strong>Reserve</strong>
          <span>Cash / reserve / ${reserveWeight}% unallocated flexibility</span>
        </div>
        <div class="bar"><span style="width: ${reserveWeight}%"></span></div>
      </article>
    `
    : "";

  exposureBars.innerHTML = [...positionRows, reserveRow].join("");
}

function listItems(items) {
  return items.map((item) => `<li>${text(item)}</li>`).join("");
}

function average(values) {
  if (!values.length) {
    return 0;
  }
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function workspaceHeading(label, title, copy, actionLabel = "Open Live Book") {
  return `
    <div class="workspace-heading">
      <div>
        <p class="section-label">${text(label)}</p>
        <h2 id="research-title">${text(title)}</h2>
        ${copy ? `<p class="workspace-copy">${text(copy)}</p>` : ""}
      </div>
      ${actionLabel ? `<button class="small-action" type="button" data-view-target="positions">${text(actionLabel)}</button>` : ""}
    </div>
  `;
}

function renderPipelinePanel() {
  const symbols = Object.keys(positions);
  const averageConviction = Math.round(average(Object.values(positions).map((position) => position.conviction)));
  const liveCount = symbols.filter((symbol) => {
    const quote = getQuote(symbol);
    return !quote.stale && !quote.loading;
  }).length;

  return `
    ${workspaceHeading(
      "Research Workflow",
      "Eveningstar AI operating system.",
      "A plain-English view of how Scott Capital turns market inputs into position memos, price targets, and risk actions."
    )}
    <div class="workflow-grid">
      <article>
        <span>01</span>
        <h3>Ingest</h3>
        <p>Market data, Candles Edge levels, filings, thesis notes, and position changes enter one queue.</p>
      </article>
      <article>
        <span>02</span>
        <h3>Synthesize</h3>
        <p>Eveningstar AI separates each asset into drivers, catalysts, risks, and invalidation points.</p>
      </article>
      <article>
        <span>03</span>
        <h3>Score</h3>
        <p>Conviction is broken into momentum, fundamentals, liquidity, risk control, and narrative strength.</p>
      </article>
      <article>
        <span>04</span>
        <h3>Monitor</h3>
        <p>Quotes, technical levels, targets, and risk notes refresh as the book changes.</p>
      </article>
    </div>
    <div class="workspace-metrics" aria-label="Research workspace metrics">
      <article>
        <span>Coverage</span>
        <strong>${symbols.length}</strong>
        <small>Current positions tracked</small>
      </article>
      <article>
        <span>Average Conviction</span>
        <strong>${averageConviction}</strong>
        <small>Book score out of 100</small>
      </article>
      <article>
        <span>Live Feeds</span>
        <strong>${liveCount}/${symbols.length}</strong>
        <small>Assets using fresh quote context</small>
      </article>
    </div>
    <div class="deal-table" role="table" aria-label="Research monitoring table">
      <div class="table-row table-head" role="row">
        <span role="columnheader">Position</span>
        <span role="columnheader">Primary Watch Item</span>
        <span role="columnheader">Status</span>
        <span role="columnheader">Owner</span>
      </div>
      ${Object.entries(positions)
        .map(([symbol, position]) => {
          const signal = agentState?.positions?.[symbol]?.signal || "Active";
          const watchItem = plainEnglish[symbol]?.watch || position.monitor[0];
          return `
            <div class="table-row" role="row">
              <span role="cell"><strong>${symbol}</strong><small>${text(position.name)}</small></span>
              <span role="cell">${text(watchItem)}</span>
              <span role="cell">${text(signal)}</span>
              <span role="cell">SC</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderMemosPanel() {
  return `
    ${workspaceHeading(
      "Position Memos",
      "Every holding has a thesis, target range, and reason to change course.",
      "Use this desk to scan the book quickly, then open the full memo when a position needs deeper review."
    )}
    <div class="workspace-card-grid">
      ${Object.entries(positions)
        .map(([symbol, position]) => {
          const quote = getQuote(symbol);
          const plain = plainEnglish[symbol];
          return `
            <article class="workspace-card">
              <div class="workspace-card-top">
                <div>
                  <span>${symbol}</span>
                  <h3>${text(position.name)}</h3>
                </div>
                <strong class="${scoreClass(position.conviction)}">${position.conviction}</strong>
              </div>
              <p>${text(plain.what)}</p>
              <div class="workspace-facts">
                <div>
                  <span>Base Target</span>
                  <strong>${money(position.base)}</strong>
                </div>
                <div>
                  <span>Target Gap</span>
                  <strong>${quote.loading ? "Syncing" : percent(targetUpside(symbol))}</strong>
                </div>
              </div>
              <div class="workspace-note">
                <span>Why owned</span>
                <p>${text(plain.whyOwn)}</p>
              </div>
              <div class="workspace-note">
                <span>Main catalyst</span>
                <p>${text(position.catalysts[0])}</p>
              </div>
              <small>${text(quoteSourceLabel(quote))}</small>
              <button class="text-action" type="button" data-memo-symbol="${symbol}">Open memo</button>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function riskPosture(score) {
  if (score >= 70) {
    return "Contained";
  }
  if (score >= 60) {
    return "Elevated watch";
  }
  return "High volatility";
}

function renderRiskPanel() {
  const riskScores = Object.values(positions).map((position) => position.scores.risk);
  const averageRisk = Math.round(average(riskScores));
  const elevatedCount = riskScores.filter((score) => score < 62).length;

  return `
    ${workspaceHeading(
      "Risk Map",
      "What can hurt the book, in human terms.",
      "Risk here is not just downside. It is volatility, thesis breakpoints, crowded positioning, and the evidence that would force a rethink."
    )}
    <div class="workspace-metrics" aria-label="Risk map summary">
      <article>
        <span>Average Risk Control</span>
        <strong>${averageRisk}</strong>
        <small>Higher means cleaner risk setup</small>
      </article>
      <article>
        <span>Elevated Watches</span>
        <strong>${elevatedCount}</strong>
        <small>Positions requiring tighter monitoring</small>
      </article>
      <article>
        <span>Review Cadence</span>
        <strong>Daily</strong>
        <small>Eveningstar AI checks</small>
      </article>
    </div>
    <div class="workspace-card-grid risk-workspace-grid">
      ${Object.entries(positions)
        .map(([symbol, position]) => {
          const plain = plainEnglish[symbol];
          const riskScore = position.scores.risk;
          return `
            <article class="workspace-card risk-workspace-card">
              <div class="workspace-card-top">
                <div>
                  <span>${symbol}</span>
                  <h3>${text(position.name)}</h3>
                </div>
                <strong class="${scoreClass(riskScore)}">${riskScore}</strong>
              </div>
              <div class="risk-meter" aria-label="${symbol} risk control score">
                <span style="width:${riskScore}%"></span>
              </div>
              <p><strong>${riskPosture(riskScore)}:</strong> ${text(plain.risk)}</p>
              <div class="workspace-note">
                <span>What could go wrong</span>
                <ul>${listItems(position.risks.slice(0, 3))}</ul>
              </div>
              <div class="workspace-note">
                <span>Invalidation</span>
                <p>${text(position.invalidation)}</p>
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderDataRoomPanel() {
  const symbols = Object.keys(positions);
  const sources = Array.from(new Set(symbols.map((symbol) => quoteSourceLabel(getQuote(symbol)))));
  const stateUpdated = agentState?.generatedAt ? new Date(agentState.generatedAt).toLocaleString() : "Waiting for first cycle";

  return `
    ${workspaceHeading(
      "Data Room",
      "Where the site gets its information.",
      "Scott Capital uses its private Eveningstar AI engine and Scott-owned research rules. Candles Edge provides market context when available; no external LLM is making decisions for the site."
    )}
    <div class="data-room-grid">
      <article>
        <span>01</span>
        <h3>Candles Edge</h3>
        <p>Preferred source for live quote context, technical levels, and market structure inputs.</p>
      </article>
      <article>
        <span>02</span>
        <h3>Eveningstar AI</h3>
        <p>The intelligence engine converts live market inputs into clean signals, alerts, and memo updates.</p>
      </article>
      <article>
        <span>03</span>
        <h3>Scott Capital Model</h3>
        <p>Bear, base, and bull targets remain explicit scenario outputs for each asset in the book.</p>
      </article>
      <article>
        <span>04</span>
        <h3>Public Site</h3>
        <p>The website displays the latest approved research state in plain English for quick review.</p>
      </article>
    </div>
    <div class="workspace-metrics" aria-label="Data room status">
      <article>
        <span>AI State</span>
        <strong>${agentState?.generatedAt ? "Active" : "Pending"}</strong>
        <small>${text(stateUpdated)}</small>
      </article>
      <article>
        <span>Data Sources</span>
        <strong>${sources.length}</strong>
        <small>${text(sources.join(", "))}</small>
      </article>
      <article>
        <span>Decision Engine</span>
        <strong>Private</strong>
        <small>No external LLM dependency</small>
      </article>
    </div>
    <div class="deal-table data-room-table" role="table" aria-label="Position data sources">
      <div class="table-row table-head" role="row">
        <span role="columnheader">Position</span>
        <span role="columnheader">Displayed Data</span>
        <span role="columnheader">State</span>
        <span role="columnheader">Source</span>
      </div>
      ${symbols
        .map((symbol) => {
          const quote = getQuote(symbol);
          const technical = getTechnical(symbol);
          return `
            <div class="table-row" role="row">
              <span role="cell"><strong>${symbol}</strong><small>${text(positions[symbol].name)}</small></span>
              <span role="cell">Quote ${quotePriceLabel(quote)} / Support ${money(technical.support)} / Target ${money(technical.technicalTarget)}</span>
              <span role="cell">${quote.loading ? "Syncing" : quote.stale ? "Reference" : "Live"}</span>
              <span role="cell">${text(quote.loading ? "Loading market data" : quote.source || technical.source)}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderWorkspace() {
  if (!workspaceMain) {
    return;
  }

  workspaceButtons.forEach((button) => {
    const active = button.dataset.workspaceTab === activeWorkspace;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if (activeWorkspace === "memos") {
    workspaceMain.innerHTML = renderMemosPanel();
    return;
  }

  if (activeWorkspace === "risk") {
    workspaceMain.innerHTML = renderRiskPanel();
    return;
  }

  if (activeWorkspace === "data-room") {
    workspaceMain.innerHTML = renderDataRoomPanel();
    return;
  }

  workspaceMain.innerHTML = renderPipelinePanel();
}

function renderPositionCards() {
  positionGrid.innerHTML = Object.entries(positions)
    .map(([symbol, position]) => {
      const quote = getQuote(symbol);
      const upside = targetUpside(symbol);
      const plain = plainEnglish[symbol];
      const targetGap = quote.loading ? "Syncing" : percent(upside);
      return `
        <article class="position-card reveal" data-symbol="${symbol}">
          <div class="position-topline">
            <div>
              <span class="ticker">${symbol}</span>
              <h3>${position.name}</h3>
            </div>
            <button class="score-ring ${scoreClass(position.conviction)}" type="button" data-memo-symbol="${symbol}" style="--score:${position.conviction * 3.6}deg">
              <span>${position.conviction}</span>
            </button>
          </div>
          <div class="target-strip">
            <div>
              <span>Live / Ref</span>
              <strong>${quotePriceLabel(quote)}</strong>
            </div>
            <div>
              <span>Base Target</span>
              <strong>${money(position.base)}</strong>
            </div>
            <div>
              <span>Target Gap</span>
              <strong>${targetGap}</strong>
            </div>
          </div>
          <div class="scenario-row" aria-label="${position.name} scenarios">
            <span>Bear ${money(position.bear, true)}</span>
            <span>Base ${money(position.base, true)}</span>
            <span>Bull ${money(position.bull, true)}</span>
          </div>
          ${renderTargetRange(symbol)}
          <div class="plain-position-brief">
            <div>
              <span>What it is</span>
              <p>${text(plain.what)}</p>
            </div>
            <div>
              <span>Why we own it</span>
              <p>${text(plain.whyOwn)}</p>
            </div>
            <div>
              <span>What we watch</span>
              <p>${text(plain.watch)}</p>
            </div>
            <div>
              <span>What changes the mind</span>
              <p>${text(plain.changeMind)}</p>
            </div>
          </div>
          <div class="human-risk">
            <span>Risk in human terms</span>
            <strong>${text(plain.risk)}</strong>
          </div>
          <p>${position.summary}</p>
          <div class="mini-score-grid">
            ${Object.entries(position.scores)
              .map(([label, score]) => `<span><b>${score}</b>${label}</span>`)
              .join("")}
          </div>
          <button class="text-action" type="button" data-memo-symbol="${symbol}">Open memo</button>
        </article>
      `;
    })
    .join("");
}

function renderTechnicalGrid() {
  technicalGrid.innerHTML = Object.entries(positions)
    .map(([symbol, position]) => {
      const quote = getQuote(symbol);
      const technical = getTechnical(symbol);
      const targetGap = ((technical.technicalTarget - quote.price) / quote.price) * 100;
      const baseGap = targetUpside(symbol);
      const direction = Number.isFinite(quote.changePct) && quote.changePct < 0 ? "negative" : "positive";
      const targetGapCopy = quote.loading
        ? "Technical target is syncing with the latest market feed."
        : `Technical target implies ${percent(targetGap)} versus the latest price; base case implies ${percent(baseGap)}.`;
      return `
        <article class="technical-card reveal">
          <div class="technical-card-top">
            <div>
              <span>${symbol}</span>
              <h4>${position.name}</h4>
            </div>
            <strong class="${scoreClass(position.conviction)}">${position.conviction}</strong>
          </div>
          <div class="technical-price-row">
            <div>
              <span>Current price</span>
              <strong>${quotePriceLabel(quote)}</strong>
            </div>
            <div>
              <span>Session move</span>
              <strong class="${direction}">${quoteChangeLabel(quote)}</strong>
            </div>
          </div>
          <div class="technical-callout">
            <span>${text(technical.trend)}</span>
            <strong>${text(technical.posture)}</strong>
          </div>
          <div class="technical-levels" aria-label="${symbol} technical levels">
            <div>
              <span>Support</span>
              <strong>${money(technical.support)}</strong>
            </div>
            <div>
              <span>Resistance</span>
              <strong>${money(technical.resistance)}</strong>
            </div>
            <div>
              <span>Stop Ref</span>
              <strong>${money(technical.stopReference)}</strong>
            </div>
            <div>
              <span>Tech Target</span>
              <strong>${money(technical.technicalTarget)}</strong>
            </div>
          </div>
          <div class="technical-targets" aria-label="${symbol} price targets">
            <div>
              <span>Bear</span>
              <strong>${money(technical.bearTarget)}</strong>
            </div>
            <div>
              <span>Base</span>
              <strong>${money(technical.baseTarget)}</strong>
            </div>
            <div>
              <span>Bull</span>
              <strong>${money(technical.bullTarget)}</strong>
            </div>
          </div>
          <p>${targetGapCopy}</p>
          <small>${text(quote.loading ? "Loading market data" : technical.source)}</small>
        </article>
      `;
    })
    .join("");
}

function renderTerminalNav() {
  terminalNav.innerHTML = Object.entries(positions)
    .map(([symbol, position]) => `
      <button class="terminal-tab ${symbol === activeMemo ? "active" : ""}" type="button" data-terminal-symbol="${symbol}">
        <span>${symbol}</span>
        <strong>${position.name}</strong>
      </button>
    `)
    .join("");
}

function renderTerminalDetail() {
  const position = positions[activeMemo];
  const agentPosition = agentState?.positions?.[activeMemo];
  const technical = getTechnical(activeMemo);
  const plain = plainEnglish[activeMemo];
  terminalDetail.innerHTML = `
    <p class="section-label">Research Terminal</p>
    <div class="memo-heading">
      <div>
        <h3 id="terminal-title">${activeMemo} memo: ${position.name}</h3>
        <p>${position.summary}</p>
      </div>
      <strong class="memo-score ${scoreClass(position.conviction)}">${position.conviction}/100</strong>
    </div>
    <div class="memo-grid">
      <article>
        <span>Executive Summary</span>
        <p>${position.summary}</p>
      </article>
      <article>
        <span>Plain English</span>
        <p>${text(plain.what)} ${text(plain.whyOwn)} The main risk: ${text(plain.risk)}</p>
      </article>
      <article>
        <span>Latest Market Intelligence</span>
        <p>${
          agentPosition
            ? `${text(agentPosition.signal)}. ${text(agentPosition.nextAction)}`
            : "Eveningstar AI is waiting for the next market intelligence cycle."
        }</p>
      </article>
      <article>
        <span>Technical Analysis</span>
        <p>${text(technical.trend)} / ${text(technical.posture)}. Support sits near ${money(technical.support)}, resistance near ${money(technical.resistance)}, and the active technical target is ${money(technical.technicalTarget)}. Bear/base/bull targets remain ${money(technical.bearTarget)}, ${money(technical.baseTarget)}, and ${money(technical.bullTarget)}.</p>
      </article>
      <article>
        <span>What Could Change</span>
        <p>${text(plain.changeMind)}</p>
      </article>
      <article>
        <span>Why Now</span>
        <p>${position.whyNow}</p>
      </article>
      <article>
        <span>Valuation Framework</span>
        <p>${position.valuation}</p>
      </article>
      <article>
        <span>Invalidation Point</span>
        <p>${position.invalidation}</p>
      </article>
      <article>
        <span>Catalysts</span>
        <ul>${listItems(position.catalysts)}</ul>
      </article>
      <article>
        <span>Risks</span>
        <ul>${listItems(position.risks)}</ul>
      </article>
      <article>
        <span>Monitoring Checklist</span>
        <ul>${listItems(position.monitor)}</ul>
      </article>
      <article>
        <span>Conviction Score</span>
        <div class="score-breakdown">
          ${Object.entries(position.scores)
            .map(([label, score]) => `
              <div>
                <span>${label}</span>
                <div class="bar"><span style="width: ${score}%"></span></div>
                <strong>${score}</strong>
              </div>
            `)
            .join("")}
        </div>
      </article>
    </div>
  `;
}

function renderModelSelector() {
  modelSelect.innerHTML = Object.entries(positions)
    .map(([symbol, position]) => `<option value="${symbol}">${symbol} - ${position.name}</option>`)
    .join("");
  modelSelect.value = activeModel;
}

function currentModelValues(symbol) {
  if (!modelState[symbol]) {
    modelState[symbol] = Object.fromEntries(positions[symbol].drivers.map((driver) => [driver.id, driver.value]));
  }
  return modelState[symbol];
}

function calculateModelTarget(symbol) {
  const position = positions[symbol];
  const values = currentModelValues(symbol);
  const grossAdjustment = position.drivers.reduce((total, driver, index) => {
    const value = values[driver.id] || 0;
    return index === position.drivers.length - 1 ? total - value : total + value;
  }, 0);
  const target = position.base * (1 + grossAdjustment / 100);
  return Math.max(position.bear * 0.75, Math.min(position.bull * 1.25, target));
}

function renderModelLab() {
  const position = positions[activeModel];
  const values = currentModelValues(activeModel);
  const modeledTarget = calculateModelTarget(activeModel);
  const quote = getQuote(activeModel);
  const modeledUpside = ((modeledTarget - quote.price) / quote.price) * 100;

  modelControls.innerHTML = position.drivers
    .map((driver) => `
      <label class="range-control">
        <span>${driver.label}</span>
        <strong>${values[driver.id]}${driver.unit}</strong>
        <input
          type="range"
          min="${driver.min}"
          max="${driver.max}"
          value="${values[driver.id]}"
          step="1"
          data-driver="${driver.id}"
        >
      </label>
    `)
    .join("");

  modelOutput.innerHTML = `
    <span>Modeled Target</span>
    <strong>${money(modeledTarget)}</strong>
    <small>${quote.loading ? "Syncing current market price" : `${percent(modeledUpside)} versus current ${money(quote.price)}`}</small>
    <div class="scenario-ladder">
      <span>Bear ${money(position.bear)}</span>
      <span>Base ${money(position.base)}</span>
      <span>Bull ${money(position.bull)}</span>
    </div>
  `;
}

function renderAgentList(container, items, emptyLabel) {
  if (!container) {
    return;
  }

  if (!items?.length) {
    container.innerHTML = `<li><p>${emptyLabel}</p></li>`;
    return;
  }

  container.innerHTML = items
    .map((item) => `
      <li class="${text(item.priority || item.severity || "normal")}">
        <small>${text(item.symbol || publicIntelligenceLabel(item.agent) || "Market signal")}</small>
        <p><strong>${text(item.title || item.name)}</strong></p>
        <p>${text(item.detail || item.output)}</p>
      </li>
    `)
    .join("");
}

function publicIntelligenceLabel(name) {
  if (!name) {
    return "";
  }
  return intelligenceLabels[name] || String(name).replace(/\s+Agent$/i, "");
}

function renderAgentState() {
  const state = agentState;
  const portfolio = state?.portfolio;

  if (agentHeroStatus) {
    agentHeroStatus.textContent = portfolio?.posture
      ? `Eveningstar AI: ${portfolio.posture}`
      : "Eveningstar AI warming up";
  }

  if (agentStatus) {
    agentStatus.textContent = state?.generatedAt ? "Eveningstar AI engine active" : "Eveningstar AI warming up";
  }

  if (agentPosture) {
    agentPosture.textContent = portfolio?.posture || "Preparing";
  }

  if (agentSummary) {
    agentSummary.textContent =
      portfolio?.summary ||
      "Eveningstar AI is preparing the next market intelligence read across quotes, targets, technical levels, and risks.";
  }

  if (agentUpdated) {
    agentUpdated.textContent = state?.generatedAt
      ? `Updated ${new Date(state.generatedAt).toLocaleString()}`
      : "Not yet updated";
  }

  if (agentRunList) {
    agentRunList.innerHTML = (state?.agents?.length ? state.agents : [])
      .map((agent) => `
        <div class="agent-run-item">
          <span>${text(agent.status)}</span>
          <p><strong>${text(publicIntelligenceLabel(agent.name))}</strong></p>
          <p>${text(agent.output)}</p>
        </div>
      `)
      .join("") ||
      `<div class="agent-run-item"><span>Preparing</span><p>Eveningstar AI is building the next intelligence read.</p></div>`;
  }

  renderAgentList(agentActions, state?.actions, "No major market changes are currently flagged.");
  renderAgentList(agentAlerts, state?.alerts, "No major risk alerts are currently active.");
}

function renderAll() {
  renderTickerTape();
  renderQuotes();
  renderExposure();
  renderPositionCards();
  renderTechnicalGrid();
  renderTerminalNav();
  renderTerminalDetail();
  renderModelSelector();
  renderModelLab();
  renderAgentState();
  renderWorkspace();
}

async function loadQuotes() {
  quoteStatus.textContent = "Refreshing";
  quoteTime.textContent = "Fetching latest market data.";

  try {
    const response = await fetch("/api/quotes", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Quote API returned ${response.status}`);
    }
    const payload = await response.json();
    quotes = payload.quotes || {};
    quotesReady = true;
    quoteStatus.textContent = payload.live ? "Live quotes" : "Fallback quotes";
    quoteTime.textContent = `Updated ${new Date(payload.updatedAt).toLocaleString()}`;
  } catch (error) {
    quotes = {};
    quotesReady = true;
    quoteStatus.textContent = "Model references";
    quoteTime.textContent = "Live quote refresh failed; using stored scenario references.";
  }

  renderAll();
}

async function loadAgentState() {
  try {
    const response = await fetch(`/agent-state.json?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Agent state returned ${response.status}`);
    }
    agentState = await response.json();
  } catch (error) {
    agentState = null;
  }

  renderAll();
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.viewTarget));
});

workspaceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeWorkspace = button.dataset.workspaceTab || "pipeline";
    renderWorkspace();
    workspaceMain?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

refreshQuotesButton?.addEventListener("click", loadQuotes);

modelSelect?.addEventListener("change", () => {
  activeModel = modelSelect.value;
  renderModelLab();
});

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest(".small-action[data-view-target]");
  if (viewButton) {
    showView(viewButton.dataset.viewTarget);
    return;
  }

  const memoButton = event.target.closest("[data-memo-symbol]");
  if (memoButton) {
    activeMemo = memoButton.dataset.memoSymbol;
    showView("positions");
    renderTerminalNav();
    renderTerminalDetail();
    document.querySelector("#terminal-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const terminalButton = event.target.closest("[data-terminal-symbol]");
  if (terminalButton) {
    activeMemo = terminalButton.dataset.terminalSymbol;
    renderTerminalNav();
    renderTerminalDetail();
  }
});

document.addEventListener("input", (event) => {
  const input = event.target.closest("[data-driver]");
  if (!input) {
    return;
  }

  currentModelValues(activeModel)[input.dataset.driver] = Number(input.value);
  renderModelLab();
});

renderAll();
loadQuotes();
loadAgentState();
window.setInterval(loadAgentState, 60000);
