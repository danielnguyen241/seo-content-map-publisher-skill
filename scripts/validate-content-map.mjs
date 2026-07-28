import fs from "node:fs/promises";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node validate-content-map.mjs /absolute/path/to/mindmap-data.json");
  process.exit(2);
}

const model = JSON.parse(await fs.readFile(input, "utf8"));
const pages = model.pages.filter((page) => page.actionType !== "technical");
const failures = [];
const seenKeywords = new Map();
const seenUrls = new Map();

for (const page of pages) {
  if (!page.keywords?.length) failures.push(`${page.id}: no keywords`);
  if (page.keywords?.length > 15) failures.push(`${page.id}: ${page.keywords.length} keywords exceeds 15`);
  const maximum = Math.max(...(page.keywords ?? []).map((keyword) => Number(keyword.volume ?? 0)));
  if (Number(page.mainKeywordMetric?.volume ?? -1) !== maximum) {
    failures.push(`${page.id}: main keyword volume is not the cluster maximum`);
  }
  if (page.primaryKeyword !== page.mainKeywordMetric?.keyword) {
    failures.push(`${page.id}: primaryKeyword and mainKeywordMetric.keyword differ`);
  }
  for (const keyword of page.keywords ?? []) {
    if (seenKeywords.has(keyword.keyword)) {
      failures.push(`${keyword.keyword}: assigned to both ${seenKeywords.get(keyword.keyword)} and ${page.id}`);
    }
    seenKeywords.set(keyword.keyword, page.id);
  }
  if (page.url) {
    if (seenUrls.has(page.url)) failures.push(`${page.url}: duplicate target URL`);
    seenUrls.set(page.url, page.id);
  }
}

if (model.counts?.contentActions !== pages.length) {
  failures.push(`counts.contentActions=${model.counts?.contentActions}, actual=${pages.length}`);
}
if (model.counts?.clean !== seenKeywords.size) {
  failures.push(`counts.clean=${model.counts?.clean}, unique mapped keywords=${seenKeywords.size}`);
}
if (model.counts?.input !== model.counts?.clean + model.counts?.excluded) {
  failures.push("input count does not reconcile with retained + excluded");
}

if (failures.length) {
  console.error(JSON.stringify({ ok: false, failures }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({
  ok: true,
  articles: pages.length,
  keywords: seenKeywords.size,
  maximumKeywordsPerArticle: Math.max(...pages.map((page) => page.keywordCount)),
}, null, 2));

