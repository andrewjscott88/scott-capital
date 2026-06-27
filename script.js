const positions = {
  BTC: {
    name: "Bitcoin",
    type: "Crypto",
    reference: 80880,
    bear: 62000,
    base: 108000,
    bull: 135000,
    conviction: 88,
    scores: { momentum: 86, fundamentals: 82, liquidity: 96, risk: 72, narrative: 93 },
    summary:
      "BTC is the monetary beta anchor of the book. The thesis is framed around scarce supply, liquidity, institutional access, and sensitivity to financial conditions.",
    whyNow:
      "The research case monitors whether exchange-traded access, treasury adoption, and liquidity conditions continue to support demand.",
    valuation:
      "Base case assumes constructive demand and liquidity without relying on a full euphoria multiple.",
    catalysts: ["ETF flow improvement", "Treasury allocation headlines", "Breakout above resistance", "Macro liquidity easing"],
    risks: ["Risk-off deleveraging", "Regulatory shock", "Miner distribution", "Higher real rates"],
    invalidation: "The thesis weakens if price breaks the bear case while liquidity and demand signals fail to respond.",
    monitor: ["ETF net flows", "Real rates", "Exchange balances", "Long-term holder supply"]
  },
  SOL: {
    name: "Solana",
    type: "Crypto",
    reference: 95.12,
    bear: 58,
    base: 132,
    bull: 185,
    conviction: 82,
    scores: { momentum: 84, fundamentals: 78, liquidity: 80, risk: 66, narrative: 89 },
    summary:
      "SOL is the high-beta network exposure. The thesis tracks whether application usage, fees, developer activity, and liquidity can support durable demand.",
    whyNow:
      "Solana remains a liquid way to monitor application-led crypto recovery without moving too far down the liquidity curve.",
    valuation:
      "Base case assumes a recovery range above current consolidation while remaining below prior-cycle extremes.",
    catalysts: ["Higher app revenue", "Stable uptime", "Consumer crypto adoption", "Broader alt risk appetite"],
    risks: ["Outages", "Validator concentration", "Token supply pressure", "L1 and L2 competition"],
    invalidation: "Network reliability or liquidity deterioration would weaken the setup if usage does not offset it.",
    monitor: ["Daily active addresses", "Fees and MEV", "DEX volume", "Validator health"]
  },
  TSLA: {
    name: "Tesla",
    type: "Equity",
    reference: 428.35,
    bear: 290,
    base: 475,
    bull: 620,
    conviction: 74,
    scores: { momentum: 76, fundamentals: 70, liquidity: 88, risk: 58, narrative: 83 },
    summary:
      "TSLA is a large-cap optionality sleeve. The work separates the auto margin cycle from longer-dated expectations around energy storage, autonomy, robotaxi, and robotics.",
    whyNow:
      "The position is monitored as liquid exposure to potential autonomy and energy optionality, with execution risk kept explicit.",
    valuation:
      "Base case carries limited upside from the reference price and requires visible operating progress.",
    catalysts: ["Delivery stabilization", "Energy storage scale", "Autonomy milestones", "Software attach rates"],
    risks: ["Valuation compression", "Pricing pressure", "Execution delays", "Regulatory scrutiny"],
    invalidation: "The thesis weakens if auto margins deteriorate while autonomy and energy progress remain insufficient.",
    monitor: ["Gross margin", "Deliveries", "Energy deployments", "FSD and robotaxi milestones"]
  },
  MSTR: {
    name: "Strategy",
    type: "Equity",
    reference: 179.84,
    bear: 145,
    base: 340,
    bull: 520,
    conviction: 86,
    scores: { momentum: 88, fundamentals: 74, liquidity: 82, risk: 54, narrative: 96 },
    summary:
      "MSTR is levered BTC equity exposure with a separate capital-markets variable. The thesis depends on bitcoin NAV, financing access, issuance discipline, and premium behavior.",
    whyNow:
      "The stock can amplify bitcoin-linked outcomes, so the position requires active monitoring of premium, leverage, and capital access.",
    valuation:
      "Base case assumes BTC-linked convexity remains investable and the equity retains a premium that is meaningful but not euphoric.",
    catalysts: ["BTC appreciation", "Accretive capital raises", "Premium expansion", "Institutional demand for BTC treasury exposure"],
    risks: ["BTC drawdown", "Dilution", "Leverage sensitivity", "Premium compression"],
    invalidation: "The thesis weakens if BTC falls while the equity premium or financing access deteriorates.",
    monitor: ["BTC per share", "NAV premium", "Convertible activity", "Equity issuance terms"]
  },
  SLV: {
    name: "iShares Silver Trust",
    type: "Commodity Trust",
    reference: 70.11,
    bear: 52,
    base: 84,
    bull: 105,
    conviction: 80,
    scores: { momentum: 86, fundamentals: 76, liquidity: 84, risk: 62, narrative: 88 },
    summary:
      "SLV adds silver exposure with both monetary-metal and industrial-demand characteristics. The sleeve is monitored as a hard-asset diversifier with high commodity volatility.",
    whyNow:
      "Silver can respond when industrial demand, monetary hedging, and investor participation align, but the path can be volatile.",
    valuation:
      "Base case assumes silver holds a higher regime range without relying on a squeeze-style extension.",
    catalysts: ["Industrial demand", "Gold/silver ratio compression", "Real-rate decline", "Physical supply tightness"],
    risks: ["Commodity volatility", "Dollar strength", "Industrial slowdown", "Trust premium/discount drift"],
    invalidation: "The thesis weakens if silver loses momentum while real rates rise and industrial demand softens.",
    monitor: ["Gold/silver ratio", "Real rates", "Trust premium/discount", "Industrial metals complex"]
  },
  IAU: {
    name: "iShares Gold Trust",
    type: "Commodity Trust",
    reference: 89.25,
    bear: 76,
    base: 102,
    bull: 118,
    conviction: 78,
    scores: { momentum: 78, fundamentals: 82, liquidity: 88, risk: 74, narrative: 72 },
    summary:
      "IAU is the book's defensive hard-asset ballast. It is used to monitor gold exposure as a potential diversifier against equity and crypto beta.",
    whyNow:
      "Gold can be useful when inflation uncertainty, fiscal pressure, or geopolitical risk challenges confidence in nominal assets.",
    valuation:
      "Base case assumes gold remains supported as a reserve asset while upside is moderated by already elevated spot levels.",
    catalysts: ["Central-bank demand", "Lower real yields", "Geopolitical risk", "Dollar weakness"],
    risks: ["Real-rate spike", "Dollar rally", "Risk-on rotation away from hedges", "Premium/discount drift"],
    invalidation: "The thesis weakens if gold breaks down despite macro stress and supportive real-rate conditions.",
    monitor: ["Real yields", "DXY", "Central-bank buying", "ETF flows"]
  },
  VNQ: {
    name: "Vanguard Real Estate ETF",
    type: "ETF",
    reference: 96.39,
    bear: 84,
    base: 108,
    bull: 122,
    conviction: 70,
    scores: { momentum: 72, fundamentals: 68, liquidity: 82, risk: 64, narrative: 62 },
    summary:
      "VNQ adds rate-sensitive real-asset equity exposure. It diversifies the book with REIT income, property exposure, and a different macro response profile.",
    whyNow:
      "The sleeve is monitored for rate sensitivity, REIT balance-sheet resilience, and investor appetite for income exposure.",
    valuation:
      "Base case assumes moderate support from lower yields and income contribution without pricing a full real estate melt-up.",
    catalysts: ["Lower long rates", "REIT earnings stability", "Dividend demand", "Commercial real estate sentiment repair"],
    risks: ["Higher yields", "CRE credit stress", "Office exposure headlines", "Weak property transactions"],
    invalidation: "The thesis weakens if rates rise while real estate fundamentals deteriorate.",
    monitor: ["10-year Treasury yield", "REIT spreads", "Dividend yield", "CRE credit indicators"]
  },
  NVDA: {
    name: "NVIDIA",
    type: "Equity",
    reference: 211.95,
    bear: 160,
    base: 270,
    bull: 340,
    conviction: 87,
    scores: { momentum: 88, fundamentals: 90, liquidity: 96, risk: 58, narrative: 94 },
    summary:
      "NVDA is the AI infrastructure core of the equity book. The thesis is monitored through accelerated compute demand, data center scale, software ecosystem depth, and operating leverage.",
    whyNow:
      "AI infrastructure demand remains a central monitoring variable, with NVIDIA positioned as a liquid public-market expression of that theme.",
    valuation:
      "Base case assumes continued data center growth with valuation discipline after a major rerating.",
    catalysts: ["Data center revenue growth", "Next-generation GPU cycle", "Networking attach", "Sovereign and enterprise AI demand"],
    risks: ["Valuation compression", "AI capex digestion", "Customer concentration", "Custom silicon competition"],
    invalidation: "The thesis weakens if AI infrastructure demand slows materially while margins or competitive position compress.",
    monitor: ["Data center revenue", "Gross margin", "Hyperscaler capex", "Backlog and supply commentary"]
  },
  SPCX: {
    name: "SpaceX",
    type: "Equity",
    reference: 153,
    bear: 115,
    base: 175,
    bull: 225,
    conviction: 73,
    scores: { momentum: 62, fundamentals: 76, liquidity: 74, risk: 52, narrative: 92 },
    summary:
      "SPCX adds public equity exposure to space infrastructure, launch, satellite connectivity, and defense-adjacent demand. The thesis is treated as early-stage public-market evidence, not a mature trading history.",
    whyNow:
      "The position is monitored as newly public space infrastructure optionality where market structure, float, index inclusion, and early analyst coverage can matter as much as operating evidence.",
    valuation:
      "Base case assumes the post-IPO valuation can stabilize while the market gets better evidence on revenue durability, margins, and long-term capital needs.",
    catalysts: ["Launch cadence", "Starlink demand", "Defense and government contracts", "Index inclusion and institutional coverage"],
    risks: ["Post-IPO volatility", "Valuation compression", "Insider supply", "Execution and capital intensity"],
    invalidation: "The thesis weakens if post-IPO supply pressure and valuation compression persist while operating evidence fails to improve.",
    monitor: ["Float and lockup schedule", "Launch cadence", "Starlink subscriber trends", "Government contract flow"]
  },
  URNM: {
    name: "Sprott Uranium Miners ETF",
    type: "ETF",
    reference: 53.26,
    bear: 42,
    base: 66,
    bull: 84,
    conviction: 79,
    scores: { momentum: 74, fundamentals: 84, liquidity: 70, risk: 56, narrative: 86 },
    summary:
      "URNM adds uranium miner exposure as a nuclear fuel and AI power-demand bottleneck sleeve. The thesis is tied to grid reliability, energy security, nuclear policy support, and long-cycle uranium supply constraints.",
    whyNow:
      "The book already owns AI demand through compute and optionality. URNM adds a second-order expression of the power system needed to support data centers and electrification.",
    valuation:
      "Base case assumes uranium equities can re-rate if contract pricing, nuclear policy, and utility demand remain supportive without requiring a near-term commodity squeeze.",
    catalysts: ["Nuclear supply-chain policy support", "Utility contracting", "Data-center power demand", "Uranium supply discipline"],
    risks: ["Miner volatility", "Policy delays", "Commodity pullback", "ETF concentration and liquidity risk"],
    invalidation: "The thesis weakens if nuclear policy support stalls, uranium contract pricing softens, or miners decouple negatively from the fuel-demand thesis.",
    monitor: ["Uranium term price", "Utility contracting", "Nuclear policy actions", "Miner cost inflation"]
  },
  COPX: {
    name: "Global X Copper Miners ETF",
    type: "ETF",
    reference: 76.48,
    bear: 60,
    base: 92,
    bull: 116,
    conviction: 76,
    scores: { momentum: 78, fundamentals: 80, liquidity: 76, risk: 58, narrative: 82 },
    summary:
      "COPX adds copper miner exposure as a grid, electrification, and data-center infrastructure sleeve. It is designed to complement AI and hard-asset exposure through the physical conductor layer.",
    whyNow:
      "AI, grid modernization, transmission, and electrification require physical materials. COPX adds exposure to that bottleneck without simply adding more megacap technology beta.",
    valuation:
      "Base case assumes copper miners participate if demand remains firm and supply stays constrained, while recognizing that miners can lag spot copper when costs or country risk rise.",
    catalysts: ["Grid modernization", "AI data-center buildout", "Copper supply deficits", "Industrial capex recovery"],
    risks: ["China slowdown", "Commodity cyclicality", "Cost inflation", "Mine disruption or jurisdiction risk"],
    invalidation: "The thesis weakens if copper demand disappoints, refined-market tightness fades, or miner margins compress despite constructive spot prices.",
    monitor: ["Copper spot and inventories", "China industrial demand", "Grid capex", "Miner margin commentary"]
  },
  TLT: {
    name: "iShares 20+ Year Treasury Bond ETF",
    type: "Treasury ETF / Hedge",
    direction: "Short",
    reference: 87.35,
    bear: 100,
    base: 82,
    bull: 72,
    conviction: 68,
    scores: { momentum: 60, fundamentals: 72, liquidity: 94, risk: 48, narrative: 66 },
    summary:
      "Short TLT is a duration hedge, not a growth short. The sleeve is intended to offset pressure from higher long rates, term-premium risk, and discount-rate sensitivity elsewhere in the book.",
    whyNow:
      "The book contains rate-sensitive real assets, growth equities, crypto beta, and speculative optionality. A short TLT hedge keeps that upside while reducing exposure to another duration shock.",
    valuation:
      "Base case assumes long rates stay elevated enough for TLT to remain under pressure; the bull case for the hedge is a further decline in long-duration Treasury prices.",
    catalysts: ["Higher term premium", "Sticky inflation", "Hawkish Fed repricing", "Weak long-bond demand"],
    risks: ["Growth slowdown", "Fast rate-cut pricing", "Flight-to-quality bid", "Deflationary shock"],
    invalidation: "The hedge weakens if the market shifts decisively toward lower long yields and TLT rallies through the bear case.",
    monitor: ["10-year and 30-year yields", "Real yields", "Fed path", "Treasury auction demand"]
  }
};

