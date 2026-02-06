#!/bin/bash

# AI Teacher Website Server Startup Script
# Yeh script website ko properly start karega

PORT=${PORT:-8000}
BIND_ADDRESS=${BIND_ADDRESS:-0.0.0.0}
DIRECTORY="/root/.cursor/worktrees/my-website__SSH__ai-teacher_/ovi"

echo "🚀 Starting AI Teacher Website Server..."
echo "📍 Directory: $DIRECTORY"
echo "🌐 Binding to: $BIND_ADDRESS:$PORT"
echo ""

cd "$DIRECTORY" || exit 1

# Check if port is already in use
if command -v lsof >/dev/null 2>&1; then
    if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo "⚠️  Port $PORT already in use. Stopping existing server..."
        pkill -f "python.*http.server.*$PORT" || true
        sleep 2
    fi
elif command -v netstat >/dev/null 2>&1; then
    if netstat -tuln 2>/dev/null | grep -q ":$PORT "; then
        echo "⚠️  Port $PORT already in use. Stopping existing server..."
        pkill -f "python.*http.server.*$PORT" || true
        sleep 2
    fi
fi

# Start Python HTTP Server
echo "✅ Starting server on http://$BIND_ADDRESS:$PORT"
python3 -m http.server $PORT -b $BIND_ADDRESS &

SERVER_PID=$!
echo "📝 Server PID: $SERVER_PID"
echo ""
echo "✅ Server started successfully!"
echo "🌐 Access your website at:"
echo "   - http://localhost:$PORT"
echo "   - http://127.0.0.1:$PORT"
if [ "$BIND_ADDRESS" = "0.0.0.0" ]; then
    echo "   - http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo 'YOUR_IP'):$PORT"
fi
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Wait for server
wait $SERVER_PID
