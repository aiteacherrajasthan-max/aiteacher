#!/bin/bash
# Port 80 Diagnostic Script
# Ye script chalao aur output share karo

echo "=========================================="
echo "Port 80 (HTTP) Diagnostic"
echo "=========================================="
echo ""

echo "[1] Nginx Status:"
if systemctl is-active --quiet nginx; then
    echo "✅ Nginx is running"
    systemctl status nginx --no-pager | head -5
else
    echo "❌ Nginx is NOT running"
fi
echo ""

echo "[2] Port 80 Listening Check:"
if command -v ss >/dev/null 2>&1; then
    PORT80=$(ss -tlnp | grep :80)
    if [ -n "$PORT80" ]; then
        echo "✅ Port 80 is listening:"
        echo "$PORT80"
    else
        echo "❌ Port 80 NOT listening"
    fi
elif command -v netstat >/dev/null 2>&1; then
    PORT80=$(netstat -tlnp | grep :80)
    if [ -n "$PORT80" ]; then
        echo "✅ Port 80 is listening:"
        echo "$PORT80"
    else
        echo "❌ Port 80 NOT listening"
    fi
fi
echo ""

echo "[3] Localhost Test (Port 80):"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://127.0.0.1/ 2>/dev/null || echo "000")
if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ Localhost works: HTTP $HTTP_CODE"
else
    echo "❌ Localhost FAILED: HTTP $HTTP_CODE"
fi
echo ""

echo "[4] Public IP Test from VPS (Port 80):"
PUBLIC_IP=$(curl -s --max-time 5 https://api.ipify.org 2>/dev/null || echo "unknown")
echo "   Public IP: $PUBLIC_IP"
if [ "$PUBLIC_IP" != "unknown" ]; then
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 http://$PUBLIC_IP/ 2>/dev/null || echo "000")
    if [ "$HTTP_CODE" = "200" ]; then
        echo "✅ Public IP accessible from VPS: HTTP $HTTP_CODE"
    else
        echo "❌ Public IP NOT accessible from VPS: HTTP $HTTP_CODE"
        echo "   (This is normal - firewall blocks external access)"
    fi
fi
echo ""

echo "[5] Nginx Config Check:"
if [ -f "/etc/nginx/sites-enabled/aiteacher" ]; then
    echo "✅ Nginx config exists"
    echo "   Config file: /etc/nginx/sites-enabled/aiteacher"
    echo "   Root directory: $(grep '^[[:space:]]*root' /etc/nginx/sites-enabled/aiteacher | awk '{print $2}' | tr -d ';')"
else
    echo "❌ Nginx config NOT found"
fi
echo ""

echo "[6] File Permissions Check:"
if [ -r "/root/my-website/index.html" ]; then
    echo "✅ index.html is readable"
else
    echo "❌ index.html NOT readable"
fi
if [ -r "/root/my-website/dashboard.html" ]; then
    echo "✅ dashboard.html is readable"
else
    echo "❌ dashboard.html NOT readable"
fi
echo ""

echo "[7] Recent Nginx Access Logs:"
if [ -f "/var/log/nginx/aiteacher-access.log" ]; then
    echo "   Last 5 access entries:"
    tail -5 /var/log/nginx/aiteacher-access.log 2>/dev/null || echo "   No entries yet"
else
    echo "   ⚠️  Access log not found"
fi
echo ""

echo "[8] Recent Nginx Error Logs:"
if [ -f "/var/log/nginx/aiteacher-error.log" ]; then
    ERROR_COUNT=$(tail -20 /var/log/nginx/aiteacher-error.log 2>/dev/null | wc -l)
    if [ "$ERROR_COUNT" -gt 0 ]; then
        echo "   Last 5 error entries:"
        tail -5 /var/log/nginx/aiteacher-error.log 2>/dev/null
    else
        echo "   ✅ No recent errors"
    fi
else
    echo "   ⚠️  Error log not found"
fi
echo ""

echo "=========================================="
echo "🔍 DIAGNOSIS:"
echo "=========================================="
echo ""
echo "Agar server-side sab kuch OK hai (✅) but browser se timeout aa raha hai,"
echo "to ye Hostinger firewall issue hai."
echo ""
echo "SOLUTION - Hostinger Firewall Check:"
echo "1. Hostinger panel → Security → Firewall Configuration"
echo "2. Verify port 80 rule exists:"
echo "   Action: Accept, Protocol: TCP, Port: 80, Source: Any"
echo "3. Agar rule hai but kaam nahi kar raha:"
echo "   → Rule ko DELETE karo"
echo "   → Phir se ADD karo (same settings)"
echo "   → SAVE/APPLY button click karo"
echo "4. 2-3 minute wait karo (firewall rules propagate hone me time lagta hai)"
echo "5. Browser me try karo: http://147.79.71.51"
echo ""
echo "ALTERNATIVE: Agar port 80 rule properly apply nahi ho raha,"
echo "Hostinger support se contact karo - firewall rule apply karne ke liye."
echo ""