const plainEnglish = {
  BTC: {
    what: "Bitcoin is a digital asset designed to be scarce, portable, and independent of any single company.",
    whyOwn: "It gives the book direct exposure to digital scarcity and institutional crypto adoption.",
    changeMind: "The thesis weakens if liquidity dries up, ETF demand fades, or bitcoin breaks key support and cannot recover.",
    risk: "Can drop fast when investors cut risk."
  },
  SOL: {
    what: "Solana is a fast blockchain used for apps, trading, payments, and consumer crypto projects.",
    whyOwn: "It adds higher-upside crypto network exposure beyond bitcoin.",
    changeMind: "The thesis weakens if the network becomes unreliable or app activity fails to grow.",
    risk: "Higher upside, but higher volatility."
  },
  TSLA: {
    what: "Tesla is an electric vehicle, energy storage, and autonomy company.",
    whyOwn: "It gives the book exposure to autonomy, robotics, energy storage, and a large liquid technology stock.",
    changeMind: "The thesis weakens if margins fall while autonomy and energy catalysts fail to show progress.",
    risk: "Needs strong execution to justify the valuation."
  },
  MSTR: {
    what: "Strategy is a public company that effectively trades like leveraged bitcoin exposure.",
    whyOwn: "It can amplify bitcoin outcomes when capital markets and investor demand are favorable.",
    changeMind: "The thesis weakens if bitcoin falls and the stock loses its premium to bitcoin holdings.",
    risk: "Moves harder than bitcoin in both directions."
  },
  SLV: {
    what: "SLV is a trust that tracks silver prices.",
    whyOwn: "It adds a metal with both inflation-hedge and industrial-demand characteristics.",
    changeMind: "The thesis weakens if silver loses momentum while real rates rise and industrial demand cools.",
    risk: "Commodity prices can swing sharply."
  },
  IAU: {
    what: "IAU is a trust that tracks gold prices.",
    whyOwn: "It gives the book defensive hard-asset exposure when confidence in paper assets weakens.",
    changeMind: "The thesis weakens if gold breaks down even while macro risk remains elevated.",
    risk: "A stronger dollar or higher real rates can pressure gold."
  },
  VNQ: {
    what: "VNQ is an ETF holding real estate investment trusts.",
    whyOwn: "It diversifies the book with property, income, and rate-sensitive real asset exposure.",
    changeMind: "The thesis weakens if rates rise and real estate fundamentals deteriorate at the same time.",
    risk: "Sensitive to interest rates and property-market stress."
  },
  NVDA: {
    what: "NVIDIA sells chips and systems used in modern AI infrastructure.",
    whyOwn: "It is the core AI infrastructure exposure in the equity book.",
    changeMind: "The thesis weakens if AI infrastructure demand slows or margins compress materially.",
    risk: "Depends on continued AI spending."
  },
  SPCX: {
    what: "SPCX is the public equity ticker for SpaceX exposure.",
    whyOwn: "It adds space infrastructure, launch, satellite connectivity, and defense-adjacent optionality to the book.",
    changeMind: "The thesis weakens if post-IPO supply pressure, valuation compression, or execution risk overwhelms operating progress.",
    risk: "Newly public shares can be volatile while the market learns how to price the business."
  },
  URNM: {
    what: "URNM is an ETF focused on uranium miners and related nuclear-fuel companies.",
    whyOwn: "It adds exposure to the fuel side of nuclear power demand, energy security, and AI-related electricity needs.",
    changeMind: "The thesis weakens if policy support fades, contract pricing softens, or miners fail to reflect the uranium demand setup.",
    risk: "Uranium miners can be highly volatile and policy-sensitive."
  },
  COPX: {
    what: "COPX is an ETF holding copper-mining companies.",
    whyOwn: "It adds exposure to the copper and grid infrastructure needed for AI, power, and electrification buildout.",
    changeMind: "The thesis weakens if industrial demand slows, copper inventories rise, or miners lose margin power.",
    risk: "Copper miners are cyclical and can sell off hard in economic slowdowns."
  },
  TLT: {
    what: "TLT is an ETF of long-duration U.S. Treasury bonds; this book treats it as a short hedge sleeve.",
    whyOwn: "A short TLT position can help offset the book's sensitivity to higher long rates and duration pressure.",
    changeMind: "The hedge weakens if growth slows and long Treasury prices rally as markets price lower rates.",
    risk: "Short bond exposure can lose money quickly if yields fall."
  }
};

