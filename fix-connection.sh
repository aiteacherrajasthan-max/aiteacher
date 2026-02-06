#!/bin/bash

# Quick Fix Script - Connection Error Solution
# Yeh script connection error ko fix karega

DIRECTORY="/root/my-website"
PORT=8000

echo "🔧 Fixing Connection Error..."
echo ""

cd "$DIRECTORY" || exit 1

# Stop any existing servers
echo "🛑 Stopping existing servers..."
pkill -f "python.*http.server" 2>/dev/null || true
sleep 2

# Start server on all interfaces (0.0.0.0)
echo "🚀 Starting server on all interfaces..."
python3 -m http.server $PORT -b 0.0.0.0 > /tmp/aiteacher-server.log 2>&1 &

SERVER_PID=$!
sleep 2

# Check if server started
if ps -p $SERVER_PID > /dev/null 2>&1; then
    echo "✅ Server started successfully!"
    echo ""
    echo "🌐 Website ab accessible hai:"
    echo "   - http://localhost:$PORT"
    echo "   - http://127.0.0.1:$PORT"
    echo "   - http://147.79.71.51:$PORT (agar IP sahi hai)"
    echo ""
    echo "📝 Server PID: $SERVER_PID"
    echo "📋 Logs: /tmp/aiteacher-server.log"
    echo ""
    echo "✅ Connection error fix ho gaya!"
else
    echo "❌ Server start nahi hua. Check logs: /tmp/aiteacher-server.log"
    exit 1
fi
