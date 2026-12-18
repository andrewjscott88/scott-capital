import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assets, CASES, CAPITAL, VERSION, classifyPosition, deserialize, evaluate, exportCsv,
  filterMemos, originalBook, parseHundredths, serialize, validate,
} from '../public/book.mjs';

function emptyBook() {
  const book = originalBook();
  for (const row of Object.values(book)) row.weight = 0;
  return book;
}

test('the starter book reconciles against hand-calculated amounts in hundredths', () => {
  const book = originalBook();
  const before = structuredClone(book);
  const { rows, totals, reserve, queue } = evaluate(book);
  assert.equal(CAPITAL, 100_000_000);
  assert.equal(reserve, 800);
  assert.equal(rows.reduce((sum, r) => sum + r.allocated, 0), 92_000_000);
  assert.deepEqual(totals, {
    bear: { change: -19_800_000, end: 80_200_000, returnPct: -19.8 },
    base: { change: 9_870_000, end: 109_870_000, returnPct: 9.87 },
    bull: { change: 21_690_000, end: 121_690_000, returnPct: 21.69 },
  });
  assert.deepEqual(queue.map(r => r.symbol), ['LM-02', 'AR-03', 'QY-01']);
  assert.deepEqual(book, before);
  book['QY-01'].weight = 0;
  assert.deepEqual(originalBook(), before);
});

test('editing both sides of a book changes allocation and contribution independently', () => {
  const book = emptyBook();
  book['QY-01'] = { weight: 6000, bear: 3200, base: 6400, bull: 9600 };
  book['VR-06'] = { weight: 4000, bear: 1250, base: 2750, bull: 3750 };
  const { rows, totals, reserve } = evaluate(book);
  const hedge = rows.find(r => r.symbol === 'VR-06');
  assert.equal(reserve, 0);
  assert.deepEqual(CASES.map(k => hedge.cases[k].returnPct), [50, -10, -50]);
  assert.deepEqual(CASES.map(k => totals[k].change), [-10_000_000, -4_000_000, 10_000_000]);
  assert.equal(hedge.signal, 'Negative base gap');
  assert.equal(rows.find(r => r.symbol === 'QY-01').cases.base.returnPct, 0);
});

test('zero allocations produce no flags or gains and preserve the reserve', () => {
  const { rows, totals, reserve, queue } = evaluate(emptyBook());
  assert.equal(reserve, 10000);
  assert.deepEqual(queue, []);
  for (const r of rows) {
    assert.equal(r.priority, 'inactive');
    assert.equal(r.allocated, 0);
    for (const key of CASES) assert.equal(r.cases[key].change, 0);
  }
  for (const key of CASES) {
    assert.deepEqual(totals[key], { change: 0, end: CAPITAL, returnPct: 0 });
  }
});

test('signed half units round away from zero at each position before aggregation', () => {
  const book = emptyBook();
  // Each basis point allocates 10,000 hundredths. A move of 8/6400 gives 12.5.
  book['QY-01'] = { weight: 1, bear: 6392, base: 6400, bull: 6408 };
  book['LM-02'] = { weight: 1, bear: 3999, base: 4000, bull: 4001 };
  let result = evaluate(book);
  assert.deepEqual(CASES.map(k => result.totals[k].change), [-16, 0, 16]);
  book['QY-01'] = { weight: 1, bear: 6393, base: 6407, bull: 6409 };
  result = evaluate(book);
  assert.deepEqual(CASES.map(k => result.rows[0].cases[k].change), [-11, 11, 14]);
});

test('boundary prices are accepted without clipping large short losses or gains', () => {
  const book = emptyBook();
  book['VR-06'] = { weight: 10000, bear: 1, base: 1, bull: 999999 };
  const { totals } = evaluate(book);
  assert.equal(totals.bear.change, 99_960_000);
  assert.equal(totals.bull.change, -39_899_960_000);
  assert.equal(totals.bull.end, -39_799_960_000);
  assert.ok(Number.isSafeInteger(totals.bull.change));
});

