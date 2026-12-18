import {
  CAPITAL, CASES, EDITABLE, VERSION, assets, originalBook, evaluate,
  parseHundredths, filterMemos, serialize, deserialize, exportCsv
} from './book.mjs';

const el = id => document.getElementById(id);
const labels = { bear: 'Low', base: 'Base', bull: 'High' };
const units = n => (n / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + units(Math.abs(n));
const pct = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(2) + '%';
const tone = n => n < 0 ? 'down' : n > 0 ? 'up' : '';
const price = n => (n / 100).toFixed(2);
const original = evaluate(originalBook());
const storageKey = 'scott-capital.' + VERSION;

let activeCase = 'base';
let selected = assets[0].symbol;
let book = originalBook();
let snapshots = [];
let toastTimer;

function notice(message) {
  clearTimeout(toastTimer);
  el('notice').textContent = message;
  el('notice').hidden = false;
  toastTimer = setTimeout(() => { el('notice').hidden = true; }, 5500);
}

function restoreSession() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const session = JSON.parse(raw);
    const current = deserialize(session.current);
    if (!Array.isArray(session.snapshots) || session.snapshots.length > 20) throw new Error();
    const history = session.snapshots.map(s => {
      if (!Number.isSafeInteger(s.time) || s.time < 0 || s.time > 8640000000000000) throw new Error();
      return { time: s.time, book: deserialize(s.data) };
    });
    book = current;
    snapshots = history;
  } catch {
    notice('Could not read this browser’s saved data. Showing the original portfolio.');
  }
}

function persist(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      current: serialize(book),
      snapshots: snapshots.map(s => ({ time: s.time, data: serialize(s.book) }))
    }));
    notice(message);
  } catch {
    notice('Browser storage unavailable. Changes are temporary. Export JSON to keep them.');
  }
}

function displayPortfolio() {
  const { rows, totals, reserve, queue } = evaluate(book);
  const total = totals[activeCase];
  el('case-label').textContent = labels[activeCase] + ' case · Ending units';
  el('ending').textContent = units(total.end);
  el('delta').textContent = signed(total.change) + ' units from ' + units(CAPITAL);
  for (const button of document.querySelectorAll('[data-case]')) {
    const key = button.dataset.case;
    button.setAttribute('aria-pressed', String(key === activeCase));
    button.innerHTML = `<span>${labels[key]}</span><strong>${pct(totals[key].returnPct)}</strong>`;
  }
  el('allocation').textContent = units(10000 - reserve) + '% allocated · ' + units(reserve) + '% reserve';
  el('rows').innerHTML = rows.map(row => {
    const outcome = row.cases[activeCase];
    return `<tr data-row="${row.symbol}" class="${row.symbol === selected ? 'selected' : ''}">
      <td><button data-position="${row.symbol}" aria-pressed="${row.symbol === selected}">
        <b>${row.name}</b><small>${row.symbol} · ${row.direction}</small></button></td>
      <td>${units(row.weight)}%<span class="track"><i style="width:${row.weight / 100}%"></i></span></td>
      <td class="wide">${price(outcome.target)}</td>
      <td class="${tone(outcome.returnPct)}">${pct(outcome.returnPct)}</td>
      <td class="${tone(outcome.change)}">${signed(outcome.change)}</td></tr>`;
  }).join('');
  el('totals').innerHTML = `<tr><th scope="row">Total with reserve</th><td>100%</td>
    <td class="wide">—</td><td>${pct(total.returnPct)}</td><td>${signed(total.change)}</td></tr>`;
  const row = rows.find(r => r.symbol === selected);
  const c = row.cases[activeCase];
  el('detail').innerHTML = `<div class="overline">${row.symbol} &nbsp; / &nbsp; ${row.group} · ${row.direction}</div>
    <h2>${row.name}</h2>
    <p>${row.thesis}</p>
    <div class="ladder">${CASES.map(key => {
      const value = row.cases[key].returnPct;
      const max = Math.max(1, ...CASES.map(k => Math.abs(row.cases[k].returnPct)));
      const width = 50 * Math.abs(value) / max;
      return `<div class="${key === activeCase ? 'chosen' : ''}">
        <span>${labels[key]}</span><div class="axis"><i class="${tone(value)}"
        style="width:${width}%;left:${value < 0 ? 50 - width : 50}%"></i></div><span>${pct(value)}</span></div>`;
    }).join('')}</div>
    <dl>
      <div><dt>Allocated units</dt><dd>${units(row.allocated)}</dd></div>
      <div><dt>Reference → ${labels[activeCase].toLowerCase()}</dt><dd>${price(row.reference)} → ${price(c.target)}</dd></div>
      <div><dt>Impact in units</dt><dd class="${tone(c.change)}">${signed(c.change)}</dd></div>
    </dl>
    <a href="#research/${row.symbol}">Read position memo →</a>`;
  el('queue').innerHTML = queue.map(r => `<a href="#research/${r.symbol}"><span class="overline">${r.signal}</span>
    <strong>${r.name} ↗</strong><span>${pct(r.cases.base.returnPct)} base · ${units(r.weight)}% weight</span></a>`
  ).join('') || '<p>No active positions meet the review thresholds.</p>';
}