let quotes = {};
let activeMemo = "BTC";
let marketFeedFreshness = "snapshot";

const currentBook = window.ScottCapitalCurrentBook || {};
const currentBookPositions = currentBook.positions || {};
const currentBookExposure = currentBook.exposure || [];
const currentBookRiskBuckets = currentBook.riskBuckets || [];
const currentBookScenarioFramework = currentBook.scenarioFramework || [];
const researchArchive = window.ScottCapitalResearchArchive || [];
const SAVED_RESEARCH_TIMESTAMP = currentBook.lastUpdated || "May 19, 2026 research snapshot";
const SNAPSHOT_UNAVAILABLE_COPY = "Snapshot unavailable. Showing latest saved research state.";
const MARKET_FEED_UNAVAILABLE_COPY = "Market feed unavailable. Research view remains available.";
const freshnessLabels = {
  fresh: "Fresh",
  delayed: "Delayed",
  snapshot: "Snapshot",
  unavailable: "Unavailable"
};

const positionGrid = document.querySelector("#position-grid");
const terminalNav = document.querySelector("#terminal-nav");
const terminalDetail = document.querySelector("#terminal-detail");
const exposureBars = document.querySelector("#exposure-bars");
const riskBuckets = document.querySelector("#risk-buckets");
const scenarioFrameworkGrid = document.querySelector("#scenario-framework-grid");
const quoteStatus = document.querySelector("[data-quote-status]");
const quoteTime = document.querySelector("[data-quote-time]");
const tickerTape = document.querySelector("[data-ticker-tape]");
const researchArchiveList = document.querySelector("#research-archive-list");
const researchFilterButtons = document.querySelectorAll("[data-research-filter]");

