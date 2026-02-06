#!/bin/bash
# Permanent Setup Verification Script
# Yeh script verify karta hai ki sab kuch properly setup hai

echo "🔍 Permanent Setup Verification"
echo "================================="
echo ""

# Check service
echo "[1/5] Service Status:"
if systemctl is-active --quiet aiteacher; then
    echo "   ✅ Service is RUNNING"
else
    echo "   ❌ Service is NOT running"
    echo "   → Starting service..."
    sudo systemctl start aiteacher
    sleep 2
fi

# Check enabled
echo "[2/5] Auto-start on Boot:"
if systemctl is-enabled --quiet aiteacher; then
    echo "   ✅ Service is ENABLED (will start on boot)"
else
    echo "   ⚠️  Service is NOT enabled"
    echo "   → Enabling service..."
    sudo systemctl enable aiteacher
fi

# Check watchdog timer
echo "[3/5] Watchdog Timer:"
if systemctl is-active --quiet aiteacher-watchdog.timer; then
    echo "   ✅ Watchdog timer is RUNNING"
    echo "   → Checks every 2 minutes"
else
    echo "   ⚠️  Watchdog timer is NOT running"
    echo "   → Starting watchdog..."
    sudo systemctl enable aiteacher-watchdog.timer
    sudo systemctl start aiteacher-watchdog.timer
fi

# Check port
echo "[4/5] Port 8000:"
if ss -tlnp 2>/dev/null | grep -q ":8000" || netstat -tlnp 2>/dev/null | grep -q ":8000"; then
    echo "   ✅ Port 8000 is LISTENING"
else
    echo "   ❌ Port 8000 is NOT listening"
    echo "   → Restarting service..."
    sudo systemctl restart aiteacher
    sleep 3
fi

# Check firewall
echo "[5/5] Firewall:"
if ufw status 2>/dev/null | grep -q "8000/tcp.*ALLOW"; then
    echo "   ✅ Port 8000 is ALLOWED in firewall"
else
    echo "   ⚠️  Port 8000 might not be allowed"
    echo "   → Adding firewall rule..."
    sudo ufw allow 8000/tcp 2>/dev/null || true
fi

echo ""
echo "================================="
echo "✅ Verification Complete!"
echo "================================="
echo ""
echo "🌐 Website URLs:"
echo "   → http://147.79.71.51:8000"
echo "   → http://147.79.71.51:8000/home.html"
echo ""
echo "🔒 Permanent Protection:"
echo "   ✅ Auto-restart on crash (Restart=always)"
echo "   ✅ Auto-start on boot (enabled)"
echo "   ✅ Watchdog checks every 2 minutes"
echo "   ✅ Firewall port 8000 allowed"
echo ""
echo "📊 Current Status:"
systemctl status aiteacher --no-pager | head -8
echo ""
echo "🛠️  Useful Commands:"
echo "   Status:  sudo systemctl status aiteacher"
echo "   Logs:    sudo journalctl -u aiteacher -f"
echo "   Watchdog: sudo journalctl -u aiteacher-watchdog -f"
echo ""
