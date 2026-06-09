#!/bin/sh
set -e

echo ""
echo "======================================"
echo "  User Health Platform - Backend"
echo "======================================"

echo ""
echo "⏳  Setting up database schema..."
npx prisma db push --accept-data-loss

echo ""
echo "🌱  Loading initial data..."
npx tsx prisma/seed.ts 2>/dev/null && echo "✅  Data loaded." || echo "ℹ️   Data already exists, skipping."

echo ""
echo "🚀  Starting server on port 5000..."
exec node dist/index.js