function text(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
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
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function scoreClass(value) {
  if (value >= 85) {
    return "high";
  }
  if (value >= 72) {
    return "medium";
  }
  return "watch";
}

function normalizeFreshness(value) {
  const key = String(value || "").toLowerCase();
  return freshnessLabels[key] ? key : "snapshot";
}

function DataFreshnessBadge(value) {
  const state = normalizeFreshness(value);
  return `<span class="data-freshness-badge ${state}">${freshnessLabels[state]}</span>`;
}

function formatTimestamp(value, fallback = SAVED_RESEARCH_TIMESTAMP) {
  if (!value) {
    return fallback;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString();
}

function lastUpdatedLabel(value, fallback = SAVED_RESEARCH_TIMESTAMP) {
  return `Last updated: ${formatTimestamp(value, fallback)}`;
}

function quoteFreshness(quote) {
  if (!quote) {
    return "snapshot";
  }

  if (quote.freshness) {
    return normalizeFreshness(quote.freshness);
  }

  if (quote.stale) {
    return "snapshot";
  }

  if (String(quote.source || "").toLowerCase().includes("delayed")) {
    return "delayed";
  }

  return "fresh";
}

function quoteUpdatedAt(quote) {
  return quote?.updatedAt || quote?.technical?.updatedAt || SAVED_RESEARCH_TIMESTAMP;
}

function setMarketFreshness(state, updatedAt = SAVED_RESEARCH_TIMESTAMP) {
  marketFeedFreshness = normalizeFreshness(state);

  if (quoteStatus) {
    quoteStatus.innerHTML = DataFreshnessBadge(marketFeedFreshness);
  }

  if (quoteTime) {
    quoteTime.textContent =
      marketFeedFreshness === "unavailable"
        ? MARKET_FEED_UNAVAILABLE_COPY
        : lastUpdatedLabel(updatedAt);
  }
}

function getQuote(symbol) {
  const position = positions[symbol];
  const snapshot = {
    symbol,
    price: position.reference,
    changePct: null,
    source: "Latest saved research state",
    stale: true,
    freshness: "snapshot",
    updatedAt: SAVED_RESEARCH_TIMESTAMP
  };

  return quotes[symbol]
    ? { ...snapshot, ...quotes[symbol], freshness: quoteFreshness(quotes[symbol]), updatedAt: quoteUpdatedAt(quotes[symbol]) }
    : snapshot;
}

function quotePriceLabel(quote) {
  return Number.isFinite(quote.price) ? money(quote.price) : "Reference unavailable";
}

function quoteChangeLabel(quote) {
  return Number.isFinite(quote.changePct) ? percent(quote.changePct) : "Reference context";
}

function quoteSourceLabel(quote) {
  if (marketFeedFreshness === "unavailable" && quote.stale) {
    return MARKET_FEED_UNAVAILABLE_COPY;
  }

  return quote.source || "Latest saved research state";
}

function bookMeta(symbol) {
  const position = positions[symbol] || {};
  const plain = plainEnglish[symbol] || {};
  return {
    symbol,
    name: currentBookPositions[symbol]?.name || position.name || symbol,
    assetClass: currentBookPositions[symbol]?.assetClass || position.type || "Research asset",
    role: currentBookPositions[symbol]?.role || plain.whyOwn || "Research position",
    thesisSummary: currentBookPositions[symbol]?.thesisSummary || position.summary || plain.what || "",
    keyRisk: currentBookPositions[symbol]?.keyRisk || plain.risk || position.risks?.[0] || "",
    signalState: currentBookPositions[symbol]?.signalState || "Snapshot",
    memoHref: currentBookPositions[symbol]?.memoHref || `/positions#${symbol.toLowerCase()}-memo`
  };
}

function listItems(items) {
  return (items || []).map((item) => `<li>${text(item)}</li>`).join("");
}

function renderTickerTape() {
  if (!tickerTape) {
    return;
  }

  tickerTape.innerHTML = Object.keys(positions)
    .map((symbol) => {
      const quote = getQuote(symbol);
      const change = Number.isFinite(quote.changePct)
        ? quoteChangeLabel(quote)
        : positions[symbol]?.direction === "Short"
          ? "Short hedge"
          : freshnessLabels[quoteFreshness(quote)];
      const direction = Number.isFinite(quote.changePct) && quote.changePct < 0 ? "negative" : "positive";
      return `<span><b>${symbol}</b> ${quotePriceLabel(quote)} <em class="${direction}">${change}</em></span>`;
    })
    .join("");
}

function renderExposure() {
  if (!exposureBars) {
    return;
  }

  exposureBars.innerHTML = currentBookExposure
    .map((item) => `
      <article>
        <div>
          <strong>${text(item.label)}</strong>
          <span>~${text(item.value)}% / ${text(item.detail)}</span>
        </div>
        <div class="bar"><span style="width: ${clamp(Number(item.value) || 0, 0, 100)}%"></span></div>
      </article>
    `)
    .join("");
}

function renderRiskBuckets() {
  if (!riskBuckets) {
    return;
  }

  riskBuckets.innerHTML = currentBookRiskBuckets
    .map((bucket) => `
      <article>
        <span>${text(bucket.label)}</span>
        <strong>${text((bucket.positions || []).join(" / "))}</strong>
        <small>${text(bucket.summary)}</small>
      </article>
    `)
    .join("");
}

function renderScenarioFramework() {
  if (!scenarioFrameworkGrid) {
    return;
  }

  scenarioFrameworkGrid.innerHTML = currentBookScenarioFramework
    .map((item) => `
      <article>
        <span>${text(item.label)}</span>
        <p>${text(item.summary)}</p>
      </article>
    `)
    .join("");
}

function renderPositionCards() {
  if (!positionGrid) {
    return;
  }

  positionGrid.innerHTML = Object.keys(currentBookPositions)
    .filter((symbol) => positions[symbol])
    .map((symbol) => {
      const position = positions[symbol];
      const quote = getQuote(symbol);
      const meta = bookMeta(symbol);
      const freshness = quoteFreshness(quote);
      const isShort = position.direction === "Short" || meta.direction === "Short";
      const scenarioLabels = isShort
        ? { bear: "Bear (TLT up)", base: "Base", bull: "Bull (TLT down)" }
        : { bear: "Bear", base: "Base", bull: "Bull" };
      return `
        <article class="position-card current-book-card reveal" id="${symbol.toLowerCase()}-memo" data-symbol="${symbol}">
          <div class="position-topline">
            <div>
              <span class="ticker">${symbol}</span>
              <h3>${text(meta.name)}</h3>
              <small>${text(meta.assetClass)}</small>
            </div>
            <button
              class="score-ring ${scoreClass(position.conviction)}"
              type="button"
              data-memo-symbol="${symbol}"
              style="--score:${position.conviction * 3.6}deg"
              aria-label="Open ${symbol} memo. Conviction score ${position.conviction} out of 100"
            >
              <span>${position.conviction}</span>
            </button>
          </div>
          <div class="book-role">
            <span>Role in portfolio</span>
            <strong>${text(meta.role)}</strong>
          </div>
          <p>${text(meta.thesisSummary)}</p>
          <div class="target-strip">
            <div><span>${text(scenarioLabels.bear)}</span><strong>${money(position.bear)}</strong></div>
            <div><span>${text(scenarioLabels.base)}</span><strong>${money(position.base)}</strong></div>
            <div><span>${text(scenarioLabels.bull)}</span><strong>${money(position.bull)}</strong></div>
          </div>
          <div class="freshness-line">
            ${DataFreshnessBadge(freshness)}
            <span>${text(lastUpdatedLabel(quoteUpdatedAt(quote)))}</span>
          </div>
          <div class="current-book-fields">
            <div><span>Displayed price</span><strong>${quotePriceLabel(quote)}</strong></div>
            <div><span>Direction</span><strong>${text(isShort ? "Short hedge" : "Long research exposure")}</strong></div>
            <div><span>Eveningstar AI signal</span><strong>${text(meta.signalState)}</strong></div>
            <div><span>Key risk</span><strong>${text(meta.keyRisk)}</strong></div>
          </div>
          <a class="text-action" href="${text(meta.memoHref)}" data-memo-symbol="${symbol}">Open memo detail</a>
        </article>
      `;
    })
    .join("");
}

function renderTerminalNav() {
  if (!terminalNav) {
    return;
  }

  terminalNav.innerHTML = Object.entries(positions)
    .map(([symbol, position]) => `
      <button
        class="terminal-tab ${symbol === activeMemo ? "active" : ""}"
        type="button"
        data-terminal-symbol="${symbol}"
        aria-pressed="${symbol === activeMemo}"
        aria-label="View ${symbol} memo for ${text(position.name)}"
      >
        <span>${symbol}</span>
        <strong>${text(position.name)}</strong>
      </button>
    `)
    .join("");
}

function renderTerminalDetail() {
  if (!terminalDetail || !positions[activeMemo]) {
    return;
  }

  const position = positions[activeMemo];
  const plain = plainEnglish[activeMemo];
  const quote = getQuote(activeMemo);
  const freshness = quoteFreshness(quote);
  const isShort = position.direction === "Short";

  terminalDetail.innerHTML = `
    <p class="section-label">Research Terminal</p>
    <div class="memo-heading">
      <div>
        <h3 id="${activeMemo.toLowerCase()}-memo">${activeMemo} memo: ${text(position.name)}</h3>
        <p>${text(position.summary)}</p>
      </div>
      <strong class="memo-score ${scoreClass(position.conviction)}">${position.conviction}/100</strong>
    </div>
    <div class="memo-grid">
      <article><span>Executive Summary</span><p>${text(position.summary)}</p></article>
      <article><span>Position Direction</span><p>${text(isShort ? "Short hedge. Lower TLT prices are favorable for this sleeve; a TLT rally is the primary hedge risk." : "Long research exposure. Higher prices are favorable when thesis evidence remains intact.")}</p></article>
      <article><span>Plain English</span><p>${text(plain.what)} ${text(plain.whyOwn)} Main risk: ${text(plain.risk)}</p></article>
      <article>
        <span>Latest Market Intelligence</span>
        <p>${text(quoteSourceLabel(quote))}</p>
        <div class="freshness-line">${DataFreshnessBadge(freshness)}<span>${text(lastUpdatedLabel(quoteUpdatedAt(quote)))}</span></div>
      </article>
      <article><span>Why Now</span><p>${text(position.whyNow)}</p></article>
      <article><span>Valuation Framework</span><p>${text(position.valuation)}</p></article>
      <article><span>Invalidation Point</span><p>${text(position.invalidation)}</p></article>
      <article><span>Catalysts</span><ul>${listItems(position.catalysts)}</ul></article>
      <article><span>Risks</span><ul>${listItems(position.risks)}</ul></article>
      <article><span>Monitoring Checklist</span><ul>${listItems(position.monitor)}</ul></article>
      <article>
        <span>Conviction Score</span>
        <div class="score-breakdown">
          ${Object.entries(position.scores)
            .map(([label, score]) => `
              <div>
                <span>${text(label)}</span>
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

function formatResearchDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return String(value || "");
  }
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function renderResearchArchive(activeCategory = "All") {
  if (!researchArchiveList) {
    return;
  }

  const entries = researchArchive
    .filter((entry) => activeCategory === "All" || entry.category === activeCategory)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));

  researchArchiveList.innerHTML = entries.length
    ? entries
        .map((entry) => `
          <article class="research-archive-card">
            <div class="research-card-meta">
              <span>${text(entry.category)}</span>
              <time datetime="${text(entry.date)}">${text(formatResearchDate(entry.date))}</time>
            </div>
            <h2>${text(entry.title)}</h2>
            <div class="symbol-row" aria-label="Related symbols">
              ${(entry.symbols || []).map((symbol) => `<b>${text(symbol)}</b>`).join("")}
            </div>
            <p>${text(entry.summary)}</p>
            <small>${text(entry.readTime || "Read time unavailable")}</small>
            <a href="${text(entry.href)}">${text(entry.linkLabel || "Read full memo")}</a>
          </article>
        `)
        .join("")
    : `<article class="research-archive-card"><span>${text(activeCategory)}</span><h2>No notes in this category yet.</h2><p>New dated research notes will appear here as they are published.</p></article>`;
}

