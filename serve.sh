#!/bin/bash
# Run on 147.79.71.51 – allow firewall, then serve site.
# Usage: ./serve.sh   (run in SSH terminal on the server)

set -e
cd "$(dirname "$0")"

echo "[1/3] Allowing port 8000 in firewall (if ufw active)..."
(sudo ufw allow 8000/tcp 2>/dev/null; sudo ufw status 2>/dev/null | grep 8000) || true

echo "[2/3] Stopping any existing server on 8000..."
systemctl stop aiteacher 2>/dev/null || true
pkill -f "python3 -m http.server 8000" 2>/dev/null || true
sleep 1

echo "[3/3] Starting HTTP server on 0.0.0.0:8000..."
echo ""
echo "  -->  http://147.79.71.51:8000"
echo "  -->  http://147.79.71.51:8000/dashboard.html"
echo ""
echo "Press Ctrl+C to stop."
exec python3 -m http.server 8000 -b 0.0.0.0
