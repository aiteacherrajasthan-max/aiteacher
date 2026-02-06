#!/bin/bash

# Start Server on Port 8000 - Complete Fix
# Yeh script server ko properly start karega aur firewall configure karega

set -e

DIRECTORY="/root/my-website"
PORT=8000

echo "🔧 Starting Server on Port 8000..."
echo ""

cd "$DIRECTORY" || exit 1

# Stop any existing servers
echo "🛑 Stopping existing servers..."
pkill -f "python.*http.server.*$PORT" 2>/dev/null || true
sleep 2

# Start server on all interfaces
echo "🚀 Starting Python HTTP Server..."
python3 -m http.server $PORT -b 0.0.0.0 > /tmp/aiteacher-port8000.log 2>&1 &

SERVER_PID=$!
sleep 2

# Verify server started
if ps -p $SERVER_PID > /dev/null 2>&1; then
    echo "✅ Server started successfully! (PID: $SERVER_PID)"
else
    echo "❌ Server start failed. Check logs: /tmp/aiteacher-port8000.log"
    cat /tmp/aiteacher-port8000.log
    exit 1
fi

# Check firewall (if ufw is available)
if command -v ufw >/dev/null 2>&1; then
    echo ""
    echo "🔥 Configuring Firewall..."
    if ufw status | grep -q "Status: active"; then
        echo "   → Allowing port $PORT..."
        ufw allow $PORT/tcp 2>/dev/null || true
        echo "   ✅ Firewall configured"
    else
        echo "   ℹ️  Firewall is inactive"
    fi
fi

# Check if port is listening
echo ""
echo "🔍 Verifying server..."
sleep 1
if ss -tlnp 2>/dev/null | grep -q ":$PORT " || netstat -tlnp 2>/dev/null | grep -q ":$PORT "; then
    echo "   ✅ Port $PORT is listening"
else
    echo "   ⚠️  Port check inconclusive (may need root access)"
fi

echo ""
echo "=========================================="
echo "✅ Server Ready!"
echo "=========================================="
echo ""
echo "🌐 Access your website:"
echo "   → http://localhost:$PORT"
echo "   → http://127.0.0.1:$PORT"
echo "   → http://147.79.71.51:$PORT"
echo ""
echo "📝 Server PID: $SERVER_PID"
echo "📋 Logs: /tmp/aiteacher-port8000.log"
echo ""
echo "🛑 To stop: pkill -f 'python.*http.server.*$PORT'"
echo ""
