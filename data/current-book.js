window.ScottCapitalCurrentBook = {
  lastUpdated: "June 26, 2026 research snapshot",
  disclaimer:
    "Current book information is provided for general research context only and may be delayed, incomplete, or stale. It is not investment advice or a recommendation.",
  positions: {
    BTC: {
      symbol: "BTC",
      name: "Bitcoin",
      assetClass: "Crypto",
      role: "Monetary beta anchor",
      thesisSummary:
        "Direct exposure to digital scarcity, institutional access, and macro-liquidity sensitivity.",
      keyRisk: "Risk-off deleveraging or regulatory pressure can overwhelm the reserve-asset thesis.",
      signalState: "High conviction snapshot",
      memoHref: "/positions#btc-memo"
    },
    SOL: {
      symbol: "SOL",
      name: "Solana",
      assetClass: "Crypto",
      role: "High-beta network exposure",
      thesisSummary:
        "Application-led crypto recovery exposure tied to usage, fees, developer activity, and liquidity.",
      keyRisk: "Network reliability, supply pressure, or weaker app revenue can invalidate the setup.",
      signalState: "Constructive snapshot",
      memoHref: "/positions#sol-memo"
    },
    TSLA: {
      symbol: "TSLA",
      name: "Tesla",
      assetClass: "Public Equity",
      role: "Autonomy and operating optionality",
      thesisSummary:
        "Liquid large-cap exposure to auto margin recovery, energy storage, autonomy, robotaxi, and robotics.",
      keyRisk: "Valuation compression or execution misses can outweigh optionality.",
      signalState: "Active watch snapshot",
      memoHref: "/positions#tsla-memo"
    },
    MSTR: {
      symbol: "MSTR",
      name: "Strategy",
      assetClass: "Public Equity",
      role: "Levered bitcoin treasury beta",
      thesisSummary:
        "Capital-markets-sensitive bitcoin equity exposure driven by BTC price, NAV premium, financing access, and issuance discipline.",
      keyRisk: "BTC drawdowns, dilution, leverage, or premium compression can move the equity sharply.",
      signalState: "High conviction snapshot",
      memoHref: "/positions#mstr-memo"
    },
    SLV: {
      symbol: "SLV",
      name: "iShares Silver Trust",
      assetClass: "Commodity Trust",
      role: "Silver hedge and industrial optionality",
      thesisSummary:
        "Hard-asset exposure with both monetary-metal and industrial-demand characteristics.",
      keyRisk: "Dollar strength, industrial weakness, or commodity volatility can pressure silver.",
      signalState: "Constructive snapshot",
      memoHref: "/positions#slv-memo"
    },
    IAU: {
      symbol: "IAU",
      name: "iShares Gold Trust",
      assetClass: "Commodity Trust",
      role: "Defensive hard-asset ballast",
      thesisSummary:
        "Gold exposure intended to diversify equity and crypto beta while retaining reserve-asset sensitivity.",
      keyRisk: "A stronger dollar or higher real rates can weaken the hedge.",
      signalState: "Constructive snapshot",
      memoHref: "/positions#iau-memo"
    },
    VNQ: {
      symbol: "VNQ",
      name: "Vanguard Real Estate ETF",
      assetClass: "ETF",
      role: "Rate-sensitive real asset sleeve",
      thesisSummary:
        "REIT exposure that adds property, income, and a different macro response profile to the book.",
      keyRisk: "Higher yields, CRE credit stress, or weaker property fundamentals can pressure the sleeve.",
      signalState: "Watchlist snapshot",
      memoHref: "/positions#vnq-memo"
    },
    NVDA: {
      symbol: "NVDA",
      name: "NVIDIA",
      assetClass: "Public Equity",
      role: "Core AI infrastructure exposure",
      thesisSummary:
        "Public-market exposure to accelerated compute demand, data-center scale, software ecosystem depth, and operating leverage.",
      keyRisk: "AI capex digestion, valuation compression, or custom silicon competition can reduce asymmetry.",
      signalState: "High conviction snapshot",
      memoHref: "/positions#nvda-memo"
    },
    SPCX: {
      symbol: "SPCX",
      name: "SpaceX",
      assetClass: "Public Equity",
      role: "Space infrastructure and post-IPO optionality",
      thesisSummary:
        "Public-market exposure to launch, satellite connectivity, defense, and space infrastructure themes with explicit post-IPO volatility risk.",
      keyRisk: "Valuation compression, limited post-IPO trading history, insider supply, or execution risk can overwhelm the long-term space infrastructure thesis.",
      signalState: "New position snapshot",
      memoHref: "/positions#spcx-memo"
    },
    URNM: {
      symbol: "URNM",
      name: "Sprott Uranium Miners ETF",
      assetClass: "ETF",
      role: "Nuclear fuel and AI power demand bottleneck",
      thesisSummary:
        "Long exposure to uranium miners as a focused way to monitor nuclear fuel, energy security, data-center power demand, and grid-reliability bottlenecks.",
      keyRisk: "Uranium equities are volatile and depend on policy follow-through, contract pricing, supply discipline, and risk appetite for miners.",
      signalState: "New position snapshot",
      memoHref: "/positions#urnm-memo"
    },
    COPX: {
      symbol: "COPX",
      name: "Global X Copper Miners ETF",
      assetClass: "ETF",
      role: "Copper, grid, and electrification infrastructure",
      thesisSummary:
        "Long exposure to copper miners as a physical-infrastructure complement to AI, data-center power demand, grid modernization, and electrification themes.",
      keyRisk: "Copper miners can fall sharply if industrial demand weakens, China slows, costs rise, or AI/grid demand disappoints.",
      signalState: "New position snapshot",
      memoHref: "/positions#copx-memo"
    },
    TLT: {
      symbol: "TLT",
      name: "iShares 20+ Year Treasury Bond ETF",
      assetClass: "Treasury ETF / Hedge",
      role: "Short duration hedge",
      direction: "Short",
      thesisSummary:
        "Short exposure used as a liquid hedge against long-duration rate risk and term-premium pressure embedded in growth, crypto, and rate-sensitive real-asset sleeves.",
      keyRisk: "The hedge can lose money if growth weakens, inflation pressure fades, or Treasury yields fall quickly as markets price rate cuts.",
      signalState: "New hedge snapshot",
      memoHref: "/positions#tlt-memo"
    }
  },
  exposure: [
    { label: "Crypto", value: 23, detail: "BTC and SOL direct crypto exposure." },
    { label: "Metals", value: 16, detail: "SLV and IAU hard-asset hedges." },
    { label: "Public Equities", value: 34, detail: "TSLA, MSTR, NVDA, and SPCX equity optionality." },
    { label: "Infrastructure / Materials", value: 14, detail: "URNM and COPX physical bottleneck exposure." },
    { label: "Real Assets", value: 7, detail: "VNQ real-estate exposure." },
    { label: "Duration Hedge", value: 4, detail: "Short TLT hedge against long-rate pressure." },
    { label: "Cash / Reserve", value: 2, detail: "Displayed reserve flexibility." }
  ],
  riskBuckets: [
    {
      label: "High beta",
      positions: ["SOL", "MSTR", "TSLA", "SPCX", "URNM"],
      summary: "Higher-volatility sleeves where price can move faster than thesis evidence."
    },
    {
      label: "Macro liquidity",
      positions: ["BTC", "SOL", "MSTR"],
      summary: "Assets most sensitive to risk appetite, real rates, and crypto-market liquidity."
    },
    {
      label: "Hard assets",
      positions: ["SLV", "IAU", "URNM", "COPX"],
      summary: "Metal and mining exposures that can diversify nominal-asset risk but remain cyclical and dollar sensitive."
    },
    {
      label: "Equity execution",
      positions: ["TSLA", "NVDA", "SPCX", "VNQ"],
      summary: "Public equities where operating execution, valuation, or rate sensitivity can change the setup."
    },
    {
      label: "Post-IPO / supply",
      positions: ["SPCX"],
      summary: "Newly public equity exposure where float, lockups, coverage, and valuation resets require close monitoring."
    },
    {
      label: "Duration hedge",
      positions: ["TLT"],
      summary: "Short Treasury-duration exposure used to offset rate and term-premium pressure elsewhere in the book."
    }
  ],
  scenarioFramework: [
    {
      label: "Bear",
      summary: "Stress path used to define downside, invalidation pressure, and risk-control posture."
    },
    {
      label: "Base",
      summary: "Research case used for the central target, assuming thesis evidence develops without euphoria."
    },
    {
      label: "Bull",
      summary: "Upside case used to frame asymmetry if catalysts, liquidity, and narrative strength align."
    }
  ]
};
