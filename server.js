import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const host = '127.0.0.1';
const headers = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': [
    "default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "connect-src 'self'", "base-uri 'none'",
    "form-action 'none'", "frame-ancestors 'none'"
  ].join('; '),
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
};

function loadAssets() {
  // Resolve the entire route table at startup, independently of the working directory.
  const assets = new Map();
  for (const [file, type] of [
    ['index.html', 'text/html'],
    ['styles.css', 'text/css'],
    ['app.mjs', 'text/javascript'],
    ['book.mjs', 'text/javascript'],
    ['mark.svg', 'image/svg+xml'],
  ]) {
    const body = readFileSync(new URL('./public/' + file, import.meta.url));
    assets.set('/' + file, { body, type });
  }
  assets.set('/', assets.get('/index.html'));
  assets.set('/api/health', {
    body: Buffer.from(JSON.stringify({ ok: true, service: 'scott-capital', mode: 'offline' })),
    type: 'application/json',
  });
  return assets;
}

function send(response, status, body, type = 'text/plain') {
  response.writeHead(status, {
    ...headers,
    'Content-Type': type + '; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  // The Node HTTP server suppresses the body automatically for HEAD.
  response.end(body);
}

export async function startServer(port = 8767) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError('PORT must be a whole number between 0 and 65535.');
  }
  const assets = loadAssets();
  const server = createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD');
      return send(response, 405, 'Method not allowed');
    }
    const route = request.url.split('?', 1)[0];
    const asset = assets.get(route);
    if (!asset) return send(response, 404, 'Not found');
    send(response, 200, asset.body, asset.type);
  });
  server.listen(port, host);
  await once(server, 'listening');
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const server = await startServer(Number(process.env.PORT || 8767));
    console.log('Scott Capital is running at http://' + host + ':' + server.address().port + '/');
  } catch (error) {
    console.error('Could not start Scott Capital.', error.message);
    process.exitCode = 1;
  }
}
