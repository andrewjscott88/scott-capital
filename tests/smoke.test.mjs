import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.SMOKE_PORT || 4391);
const baseUrl = `http://127.0.0.1:${port}`;

const htmlRoutes = [
  "/",
  "/about",
  "/approach",
  "/positions",
  "/research",
  "/research/bitcoin",
  "/research/solana",
  "/research/tesla",
  "/research/mstr",
  "/research/precious-metals",
  "/research/portfolio-exposure-cash-reserve",
  "/research/nvidia",
  "/methodology",
  "/legal",
  "/legal/disclosures",
  "/legal/privacy",
  "/legal/terms",
  "/legal/fraud-notice",
  "/legal/accessibility"
];

const assetRoutes = [
  "/styles.css",
  "/script.js",
  "/nav.js",
  "/data/current-book.js",
  "/data/research-archive.js",
  "/brand-logo.svg",
  "/favicon.svg",
  "/scott_capital.jpg",
  "/agent-state.json",
  "/robots.txt",
  "/sitemap.xml"
];

const removedRoutes = ["/contact"];

const primaryNavLinks = ["/", "/approach", "/positions", "/research", "/about"];
const legalLinks = [
  "/legal",
  "/methodology",
  "/legal/disclosures",
  "/legal/privacy",
  "/legal/terms",
  "/legal/fraud-notice",
  "/legal/accessibility"
];

const forbiddenPublicStates = [
  "warming up",
  "market data connecting",
  "loading research workspace",
  "ai warming up",
  "connecting...",
  "preparing..."
];

const failures = [];

function assert(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function requestPath(route) {
  return new Promise((resolve, reject) => {
    const request = http.get(`${baseUrl}${route}`, { timeout: 5000 }, (response) => {
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => {
        resolve({
          statusCode: response.statusCode || 0,
          headers: response.headers,
          body: Buffer.concat(chunks).toString("utf8")
        });
      });
    });

    request.on("timeout", () => {
      request.destroy(new Error(`Timed out requesting ${route}`));
    });
    request.on("error", reject);
  });
}

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await requestPath("/api/health");
      if (response.statusCode === 200) {
        return;
      }
    } catch (error) {
      await delay(100);
    }
  }
  throw new Error("Smoke server did not become ready");
}

function normalizeInternalReference(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed || trimmed.startsWith("#")) {
    return null;
  }

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:") ||
    lower.startsWith("data:") ||
    lower.startsWith("javascript:")
  ) {
    return null;
  }

  const url = new URL(trimmed, baseUrl);
  if (url.origin === baseUrl || url.hostname === "scottcapital.tech") {
    return `${url.pathname}${url.search}`;
  }

  return null;
}

function extractAttributeReferences(html) {
  return [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)]
    .map((match) => normalizeInternalReference(match[1]))
    .filter(Boolean);
}

function checkPublicCopy(route, body) {
  // Report only the path so a failing check never logs the address.
  assert(!/mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(body), `${route} exposes an email address or mail link`);
}

function checkJsonLd(route, html, policy) {
  const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const script of scripts) {
    const hash = createHash("sha256").update(script[1]).digest("base64");
    assert(policy.includes(`'sha256-${hash}'`), `${route} JSON-LD does not match the content security policy`);
    try {
      JSON.parse(script[1].trim());
    } catch (error) {
      assert(false, `${route} has invalid JSON-LD: ${error.message}`);
    }
  }
}

