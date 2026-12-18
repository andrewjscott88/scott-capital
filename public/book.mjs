// Fictional inputs for one common review horizon. All prices use hundredths of
// a synthetic unit, and all allocation weights use integer basis points.
export const CAPITAL = 100_000_000;
export const CASES = ['bear', 'base', 'bull'];
export const EDITABLE = ['weight', ...CASES];
export const VERSION = 'paper-book-v1';

const ledger = [
  ['QY-01', 'Seven Quays', 'Transport', 'Long', 2400, 6400, 4800, 7360, 8320, 78,
    'A second freight pier',
    'Seven Quays leases berths along the fictional Umber coast. Its second pier adds capacity without another dispatch office. The middle case assumes that half of the new berths are occupied.',
    'The harbor authority could delay access to the pier. Compare the lower case with a smaller allocation.'],
  ['LM-02', 'Lumen Loom', 'Industry', 'Long', 1900, 4000, 2400, 5600, 6600, 86,
    'One line, two product runs',
    'The loom switches between standard cloth and short custom runs. A faster changeover would free a shift each week. The upper case also needs orders to fill that shift.',
    'If machines sit idle after the changeover, the higher throughput creates no new revenue.'],
  ['AR-03', 'Arcfield Stores', 'Retail', 'Long', 1700, 5000, 3200, 4400, 5650, 62,
    'Refitting the high street',
    'Three shop refits overlap in the same quarter. The base case allows for lost trading days during construction and a gradual reopening.',
    'Lease costs continue through the closures. Check how an extra month of lost sales affects the lower case.'],
  ['FW-04', 'Foldwater Grid', 'Utilities', 'Long', 1300, 8000, 7440, 8480, 8960, 74,
    'Renewal before expansion',
    'Foldwater maintains district heating loops. Most revenue is contracted. The range reflects the cost of renewing existing equipment before connecting the next district.',
    'A single contractor handles the refit. Delays may shift the cost into the next review period.'],
  ['PN-05', 'Pineglass Notes', 'Credit', 'Long', 1100, 10000, 9300, 10300, 10700, 80,
    'A staggered payment schedule',
    'Pineglass bundles fictional kiln leases with staggered payment dates. The spread of maturities reduces the dependence on a single renewal date.',
    'A common tenant can still miss several payments together. The low case assumes that coincidence.'],
  ['VR-06', 'Vireo Freight Index', 'Hedge', 'Short', 800, 2500, 2000, 2625, 3250, 67,
    'An imperfect freight offset',
    'This short index position gains when freight prices fall. It offsets some exposure to the quays but tracks prices across several routes, unlike a lease on a single pier.',
    'Lease volumes and freight prices can diverge. A rising index creates a loss on the short side.']
];

export const assets = ledger.map(([symbol, name, group, direction, weight, reference, bear, base, bull,
  conviction, title, thesis, risk]) => Object.freeze({
  symbol, name, group, direction, reference, conviction, title, thesis, risk,
  initial: Object.freeze({ weight, bear, base, bull })
}));
Object.freeze(assets);

export function originalBook() {
  return Object.fromEntries(assets.map(a => [a.symbol, { ...a.initial }]));
}

export function parseHundredths(raw) {
  const s = String(raw).trim();
  if (!/^(?:\d{1,5}(?:\.\d{1,2})?|\.\d{1,2})$/.test(s)) {
    throw new Error('Enter a nonnegative number with up to two decimal places.');
  }
  const [whole, part = ''] = s.split('.');
  return Number(whole) * 100 + Number(part.padEnd(2, '0'));
}

function exactKeys(value, fields) {
  return value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === fields.length && fields.every(k => Object.hasOwn(value, k));
}

export function validate(book) {
  if (!exactKeys(book, assets.map(a => a.symbol))) throw new Error('The six position codes must match the original book.');
  let gross = 0;
  for (const { symbol } of assets) {
    const row = book[symbol];
    if (!exactKeys(row, EDITABLE)) throw new Error('Unexpected fields for ' + symbol + '.');
    if (!Number.isInteger(row.weight) || row.weight < 0 || row.weight > 10000) {
      throw new Error(symbol + ' weight must be between 0% and 100%.');
    }
    if (CASES.some(key => !Number.isInteger(row[key]) || row[key] < 1 || row[key] > 999999)) {
      throw new Error(symbol + ' prices must be between 0.01 and 9,999.99 units.');
    }
    if (row.bear > row.base || row.base > row.bull) throw new Error(symbol + ' requires Low ≤ Base ≤ High.');
    gross += row.weight;
  }
  if (gross > 10000) throw new Error('Total allocation is ' + (gross / 100).toFixed(2) + '%. Reduce it to 100% or less.');
  return 10000 - gross;
}

