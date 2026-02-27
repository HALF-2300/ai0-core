#!/usr/bin/env bash
set -euo pipefail

echo "[smoke] Checking web index..."
curl -fsS "http://localhost:8080/" >/dev/null

echo "[smoke] Checking AI-technology page..."
curl -fsS "http://localhost:8080/ai-technology.html" >/dev/null

echo "[smoke] OK"

