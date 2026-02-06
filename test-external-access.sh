#!/bin/bash
# External Access Test Script
# Ye script external services se test karega ki port 80 accessible hai ya nahi

echo "=========================================="
echo "External Access Test - Port 80"
echo "=========================================="
echo ""

echo "[1] Testing from VPS itself:"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 http://147.79.71.51/ 2>/dev/null || echo "000")
if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ VPS se access ho raha hai: HTTP $HTTP_CODE"
else
    echo "❌ VPS se access nahi ho raha: HTTP $HTTP_CODE"
fi
echo ""

echo "[2] Testing via external proxy (if available):"
echo "   Trying via proxy service..."
PROXY_RESULT=$(curl -s --max-time 15 "https://api.allorigins.win/raw?url=http://147.79.71.51/" 2>&1 | head -c 50)
if [ -n "$PROXY_RESULT" ] && [ "$PROXY_RESULT" != "" ]; then
    echo "✅ External proxy se access ho raha hai"
    echo "   First 50 chars: $PROXY_RESULT"
else
    echo "❌ External proxy se access nahi ho raha (timeout)"
    echo "   → Ye confirm karta hai ki Hostinger firewall port 80 ko block kar raha hai"
fi
echo ""

echo "[3] Nginx Status:"
if systemctl is-active --quiet nginx; then
    echo "✅ Nginx running"
else
    echo "❌ Nginx NOT running"
fi
echo ""

echo "[4] Port 80 Listening:"
if ss -tlnp | grep -q ":80"; then
    echo "✅ Port 80 listening"
    ss -tlnp | grep :80
else
    echo "❌ Port 80 NOT listening"
fi
echo ""

echo "=========================================="
echo "🔍 CONCLUSION:"
echo "=========================================="
echo ""
if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ Server-side sab kuch OK hai"
    echo ""
    echo "❌ Browser se timeout = Hostinger Firewall Issue"
    echo ""
    echo "SOLUTION:"
    echo "1. Hostinger panel → Security → Firewall"
    echo "2. Port 80 rule ko DELETE karo (agar hai)"
    echo "3. Naya rule ADD karo:"
    echo "   - Action: Accept"
    echo "   - Protocol: TCP"
    echo "   - Port: 80"
    echo "   - Source: Any"
    echo "4. SAVE/APPLY button click karo (IMPORTANT!)"
    echo "5. 2-3 minute wait karo"
    echo "6. Browser me try karo: http://147.79.71.51"
    echo "   (Port 8000 mat use karo!)"
else
    echo "❌ Server-side issue hai - nginx check karo"
fi
echo ""
