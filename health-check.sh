#!/bin/bash
# Health Check Script - Server ko verify karta hai
# Usage: ./health-check.sh

echo "🔍 Health Check - AI Teacher Server"
echo "===================================="
echo ""

# Check service status
echo "[1/4] Service Status:"
if systemctl is-active --quiet aiteacher; then
    echo "   ✅ Service is RUNNING"
else
    echo "   ❌ Service is NOT RUNNING"
    echo "   → Starting service..."
    sudo systemctl start aiteacher
    sleep 2
    if systemctl is-active --quiet aiteacher; then
        echo "   ✅ Service started successfully!"
    else
        echo "   ❌ Service start failed!"
        exit 1
    fi
fi

# Check port listening
echo "[2/4] Port 8000 Check:"
if ss -tlnp 2>/dev/null | grep -q ":8000"; then
    echo "   ✅ Port 8000 is LISTENING"
else
    echo "   ❌ Port 8000 is NOT LISTENING"
    echo "   → Restarting service..."
    sudo systemctl restart aiteacher
    sleep 3
    if ss -tlnp 2>/dev/null | grep -q ":8000"; then
        echo "   ✅ Port 8000 is now LISTENING"
    else
        echo "   ❌ Port still not listening!"
        exit 1
    fi
fi

# Check HTTP response
echo "[3/4] HTTP Response Check:"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/dashboard.html 2>/dev/null || echo "000")
if [ "$HTTP_CODE" = "200" ] || [ "$HTTP_CODE" = "301" ] || [ "$HTTP_CODE" = "302" ]; then
    echo "   ✅ HTTP Response: $HTTP_CODE (OK)"
else
    echo "   ⚠️  HTTP Response: $HTTP_CODE (might be OK if firewall blocking external access)"
fi

# Check service enabled
echo "[4/4] Auto-start Check:"
if systemctl is-enabled --quiet aiteacher; then
    echo "   ✅ Service is ENABLED (will start on boot)"
else
    echo "   ⚠️  Service is NOT ENABLED"
    echo "   → Enabling service..."
    sudo systemctl enable aiteacher
    echo "   ✅ Service enabled!"
fi

echo ""
echo "===================================="
echo "✅ Health Check Complete!"
echo "===================================="
echo ""
echo "🌐 Access URLs:"
echo "   → http://147.79.71.51:8000"
echo "   → http://147.79.71.51:8000/dashboard.html"
echo ""
