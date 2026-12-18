# Scott Capital · Offline portfolio review

Review a fictional six-position portfolio, compare three price scenarios and trace each change in value to an allocation. All instruments, reference prices, convictions, cases and memos are invented. The unit of account is fictional.

## Run locally

Use Node.js 22 or later. There are no dependencies to install, remote assets or data feeds.

```sh
npm start
```

Open [the local desk](http://127.0.0.1:8767/) in a modern browser. Stop with Ctrl+C. The server runs on IPv4 loopback only. For another port use `PORT=9000 node server.js`. You can also run `node server.js` without npm. Static files are read once when the server starts.

## Review an allocation

1. In **Portfolio**, switch between Low, Base and High. The first view uses 1,000,000 units, with 92% allocated and 8% held in reserve.
2. Select a holding to inspect its reference price, price changes and signed contribution. **Read position memo** opens its research note. The archive supports group filters and keyword search.
3. Choose **Save snapshot**, then **Edit inputs**. Lower Seven Quays from 24% to 20%. After applying the change, the reserve rises to 12% and the base ending value falls from 1,098,700 to 1,092,700.
4. **Export CSV** includes individual rows, reserve and portfolio totals for all three cases. In **Snapshots**, compare returns, restore saved inputs or transfer the current book using JSON. Use only synthetic inputs.

The browser saves applied changes and up to 20 explicit snapshots in local storage for the current origin. Use one editing tab. Concurrent tabs can overwrite one another. Storage restrictions or clearing browser data can remove saved work. Export the current JSON to keep a separate copy. The server never receives edits or imports.

## Calculation and data conventions

The original desk's signed scenario gaps, weighted portfolio calculations, review thresholds and searchable memo archive have been adapted for a self-contained ledger in [public/book.mjs](public/book.mjs). Every new browser profile begins with the same inputs.

| Price case | CSV key | Change in units | Ending units | Return |
| --- | --- | ---: | ---: | ---: |
| Low | bear | −198,000 | 802,000 | −19.80% |
| Base | base | +98,700 | 1,098,700 | +9.87% |
| High | bull | +216,900 | 1,216,900 | +21.69% |

Weights are nonnegative shares of starting capital, including the capital assigned to the short position. The unused portion stays in reserve at zero return. A position's impact is its allocated capital multiplied by the change from reference to scenario price, divided by reference price. The short reverses the sign. Each impact rounds to the nearest hundredth, with ties away from zero. The portfolio adds these rounded impacts to starting capital. Percentage displays are rounded separately.

Low and High describe **underlying prices**. A short can gain in Low or lose more than its allocation in High. The book holds a single horizon fixed and omits financing, margin calls, fees and tax. It provides no execution or market access.

The review queue always uses base returns. Positions with a base return of at least 35% and conviction of at least 82, or a base return at or below −10%, take priority. Other positions at 20% or more of starting capital get a concentration flag. Zero allocations are excluded.

The JSON format uses version `paper-book-v1` and a `book` keyed by the six fixed position codes. Each record contains `weight` in basis points and `bear`, `base`, `bull` in hundredths of a unit. Imports are limited to 8 KiB. They require exact field sets, whole numbers, total weight at most 10,000 basis points and ordered prices between 1 and 999,999 hundredths. Export a copy to see the full format.

## Verification

```sh
npm test
```

The built-in test runner exercises the calculations, rounding, input validation, filters, JSON round trips, CSV reconciliation and local HTTP routes. An independent integer calculation checks every position across 128 reproducible portfolios and all three cases. These tests run without a browser. The review steps above exercise the interface separately.

The app uses [server.js](server.js) for static files and a read-only health endpoint at `/api/health`. [public/app.mjs](public/app.mjs) manages the interactive views and browser storage. No background processing is required.