function displayMemos() {
  const rows = filterMemos(evaluate(book).rows, el('group').value, el('search').value);
  el('count').textContent = rows.length + ' of ' + assets.length + ' memos';
  el('memos').innerHTML = rows.map(r => `<article class="paper" id="note-${r.symbol}">
    <div class="overline">${r.symbol} · ${r.group} / ${r.direction}</div>
    <h2>${r.title}</h2><h3>${r.name}</h3>
    <p>${r.thesis}</p><p><strong>What could change</strong> &nbsp;${r.risk}</p>
    <dl>
      <div><dt>Conviction</dt><dd>${r.conviction} / 100</dd></div>
      <div><dt>Current weight</dt><dd>${units(r.weight)}%</dd></div>
      <div><dt>Base return</dt><dd>${pct(r.cases.base.returnPct)}</dd></div>
    </dl>
    <a href="#book/${r.symbol}">Inspect position →</a>
    </article>`).join('') || '<p>No matching memos. Try a different group or keyword.</p>';
}

function displayHistory() {
  const summary = (label, data, actions = '') => `<div class="snapshot paper">
    <strong>${label}</strong>
    ${CASES.map(k => `<div><small>${labels[k]} return</small>${pct(data.totals[k].returnPct)}</div>`).join('')}
    <div class="actions">${actions}</div></div>`;
  el('history').innerHTML = summary('Current inputs', evaluate(book)) + summary('Original inputs', original) +
    snapshots.map((s, i) => summary(new Date(s.time).toLocaleString('en-US'), evaluate(s.book),
      `<button data-restore="${i}">Restore</button><button data-delete="${i}">Delete</button>`
    )).join('') + (snapshots.length ? '' : '<p>No saved snapshots yet. Save one from Portfolio.</p>');
}

function route() {
  const [key, code] = location.hash.slice(1).split('/');
  const tab = ['research', 'snapshots'].includes(key) ? key : 'book';
  const valid = assets.some(a => a.symbol === code);
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const id of ['book', 'research', 'snapshots']) el(id).hidden = tab !== id;
  document.title = el(tab).querySelector('h1').textContent + ' · Scott Capital';
  window.scrollTo(0, 0);
  if (tab === 'book') {
    if (valid) selected = code;
    displayPortfolio();
    if (valid) el('detail').scrollIntoView({ block: 'nearest' });
  } else if (tab === 'research') {
    if (valid) {
      el('group').value = 'All';
      el('search').value = '';
    }
    displayMemos();
    if (valid) {
      const article = el('note-' + code);
      article.classList.add('target');
      article.scrollIntoView({ block: 'center' });
    }
  } else displayHistory();
}

