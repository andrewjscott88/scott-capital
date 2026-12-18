import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { request } from 'node:http';
import { after, before, test } from 'node:test';
import { startServer } from '../server.js';

let server;
before(async () => {
  server = await startServer(0);
});
after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
});

// Send paths verbatim, including path components a URL parser might normalize.
function call(path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = request({
      host: '127.0.0.1', port: server.address().port, path, method, agent: false,
    }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('error', reject);
      res.on('end', () => resolve({
        status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks),
      }));
    });
    req.on('error', reject);
    req.setTimeout(3000, () => req.destroy(new Error('Local request timed out')));
    req.end();
  });
}

test('only listens on IPv4 loopback and reports its offline mode', async () => {
  assert.equal(server.address().address, '127.0.0.1');
  const { status, headers, body } = await call('/api/health');
  assert.equal(status, 200);
  assert.equal(headers['content-type'], 'application/json; charset=utf-8');
  assert.deepEqual(JSON.parse(body), { ok: true, service: 'scott-capital', mode: 'offline' });
});

test('every public asset has the right bytes, MIME type and HEAD metadata', async () => {
  for (const [url, file, type] of [
    ['/', 'index.html', 'text/html'],
    ['/index.html?page=1', 'index.html', 'text/html'],
    ['/app.mjs', 'app.mjs', 'text/javascript'],
    ['/book.mjs', 'book.mjs', 'text/javascript'],
    ['/styles.css?v=1', 'styles.css', 'text/css'],
    ['/mark.svg', 'mark.svg', 'image/svg+xml'],
  ]) {
    const bytes = readFileSync(new URL('../public/' + file, import.meta.url));
    const get = await call(url);
    const head = await call(url, 'HEAD');
    assert.equal(get.status, 200, url);
    assert.deepEqual(get.body, bytes, url);
    assert.ok(bytes.length > 0, url);
    assert.equal(head.body.length, 0);
    assert.equal(head.status, 200);
    for (const { headers } of [get, head]) {
      assert.equal(headers['content-type'], type + '; charset=utf-8');
      assert.equal(Number(headers['content-length']), bytes.length);
      assert.equal(headers['cache-control'], 'no-store');
      assert.equal(headers['x-content-type-options'], 'nosniff');
      assert.match(headers['content-security-policy'], /connect-src 'self';/);
    }
  }
});

test('unknown paths never read from disk or fall through to the page', async () => {
  for (const path of [
    '/unknown', '/api/quotes', '/api/health/', '/package.json',
    '/server.js', '/public/app.mjs', '/../index.html', '/%2e%2e/index.html', '//app.mjs',
  ]) {
    const response = await call(path);
    assert.equal(response.status, 404, path);
    assert.equal(response.body.toString(), 'Not found');
  }
  const head = await call('/unknown', 'HEAD');
  assert.equal(head.status, 404);
  assert.equal(head.body.length, 0);
});

test('mutating methods are refused even on known routes', async () => {
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
    const response = await call('/api/health', method);
    assert.equal(response.status, 405);
    assert.equal(response.headers.allow, 'GET, HEAD');
  }
});

test('invalid ports fail before listening and port conflicts propagate', async () => {
  for (const value of [-1, 65536, NaN, 1.25]) {
    await assert.rejects(startServer(value), RangeError);
  }
  await assert.rejects(startServer(server.address().port), { code: 'EADDRINUSE' });
});
