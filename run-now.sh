#!/bin/bash
# Sirf ye script chalao – server background mein start ho jayega, terminal band kar sakte ho.
# Hostinger VPS → Terminal kholo → paste: cd /root/my-website && chmod +x run-now.sh && ./run-now.sh

set -e
cd "$(dirname "$0")"

echo "[1/4] Stopping old server..."
systemctl stop aiteacher 2>/dev/null || true
pkill -f "python3 -m http.server 8000" 2>/dev/null || true
sleep 1

echo "[2/4] Starting server in background..."
nohup python3 -m http.server 8000 -b 0.0.0.0 > /tmp/aiteacher.log 2>&1 &
sleep 1

echo "[3/4] Checking..."
if pgrep -f "python3 -m http.server 8000" > /dev/null; then
  echo "[4/4] Done!"
  echo ""
  echo "  -->  http://147.79.71.51:8000"
  echo "  -->  http://147.79.71.51:8000/dashboard.html"
  echo ""
  echo "Browser mein ye link kholo. Terminal band kar sakte ho, server chalta rahega."
  echo "Logs: tail -f /tmp/aiteacher.log"
else
  echo "[4/4] Error: server start nahi hua. Log: cat /tmp/aiteacher.log"
  exit 1
fi