test('classification uses inclusive thresholds, direction, conviction and priority order', () => {
  const asset = { reference: 10000, direction: 'Long', conviction: 82 };
  const run = (base, weight, edits = {}) => classifyPosition({ ...asset, ...edits }, { base, weight });
  assert.equal(run(13500, 2000).signal, 'Wide base gap');
  assert.equal(run(13500, 1999, { conviction: 81 }).priority, 'normal');
  assert.equal(run(13499, 1999).priority, 'normal');
  assert.equal(run(13499, 2000).signal, 'Concentration');
  assert.equal(run(9000, 5000).signal, 'Negative base gap');
  assert.equal(run(9001, 1).priority, 'normal');
  assert.equal(run(11000, 1, { direction: 'Short' }).signal, 'Negative base gap');
  assert.equal(run(6500, 1, { direction: 'Short' }).signal, 'Wide base gap');
  assert.equal(run(6500, 0, { direction: 'Short' }).priority, 'inactive');
});

test('decimal editor accepts exact hundredths and rejects ambiguous or lossy text', () => {
  for (const [text, expected] of [
    ['0', 0], ['.01', 1], ['  0.1 ', 10], ['1.15', 115], ['100.00', 10000], ['9999.99', 999999],
  ]) assert.equal(parseHundredths(text), expected);
  for (const text of ['', ' ', '.', '1.', 'NaN', 'Infinity', '-1', '+2', '0.009', '1e2', '2,600', '123456']) {
    assert.throws(() => parseHundredths(text), /number/);
  }
});

test('book and row keys must match, including ownership of each required property', () => {
  for (const malformed of [null, true, [], {}, 'book', { ...originalBook(), OTHER: {} }]) {
    assert.throws(() => validate(malformed), /six position codes/);
  }
  const missing = originalBook();
  delete missing['AR-03'];
  assert.throws(() => evaluate(missing), /six position codes/);
  const row = originalBook()['QY-01'];
  const inherited = Object.assign(Object.create({ weight: 100 }), { ...row, extra: 1 });
  delete inherited.weight;
  for (const bad of [null, [], {}, { ...row, reference: 100 }, inherited]) {
    assert.throws(() => validate({ ...originalBook(), 'QY-01': bad }), /Unexpected fields/);
  }
});

test('invalid prices, weights and case order are rejected even for unallocated positions', () => {
  const book = emptyBook();
  const row = book['PN-05'];
  const check = (fields, pattern) => {
    assert.throws(() => evaluate({ ...book, 'PN-05': { ...row, ...fields } }), pattern);
  };
  for (const weight of [-1, 0.1, '30', null, NaN, Infinity, 10001]) check({ weight }, /weight/);
  for (const key of CASES) {
    for (const value of [0, -1, '1', null, 1.5, NaN, Infinity, 1000000]) check({ [key]: value }, /prices/);
  }
  check({ bear: row.base + 1 }, /requires/);
  check({ bull: row.base - 1 }, /requires/);
  book['QY-01'].weight = 10000;
  book['VR-06'].weight = 1;
  assert.throws(() => validate(book), /100\.01%/);
  assert.throws(() => serialize(book), /100\.01%/);
  assert.throws(() => exportCsv(book), /100\.01%/);
});

test('memo search matches names, identifiers, thesis and risks within the chosen group', () => {
  const { rows } = evaluate(originalBook());
  const search = (group, term) => filterMemos(rows, group, term).map(r => r.symbol);
  assert.deepEqual(filterMemos(rows), rows);
  assert.deepEqual(search('All', '  seVEN quAYs '), ['QY-01']);
  assert.deepEqual(search('All', 'lm-02'), ['LM-02']);
  assert.deepEqual(search('All', 'one line, two product runs'), ['LM-02']);
  assert.deepEqual(search('All', 'common tenant'), ['PN-05']);
  assert.deepEqual(search('Transport', 'Umber coast'), ['QY-01']);
  assert.deepEqual(search('Industry', 'Umber coast'), []);
  assert.deepEqual(search('Retail', ''), ['AR-03']);
  assert.deepEqual(search('All', 'no such title'), []);
});