function renderAll() {
  renderTickerTape();
  renderExposure();
  renderRiskBuckets();
  renderScenarioFramework();
  renderPositionCards();
  renderTerminalNav();
  renderTerminalDetail();
  renderResearchArchive();
}

function hasMarketInterface() {
  return Boolean(tickerTape || quoteStatus || quoteTime || positionGrid || terminalDetail);
}

async function loadQuotes() {
  if (!hasMarketInterface()) {
    return;
  }

  setMarketFreshness("snapshot", SAVED_RESEARCH_TIMESTAMP);

  try {
    const response = await fetch("/api/quotes", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Quote API returned ${response.status}`);
    }

    const payload = await response.json();
    const updatedAt = payload.updatedAt || new Date().toISOString();
    quotes = Object.fromEntries(
      Object.entries(payload.quotes || {}).map(([symbol, quote]) => [
        symbol,
        {
          ...quote,
          updatedAt,
          freshness: quoteFreshness(quote)
        }
      ])
    );

    const states = Object.keys(positions).map((symbol) => quoteFreshness(getQuote(symbol)));
    const aggregateFreshness = !payload.live
      ? "snapshot"
      : states.includes("delayed")
        ? "delayed"
        : states.every((state) => state === "fresh")
          ? "fresh"
          : "snapshot";
    setMarketFreshness(aggregateFreshness, updatedAt);
  } catch (error) {
    quotes = {};
    setMarketFreshness("unavailable", SAVED_RESEARCH_TIMESTAMP);
  }

  renderTickerTape();
  renderPositionCards();
  renderTerminalDetail();
}

function memoFromHash() {
  const match = String(window.location.hash || "").match(/^#([a-z0-9]+)-memo$/i);
  return match ? match[1].toUpperCase() : "";
}

function memoHash(symbol) {
  return `#${String(symbol || "").toLowerCase()}-memo`;
}

function preferredScrollBehavior() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function scrollActiveMemo(behavior = preferredScrollBehavior()) {
  window.requestAnimationFrame(() => {
    document.getElementById(`${activeMemo.toLowerCase()}-memo`)?.scrollIntoView({
      behavior,
      block: "start"
    });
  });
}

function activateMemo(symbol, { updateHash = false, scroll = false, behavior } = {}) {
  const nextMemo = String(symbol || "").toUpperCase();
  if (!positions[nextMemo]) {
    return false;
  }

  activeMemo = nextMemo;
  renderTerminalNav();
  renderTerminalDetail();

  if (updateHash && window.location.hash !== memoHash(activeMemo)) {
    window.history.pushState(null, "", memoHash(activeMemo));
  }

  if (scroll) {
    scrollActiveMemo(behavior);
  }

  return true;
}

researchFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.researchFilter || "All";
    researchFilterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderResearchArchive(category);
  });
});

document.addEventListener("click", (event) => {
  const memoButton = event.target.closest("[data-memo-symbol]");
  if (memoButton) {
    event.preventDefault();
    activateMemo(memoButton.dataset.memoSymbol, { updateHash: true, scroll: true });
    return;
  }

  const terminalButton = event.target.closest("[data-terminal-symbol]");
  if (terminalButton) {
    activateMemo(terminalButton.dataset.terminalSymbol, { updateHash: true, scroll: true });
  }
});

const hashedMemo = memoFromHash();
if (positions[hashedMemo]) {
  activeMemo = hashedMemo;
}

renderAll();
loadQuotes();

if (positions[hashedMemo]) {
  scrollActiveMemo("auto");
}

window.addEventListener?.("hashchange", () => {
  activateMemo(memoFromHash(), { scroll: true });
});
