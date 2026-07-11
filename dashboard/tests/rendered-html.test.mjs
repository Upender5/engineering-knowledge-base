import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the technology analytics dashboard", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Engineering Knowledge Base Analytics<\/title>/i);
  assert.match(html, /Executive summary/);
  assert.match(html, /71<!-- --> results/);
  assert.match(html, /Average readiness/);
  assert.match(html, /Readiness by technology family/);
  assert.match(html, /Score relationship matrix/);
  assert.match(html, /Export CSV/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps the generated dataset and dashboard contract consistent", async () => {
  const [recordsText, packageText, dashboardText, analyticsText] = await Promise.all([
    readFile(new URL("../app/data/core-technologies.json", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/components/Dashboard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/analytics.ts", import.meta.url), "utf8"),
  ]);
  const records = JSON.parse(recordsText);
  assert.equal(records.length, 71);
  assert.equal(new Set(records.map((record) => record.id)).size, 71);
  assert.ok(records.every((record) => record.name && record.category && record.official_source.startsWith("https://")));
  assert.match(packageText, /"recharts"/);
  assert.match(packageText, /"lucide-react"/);
  assert.doesNotMatch(packageText, /react-loading-skeleton/);
  assert.match(dashboardText, /exportCsv/);
  assert.match(dashboardText, /window\.print/);
  assert.match(dashboardText, /setDarkMode/);
  assert.match(analyticsText, /correlationMatrix/);
  assert.match(analyticsText, /paretoByCategory/);
  assert.match(analyticsText, /anomalies/);
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
});