test('edited snapshots round trip, detach from their source and reject incompatible input', () => {
  const book = originalBook();
  book['FW-04'].weight = 983;
  const saved = serialize(book);
  assert.deepEqual(JSON.parse(saved), { version: VERSION, book });
  assert.equal(serialize(deserialize(saved)), saved);
  const loaded = deserialize(saved);
  assert.deepEqual(evaluate(loaded), evaluate(book));
  loaded['FW-04'].weight = 0;
  assert.equal(book['FW-04'].weight, 983);
  assert.throws(() => deserialize('{'), /valid JSON/);
  for (const wrapper of [null, [], { book }, { book, version: 'other' }, { book, version: VERSION, extra: 1 }]) {
    assert.throws(() => deserialize(JSON.stringify(wrapper)), /compatible/);
  }
  book['FW-04'].bear = 1000000;
  assert.throws(() => deserialize(JSON.stringify({ version: VERSION, book })), /prices/);
});

test('export contains all positions and reconciles reserve, P&L and ending units in every case', () => {
  const book = originalBook();
  book['QY-01'].weight = 1;
  book['AR-03'].weight = 0;
  const csv = exportCsv(book);
  assert.ok(csv.endsWith('\r\n'));
  const [header, ...records] = csv.trimEnd().split('\r\n').map(line => {
    assert.match(line, /^"[^"]*"(,"[^"]*"){10}$/);
    return line.slice(1, -1).split('","');
  });
  assert.deepEqual(header, ['code', 'name', 'direction', 'weight_pct', 'allocation_units', 'reference_units',
    'case', 'target_units', 'position_return_pct', 'contribution_units', 'ending_units']);
  assert.equal(records.length, (assets.length + 2) * CASES.length);
  const cents = value => BigInt(value.replace('.', ''));
  for (const key of CASES) {
    const group = records.filter(r => r[6] === key);
    const detail = group.slice(0, -1);
    const total = group.at(-1);
    assert.deepEqual(group.map(r => r[0]), [...assets.map(a => a.symbol), 'RESERVE', 'TOTAL']);
    for (const column of [3, 4, 9, 10]) {
      assert.equal(detail.reduce((sum, row) => sum + cents(row[column]), 0n), cents(total[column]));
    }
    assert.equal(cents(total[4]), BigInt(CAPITAL));
    assert.equal(cents(total[10]), BigInt(evaluate(book).totals[key].end));
    for (const row of detail) {
      assert.equal(cents(row[10]), cents(row[4]) + cents(row[9]));
      if (row[0] !== 'RESERVE') assert.equal(cents(row[7]), BigInt(book[row[0]][key]));
    }
  }
});

// Independent oracle uses signed integer division and a remainder comparison.
// No conversion to floating point or shared engine arithmetic.
function referencePnl(weight, target, asset) {
  const price = BigInt(asset.reference);
  const side = asset.direction === 'Short' ? -1n : 1n;
  const amount = 100_000_000n * BigInt(weight) / 10_000n;
  const numerator = amount * (BigInt(target) - price) * side;
  const remainder = numerator % price;
  const adjustment = 2n * remainder >= price ? 1n : 2n * remainder <= -price ? -1n : 0n;
  return numerator / price + adjustment;
}

test('128 seeded books reconcile every position and total against exact BigInt arithmetic', () => {
  let seed = 0x9a3b1941;
  const random = limit => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed % limit;
  };
  for (let i = 0; i < 128; i++) {
    const book = {};
    const cuts = [0, ...assets.map(() => random(10001))].sort((a, b) => a - b);
    for (const [j, a] of assets.entries()) {
      const [bear, base, bull] = CASES.map(() => 1 + random(i % 2 ? 999999 : 12000)).sort((a, b) => a - b);
      book[a.symbol] = { weight: cuts[j + 1] - cuts[j], bear, base, bull };
    }
    const result = evaluate(book);
    assert.equal(result.reserve, 10000 - cuts.at(-1));
    for (const key of CASES) {
      let sum = 0n;
      for (const asset of assets) {
        const row = book[asset.symbol];
        const expected = referencePnl(row.weight, row[key], asset);
        const actual = result.rows.find(r => r.symbol === asset.symbol).cases[key];
        assert.equal(BigInt(actual.change), expected, 'Book ' + i + ', ' + key + ', ' + asset.symbol);
        sum += expected;
      }
      assert.equal(BigInt(result.totals[key].change), sum);
      assert.equal(BigInt(result.totals[key].end), 100_000_000n + sum);
    }
  }
});