function checkImages(route, html) {
  const images = [...html.matchAll(/<img\b[^>]*>/gi)];
  for (const image of images) {
    const tag = image[0];
    assert(/\balt=["'][^"']*["']/i.test(tag), `${route} image is missing alt text: ${tag}`);
    assert(/\bwidth=["']?\d+/i.test(tag), `${route} image is missing an explicit width: ${tag}`);
    assert(/\bheight=["']?\d+/i.test(tag), `${route} image is missing an explicit height: ${tag}`);
  }
}

async function checkClientScriptsExecute() {
  const context = {
    window: {
      location: { hash: "" },
      matchMedia: () => ({ matches: false }),
      requestAnimationFrame: (callback) => callback()
    },
    document: {
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {},
      getElementById: () => null
    },
    fetch: async () => ({ ok: false, status: 404, json: async () => ({}) }),
    Intl,
    URL,
    setTimeout,
    clearTimeout
  };
  context.window.window = context.window;
  context.window.document = context.document;

  vm.createContext(context);
  vm.runInContext(await readFile(path.join(root, "data/current-book.js"), "utf8"), context);
  vm.runInContext(await readFile(path.join(root, "data/research-archive.js"), "utf8"), context);
  vm.runInContext(await readFile(path.join(root, "script.js"), "utf8"), context);
}

function checkHtmlRoute(route, html, policy) {
  checkPublicCopy(route, html);
  assert((html.match(/<h1\b/gi) || []).length === 1, `${route} should have exactly one h1`);
  assert(/<title>[^<]+<\/title>/i.test(html), `${route} is missing a title`);
  assert(/<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(html), `${route} is missing a meta description`);
  assert(/<meta\s+property=["']og:title["']\s+content=["'][^"']+["']/i.test(html), `${route} is missing og:title`);
  assert(/<meta\s+name=["']twitter:card["']\s+content=["'][^"']+["']/i.test(html), `${route} is missing a Twitter card`);
  assert(/<link\s+rel=["']canonical["']\s+href=["']https:\/\/scottcapital\.tech\/?[^"']*["']/i.test(html), `${route} is missing a canonical URL`);
  assert(/<link\b[^>]+rel=["']stylesheet["'][^>]+href=["']\/styles\.css/i.test(html), `${route} is missing the shared stylesheet`);
  assert(/<script\b[^>]+src=["']\/nav\.js/i.test(html), `${route} is missing the shared navigation script`);
  assert(/<nav\b[^>]*aria-label=["']Main navigation["']/i.test(html), `${route} is missing an accessible main nav`);
  assert(/<footer\b/i.test(html), `${route} is missing a footer`);
  if (route.startsWith("/research/")) {
    assert(/"@type"\s*:\s*"Article"/.test(html), `${route} is missing Article structured data`);
  }

  const lowerHtml = html.toLowerCase();
  for (const phrase of forbiddenPublicStates) {
    assert(!lowerHtml.includes(phrase), `${route} includes fragile public status copy: "${phrase}"`);
  }

  for (const href of primaryNavLinks) {
    assert(html.includes(`href="${href}"`), `${route} is missing primary nav link ${href}`);
  }

  for (const href of legalLinks) {
    assert(html.includes(`href="${href}"`), `${route} is missing footer/legal link ${href}`);
  }

  checkImages(route, html);
  checkJsonLd(route, html, policy);
}

async function main() {
  const server = spawn(process.execPath, ["server.js"], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: ["ignore", "pipe", "pipe"]
  });

  const serverOutput = [];
  server.stdout.on("data", (chunk) => serverOutput.push(chunk.toString()));
  server.stderr.on("data", (chunk) => serverOutput.push(chunk.toString()));

  try {
    await waitForServer();

    const pages = new Map();
    for (const route of htmlRoutes) {
      const response = await requestPath(route);
      assert(response.statusCode === 200, `${route} returned ${response.statusCode}`);
      assert(String(response.headers["content-type"] || "").includes("text/html"), `${route} did not return HTML`);
      pages.set(route, response.body);
      checkHtmlRoute(route, response.body, response.headers["content-security-policy"] || "");
    }

    for (const route of assetRoutes) {
      const response = await requestPath(route);
      assert(response.statusCode === 200, `${route} returned ${response.statusCode}`);
      if (!route.endsWith(".jpg")) {
        checkPublicCopy(route, response.body);
      }
    }

    for (const route of removedRoutes) {
      const response = await requestPath(route);
      assert(response.statusCode === 404, `${route} should be removed but returned ${response.statusCode}`);
    }

    const discoveredInternalLinks = new Set();
    for (const html of pages.values()) {
      for (const reference of extractAttributeReferences(html)) {
        discoveredInternalLinks.add(reference);
      }
    }

    for (const reference of discoveredInternalLinks) {
      const route = reference.split("#")[0];
      const response = await requestPath(route);
      assert(response.statusCode === 200, `Broken internal reference ${reference} returned ${response.statusCode}`);
    }

    const home = pages.get("/") || "";
    assert(home.includes("href=\"/positions\""), "Homepage is missing the Current Book CTA");
    assert(home.includes("href=\"/methodology\""), "Homepage is missing the Methodology CTA");
    assert(home.includes("href=\"/research\""), "Homepage is missing the Research CTA");
    assert(home.includes("not investment advice"), "Homepage disclaimer should be visible");

    const positions = pages.get("/positions") || "";
    assert(positions.includes("Current book information is provided"), "Positions disclaimer should be visible");
    assert(positions.includes("data-freshness-badge snapshot"), "Positions page should visibly label snapshot data");

    const styles = await readFile(path.join(root, "styles.css"), "utf8");
    const nav = await readFile(path.join(root, "nav.js"), "utf8");
    const script = await readFile(path.join(root, "script.js"), "utf8");
    assert(styles.includes(":focus-visible"), "Styles should include visible focus states");
    assert(styles.includes("@media (max-width: 760px)") && styles.includes(".nav-js .nav-toggle"), "Styles should include mobile nav behavior");
    assert(nav.includes("aria-expanded") && nav.includes("Escape"), "Mobile nav should expose state and close from the keyboard");
    assert(!/console\./.test(`${nav}\n${script}`), "Public client JavaScript should not log to the console");
    assert(script.includes("SNAPSHOT_UNAVAILABLE_COPY") && script.includes("MARKET_FEED_UNAVAILABLE_COPY"), "Client script should include calm fallback copy");
    await checkClientScriptsExecute();

    if (failures.length > 0) {
      throw new Error(`Smoke test failed:\n- ${failures.join("\n- ")}`);
    }

    console.log(`Smoke checks passed for ${htmlRoutes.length} pages and ${discoveredInternalLinks.size} internal references.`);
  } finally {
    server.kill();
    await new Promise((resolve) => server.once("close", resolve));
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
