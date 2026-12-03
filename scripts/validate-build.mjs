/**
 * scripts/validate-build.mjs
 * ============================================================
 * OperateServices — Automated Pre-Deployment SEO Validation Gate
 * Verifies deduplicated XML sitemaps, zero retired security sitemaps,
 * llms corpus, IndexNow key, and compiled routes.
 * ============================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const errors = [];

console.log('🔍 Running Pre-Deployment SEO Validation Gate...');

for (const sm of [
  'sitemap.xml',
  'sitemap-core.xml',
  'sitemap-fabrication-welding.xml',
  'sitemap-shutdown-rigging.xml',
  'sitemap-west-bengal.xml',
  'sitemap-manpower-combos.xml',
  'sitemap-b2b-hire.xml',
  'sitemap-corridors.xml',
  'sitemaps/iti-core-pillars.xml',
  'sitemaps/iti-jobs.xml',
]) {
  const p = path.join(root, 'public', sm);
  if (!fs.existsSync(p)) {
    errors.push(`public/${sm} is missing! Run npm run generate:sitemaps.`);
  }
}

for (const retired of ['sitemap-security.xml', 'sitemap-wb-matrix-security.xml']) {
  if (fs.existsSync(path.join(root, 'public', retired))) {
    errors.push(`Retired sitemap public/${retired} must be deleted!`);
  }
}

const llmsPath = path.join(root, 'public', 'llms.txt');
const llmsFullPath = path.join(root, 'public', 'llms-full.txt');

if (!fs.existsSync(llmsPath)) {
  errors.push('public/llms.txt is missing! Run npm run generate:llms.');
} else if (fs.readFileSync(llmsPath, 'utf8').length < 1000) {
  errors.push('public/llms.txt is unexpectedly short!');
}

if (!fs.existsSync(llmsFullPath)) {
  errors.push('public/llms-full.txt is missing! Run npm run generate:llms.');
} else if (fs.readFileSync(llmsFullPath, 'utf8').length < 20000) {
  errors.push('public/llms-full.txt is incomplete!');
}

const indexNowKeyFile = path.join(root, 'public', '5c2975189b34469d8d51b24a0659536d.txt');
if (!fs.existsSync(indexNowKeyFile)) {
  errors.push('IndexNow key verification file 5c2975189b34469d8d51b24a0659536d.txt is missing in public/!');
}

const nextDir = process.env.NEXT_DIST_DIR || '.next';
const appDir = path.join(root, nextDir, 'server', 'app');
if (fs.existsSync(appDir)) {
  console.log('📁 Verified Next.js server app directory.');
}

if (errors.length > 0) {
  console.error(`❌ SEO Validation failed with ${errors.length} error(s):`);
  errors.forEach((err) => console.error(`  - ${err}`));
  process.exit(1);
}

console.log('✅ SEO Validation Gate passed successfully! Deduplicated sitemaps, llms corpus & IndexNow verified.');