// Preserve the signed target gap and conviction review rules from the original
// position classifier. Review priority and financial contributions are separate.
export function classifyPosition(asset, row) {
  const sign = asset.direction === 'Short' ? -1 : 1;
  const delta = (row.base - asset.reference) * sign;
  if (!row.weight) return { priority: 'inactive', signal: 'Unallocated' };
  if (delta * 100 >= 35 * asset.reference && asset.conviction >= 82) {
    return { priority: 'high', signal: 'Wide base gap' };
  }
  if (delta * 100 <= -10 * asset.reference) return { priority: 'high', signal: 'Negative base gap' };
  if (row.weight >= 2000) return { priority: 'watch', signal: 'Concentration' };
  return { priority: 'normal', signal: 'Routine review' };
}

function outcome(allocated, reference, target, sign) {
  const difference = (target - reference) * sign;
  const numerator = allocated * difference;
  // Round ties away from zero at the position level. The allowed ranges keep
  // this product below 10^14, within the safe integer range.
  const abs = Math.floor((Math.abs(numerator) + Math.floor(reference / 2)) / reference);
  const change = numerator < 0 && abs > 0 ? -abs : abs;
  return { target, returnPct: difference ? difference * 100 / reference : 0, change };
}

export function evaluate(book) {
  const reserve = validate(book);
  const rows = assets.map(asset => {
    const row = book[asset.symbol];
    const sign = asset.direction === 'Short' ? -1 : 1;
    const allocated = CAPITAL / 10000 * row.weight;
    const cases = Object.fromEntries(CASES.map(key => [key, outcome(allocated, asset.reference, row[key], sign)]));
    return { ...asset, weight: row.weight, allocated, cases, ...classifyPosition(asset, row) };
  });
  const totals = Object.fromEntries(CASES.map(key => {
    const change = rows.reduce((sum, row) => sum + row.cases[key].change, 0);
    return [key, { change, end: CAPITAL + change, returnPct: 100 * change / CAPITAL }];
  }));
  const priority = { high: 0, watch: 1 };
  const queue = rows.filter(r => Object.hasOwn(priority, r.priority))
    .sort((a, b) => priority[a.priority] - priority[b.priority] || b.cases.base.returnPct - a.cases.base.returnPct);
  return { rows, totals, reserve, queue };
}

export function filterMemos(rows, category = 'All', query = '') {
  const term = query.trim().toLowerCase();
  return rows.filter(r => category === 'All' || r.group === category)
    .filter(r => [r.name, r.group, r.title, r.symbol, r.thesis, r.risk].join(' ').toLowerCase().includes(term));
}

export function serialize(book) {
  validate(book);
  return JSON.stringify({ version: VERSION, book }, null, 2) + '\n';
}

export function deserialize(str) {
  let value;
  try {
    value = JSON.parse(str);
  } catch {
    throw new Error('Choose a valid JSON snapshot.');
  }
  if (!exactKeys(value, ['version', 'book']) || value.version !== VERSION) {
    throw new Error('Choose a compatible paper book snapshot.');
  }
  validate(value.book);
  return value.book;
}

export function exportCsv(book) {
  const { rows, totals, reserve } = evaluate(book);
  const lines = [['code', 'name', 'direction', 'weight_pct', 'allocation_units', 'reference_units', 'case',
    'target_units', 'position_return_pct', 'contribution_units', 'ending_units']];
  const units = n => (n / 100).toFixed(2);
  for (const key of CASES) {
    for (const row of rows) {
      const c = row.cases[key];
      lines.push([row.symbol, row.name, row.direction, units(row.weight), units(row.allocated),
        units(row.reference), key, units(c.target), c.returnPct.toFixed(6), units(c.change), units(row.allocated + c.change)]);
    }
    const reserveUnits = units(CAPITAL / 10000 * reserve);
    lines.push(['RESERVE', 'Reserve', '', units(reserve), reserveUnits, '', key, '', '0', '0.00', reserveUnits]);
    const total = totals[key];
    lines.push(['TOTAL', 'Portfolio', '', '100.00', units(CAPITAL), '', key, '', total.returnPct.toFixed(6),
      units(total.change), units(total.end)]);
  }
  return lines.map(row => row.map(cell => '"' + String(cell).replaceAll('"', '""') + '"').join(',')).join('\r\n') + '\r\n';
}
