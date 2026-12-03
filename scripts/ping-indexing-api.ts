// scripts/ping-indexing-api.ts
// ============================================================
// OperateServices — Fast Indexing Engine (IndexNow + Google JobPosting Batch Prep)
// Usage:
//   npx tsx scripts/ping-indexing-api.ts [--dry-run]
//   Set INDEXNOW_KEY and optionally GOOGLE_INDEXING_TOKEN in env to fire live pings.
// ============================================================

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "../public");
const BASE_URL = "https://operateservices.com";

async function extractLocsFromXml(xmlPath: string): Promise<string[]> {
  const xml = await fs.readFile(xmlPath, "utf8");
  const matches = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g));
  return matches.map((m) => m[1]);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run") || (!process.env.INDEXNOW_KEY && !process.env.GOOGLE_INDEXING_TOKEN);
  const coreUrls = await extractLocsFromXml(path.join(PUBLIC_DIR, "sitemaps/iti-core-pillars.xml"));
  const jobUrls = await extractLocsFromXml(path.join(PUBLIC_DIR, "sitemaps/iti-jobs.xml"));

  console.log(`Loaded ${coreUrls.length} ITI Pillar URLs and ${jobUrls.length} JobPosting URLs.`);

  if (dryRun) {
    console.log("Dry-run mode active (pass --dry-run=false or set INDEXNOW_KEY / GOOGLE_INDEXING_TOKEN).");
    console.log("Sample IndexNow batch URLs:", coreUrls.slice(0, 5));
    console.log("Sample Google JobPosting Indexing API URLs:", jobUrls.slice(0, 5));
    return;
  }

  if (process.env.INDEXNOW_KEY) {
    const batch = [...coreUrls, ...jobUrls].slice(0, 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        host: "operateservices.com",
        key: process.env.INDEXNOW_KEY,
        keyLocation: `${BASE_URL}/${process.env.INDEXNOW_KEY}.txt`,
        urlList: batch,
      }),
    });
    console.log(`IndexNow response: HTTP ${res.status} (${batch.length} URLs submitted)`);
  }

  if (process.env.GOOGLE_INDEXING_TOKEN) {
    const priorityJobs = jobUrls.slice(0, 100);
    let ok = 0;
    for (const url of priorityJobs) {
      const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GOOGLE_INDEXING_TOKEN}`,
        },
        body: JSON.stringify({ url, type: "URL_UPDATED" }),
      });
      if (res.ok) ok++;
    }
    console.log(`Google Indexing API: ${ok}/${priorityJobs.length} JobPosting URLs submitted.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
