#!/usr/bin/env bash
set -e

echo "🚀 Starting OperateServices deployment..."

# Navigate to script directory
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "📥 Pulling latest code..."
git pull origin main

echo "📦 Installing dependencies..."
npm install --include=dev

echo "🔨 Building Next.js into staging dir..."
rm -rf .next-staging
NEXT_DIST_DIR=.next-staging npm run build

echo "♻️ Swapping build and restarting PM2 process..."
pm2 stop operate-services || true
rm -rf .next
mv .next-staging .next
pm2 restart operate-services --update-env || pm2 start ecosystem.config.cjs

echo "💾 Saving PM2 process list..."
pm2 save

echo "📡 Submitting canonical URLs to IndexNow..."
npm run submit:indexnow || true

echo "✅ OperateServices successfully deployed!"