function openEditor() {
  el('fields').innerHTML = `<table><thead><tr><th>Code</th><th>Weight %</th><th>Low</th><th>Base</th><th>High</th>
    </tr></thead><tbody>${assets.map(a => `<tr><th scope="row">${a.symbol}</th>
      ${EDITABLE.map(k => `<td><input type="text" inputmode="decimal" id="${a.symbol}-${k}" maxlength="8"
        aria-label="${a.name} ${k === 'weight' ? 'weight percent' : labels[k] + ' price'}"
        value="${price(book[a.symbol][k])}"></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  el('error').textContent = '';
  remaining();
  el('editor').showModal();
}

function remaining() {
  try {
    const reserve = assets.reduce((sum, a) => sum - parseHundredths(el(a.symbol + '-weight').value), 10000);
    el('remaining').textContent = reserve < 0 ? 'Overallocated by ' + units(-reserve) + '%' : units(reserve) + '% in reserve';
  } catch {
    el('remaining').textContent = 'Check weight entries.';
  }
}

function applyDraft(event) {
  event.preventDefault();
  const input = originalBook();
  try {
    for (const a of assets) {
      for (const k of EDITABLE) {
        const field = el(a.symbol + '-' + k);
        try { input[a.symbol][k] = parseHundredths(field.value); }
        catch (error) {
          field.focus();
          throw new Error(a.symbol + ' · ' + (labels[k] || 'Weight') + ' — ' + error.message);
        }
      }
    }
    evaluate(input);
  } catch (error) {
    el('error').textContent = error.message;
    return;
  }
  book = input;
  el('editor').close();
  displayPortfolio();
  persist('Inputs applied.');
}

function download(name, mime, contents) {
  const url = URL.createObjectURL(new Blob([contents], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function replaceBook(input) {
  if (!window.confirm('Replace your current inputs? Saved snapshots will remain available.')) return;
  book = input;
  persist('Inputs restored.');
  location.hash = 'book';
}

el('group').innerHTML = ['All', ...new Set(assets.map(a => a.group))]
  .map(group => `<option>${group}</option>`).join('');
function changeFilters() {
  if (location.hash.startsWith('#research/')) history.replaceState(null, '', '#research');
  displayMemos();
}
el('group').addEventListener('change', changeFilters);
el('search').addEventListener('input', changeFilters);
el('edit').addEventListener('click', openEditor);
el('cancel').addEventListener('click', () => el('editor').close());
el('draft').addEventListener('submit', applyDraft);
el('draft').addEventListener('input', remaining);
el('rows').addEventListener('click', event => {
  const row = event.target.closest('[data-row]');
  if (!row) return;
  selected = row.dataset.row;
  history.replaceState(null, '', '#book/' + selected);
  displayPortfolio();
  document.querySelector('[data-position="' + selected + '"]').focus({ preventScroll: true });
  if (window.matchMedia('(max-width: 920px)').matches) el('detail').scrollIntoView({ block: 'nearest' });
});
for (const button of document.querySelectorAll('[data-case]')) {
  button.addEventListener('click', () => {
    activeCase = button.dataset.case;
    displayPortfolio();
  });
}
el('save').addEventListener('click', () => {
  if (snapshots.length >= 20) return notice('Archive full. Delete an older snapshot first.');
  snapshots.unshift({ book: structuredClone(book), time: Date.now() });
  persist('Snapshot saved. See Snapshots to compare or restore.');
});
el('history').addEventListener('click', event => {
  const data = event.target.dataset;
  if (data.restore !== undefined) replaceBook(structuredClone(snapshots[data.restore].book));
  if (data.delete !== undefined && window.confirm('Delete this saved snapshot?')) {
    snapshots.splice(Number(data.delete), 1);
    displayHistory();
    persist('Snapshot deleted.');
  }
});
el('reset').addEventListener('click', () => replaceBook(originalBook()));
el('csv').addEventListener('click', () => download('portfolio.csv', 'text/csv', exportCsv(book)));
el('json').addEventListener('click', () => download('portfolio.json', 'application/json', serialize(book)));
el('import').addEventListener('click', () => el('file').click());
el('file').addEventListener('change', async event => {
  const [file] = event.target.files;
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 8192) throw new Error('Snapshot exceeds 8 KiB.');
    replaceBook(deserialize(await file.text()));
  } catch (error) { notice(error.message); }
});
restoreSession();
window.addEventListener('hashchange', route);
route();
