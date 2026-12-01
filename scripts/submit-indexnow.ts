/**
 * scripts/submit-indexnow.ts
 * ============================================================
 * OperateServices — Instant IndexNow Search Submission Engine
 * Reads priority industrial & fabrication sitemaps and submits
 * canonical URLs in batches of 10,000 to api.indexnow.org.
 * ============================================================
 */

import fs from 'node:fs';
import path from 'node:path';

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const HOST = 'operateservices.com';
const KEY = '5c2975189b34469d8d51b24a0659536d';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

const PRIORITY_SITEMAPS = [
  'sitemap-core.xml',
  'sitemap-fabrication-welding.xml',
  'sitemap-shutdown-rigging.xml',
  'sitemap-corridors.xml',
  'sitemap-industrial-parks.xml',
  'sitemap-west-bengal.xml',
  'sitemap-manpower-combos.xml',
  'sitemap-b2b-hire.xml',
  'sitemap-jobs.xml',
];

function extractUrlsFromSitemaps(): string[] {
  const urls: string[] = [];
  for (const file of PRIORITY_SITEMAPS) {
    const fullPath = path.join(PUBLIC_DIR, file);
    if (!fs.existsSync(fullPath)) continue;
    const xml = fs.readFileSync(fullPath, 'utf8');
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      urls.push(match[1].trim());
    }
  }
  return [...new Set(urls)];
}

async function submitBatches(urls: string[]) {
  const BATCH_SIZE = 10000;
  console.log(`🚀 Starting IndexNow submission for ${urls.length} priority canonical URLs...`);

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const chunk = urls.slice(i, i + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: chunk,
    };

    try {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });

      console.log(`📡 Batch ${Math.floor(i / BATCH_SIZE) + 1} (${chunk.length} URLs): HTTP ${res.status} ${res.statusText}`);
      if (res.status !== 200 && res.status !== 202) {
        console.warn('⚠️ IndexNow message:', await res.text());
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('❌ IndexNow error:', msg);
    }
  }
}

async function main() {
  const urls = extractUrlsFromSitemaps();
  if (urls.length === 0) {
    console.warn('No sitemap URLs found. Run npm run generate:sitemaps first.');
    return;
  }
  await submitBatches(urls);
}

main().catch(console.error);
