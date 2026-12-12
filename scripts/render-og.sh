#!/usr/bin/env bash
# Renders the share images in public/og/ from the og-render templates.
# Run after changing an app's cover, name or tagline, then commit public/og/.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="$(mktemp -d)"
PORT=4399
trap 'kill "${SERVER_PID:-}" 2>/dev/null || true; rm -rf "$OUT"' EXIT

OG_RENDER=1 bun run astro build --outDir "$OUT" >/dev/null
python3 -m http.server "$PORT" --directory "$OUT" >/dev/null 2>&1 &
SERVER_PID=$!
sleep 1

mkdir -p public/og
for dir in "$OUT"/og-render/*/; do
  slug="$(basename "$dir")"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,675 --virtual-time-budget=3000 \
    --screenshot="public/og/$slug.png" "http://localhost:$PORT/og-render/$slug/" >/dev/null 2>&1
  echo "public/og/$slug.png"
done
