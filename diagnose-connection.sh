#!/bin/bash
# Connection Diagnostic Script - Port 8000 Issue
# Ye script chalao aur output share karo

echo "=========================================="
echo "Connection Diagnostic - Port 8000"
echo "=========================================="
echo ""

echo "[1] Server Process Check:"
ps aux | grep -E "python3.*http.server.*8000" | grep -v grep || echo "❌ Server process NOT running"
echo ""

echo "[2] Port Listening Check:"
if command -v ss >/dev/null 2>&1; then
    ss -tlnp | grep :8000 || echo "❌ Port 8000 NOT listening"
elif command -v netstat >/dev/null 2>&1; then
    netstat -tlnp | grep :8000 || echo "❌ Port 8000 NOT listening"
else
    echo "⚠️  ss/netstat not available"
fi
echo ""

echo "[3] Localhost Test:"
if curl -s -o /dev/null -w "HTTP Status: %{http_code}\n" --max-time 3 http://127.0.0.1:8000/ >/dev/null 2>&1; then
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://127.0.0.1:8000/)
    echo "✅ Localhost works: HTTP $HTTP_CODE"
else
    echo "❌ Localhost FAILED"
fi
echo ""

echo "[4] Public IP Test (from VPS):"
PUBLIC_IP=$(curl -s --max-time 5 https://api.ipify.org 2>/dev/null || echo "unknown")
echo "   Public IP: $PUBLIC_IP"
if [ "$PUBLIC_IP" != "unknown" ]; then
    if curl -s -o /dev/null -w "HTTP Status: %{http_code}\n" --max-time 5 http://$PUBLIC_IP:8000/ >/dev/null 2>&1; then
        HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 http://$PUBLIC_IP:8000/)
        echo "✅ Public IP accessible from VPS: HTTP $HTTP_CODE"
    else
        echo "❌ Public IP NOT accessible from VPS (firewall issue likely)"
    fi
fi
echo ""

echo "[5] OS Firewall Check (iptables):"
if command -v iptables >/dev/null 2>&1; then
    echo "   Checking iptables rules for port 8000:"
    iptables -L -n 2>/dev/null | grep -E "8000|ACCEPT.*tcp" | head -5 || echo "   ⚠️  Cannot check iptables (permission issue or no rules)"
else
    echo "   ℹ️  iptables not available"
fi
echo ""

echo "[6] UFW Check:"
if command -v ufw >/dev/null 2>&1; then
    ufw status 2>/dev/null | grep -E "Status|8000" || echo "   ℹ️  UFW not active or port 8000 not configured"
else
    echo "   ℹ️  UFW not installed"
fi
echo ""

echo "[7] Systemd Service Status:"
if systemctl list-units --type=service 2>/dev/null | grep -q aiteacher; then
    systemctl status aiteacher --no-pager -l | head -15 || echo "   ⚠️  Cannot check service status"
else
    echo "   ℹ️  aiteacher service not found"
fi
echo ""

echo "[8] Network Interface Binding:"
if command -v ss >/dev/null 2>&1; then
    ss -tlnp | grep :8000 | grep -E "0.0.0.0|::" || echo "   ⚠️  Port might not be bound to 0.0.0.0"
elif command -v netstat >/dev/null 2>&1; then
    netstat -tlnp | grep :8000 | grep -E "0.0.0.0|::" || echo "   ⚠️  Port might not be bound to 0.0.0.0"
fi
echo ""

echo "=========================================="
echo "🔍 DIAGNOSIS:"
echo "=========================================="
echo ""
echo "Agar 'Public IP NOT accessible from VPS' dikha raha hai,"
echo "to Hostinger firewall rule properly apply nahi hua hai."
echo ""
echo "SOLUTION:"
echo "1. Hostinger panel → Firewall → Port 8000 rule ko 'Edit' karo"
echo "2. 'Save' ya 'Apply' button click karo"
echo "3. 1-2 minute wait karo"
echo "4. Phir browser se try karo: http://147.79.71.51:8000"
echo ""
echo "Agar phir bhi nahi chalega, Hostinger support se contact karo."
echo ""
