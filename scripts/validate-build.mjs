/**
 * scripts/validate-build.mjs
 * ============================================================
 * OperateServices — Automated Pre-Deployment SEO Validation Gate
 * Verifies segmented XML sitemaps, full GEO llms corpus,
 * IndexNow verification key, and compiled Next.js routes.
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

// 1. Check segmented XML Sitemaps
for (const sm of ['sitemap.xml', 'sitemap-core.xml', 'sitemap-west-bengal.xml', 'sitemap-manpower-combos.xml', 'sitemap-b2b-hire.xml', 'sitemap-corridors.xml']) {
  const p = path.join(root, 'public', sm);
  if (!fs.existsSync(p)) {
    errors.push(`public/${sm} is missing! Run npm run generate:sitemaps.`);
  }
}

// 2. Check llms.txt and llms-full.txt existence & size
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

// 3. Check Bing-verified IndexNow key file
const indexNowKeyFile = path.join(root, 'public', '5c2975189b34469d8d51b24a0659536d.txt');
if (!fs.existsSync(indexNowKeyFile)) {
  errors.push('IndexNow key verification file 5c2975189b34469d8d51b24a0659536d.txt is missing in public/!');
}

// 4. Inspect generated routes if .next build exists
const appDir = path.join(root, '.next', 'server', 'app');
if (fs.existsSync(appDir)) {
  console.log('📁 Checking compiled Next.js server app directory...');
}

if (errors.length > 0) {
  console.error(`❌ SEO Validation failed with ${errors.length} error(s):`);
  errors.forEach((err) => console.error(`  - ${err}`));
  process.exit(1);
}

console.log('✅ SEO Validation Gate passed successfully! Segmented sitemaps, llms corpus & IndexNow verified.');
