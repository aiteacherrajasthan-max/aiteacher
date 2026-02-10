#!/bin/bash
# Jio se site chal rahi hai, Airtel se nahi - ye script server side verify karta hai
# Airtel pe check karne ke steps niche AIRTEL_STEPS.txt me hain

echo "=========================================="
echo "Server check (Jio vs Airtel issue)"
echo "=========================================="
echo ""

echo "[1] Port 80 (Nginx):"
if ss -tlnp 2>/dev/null | grep -q ":80 "; then
    echo "   ✅ Port 80 listening"
else
    echo "   ❌ Port 80 NOT listening"
fi

echo "[2] Port 8000 (Python server):"
if ss -tlnp 2>/dev/null | grep -q ":8000 "; then
    echo "   ✅ Port 8000 listening"
else
    echo "   ❌ Port 8000 NOT listening"
fi

echo "[3] Server IP:"
echo "   → 147.79.71.51 (ye IP Jio/Airtel dono ko dikhti hai)"
echo ""

echo "=========================================="
echo "Airtel se kaise check karein:"
echo "=========================================="
echo ""
echo "1. Port 80 use karo (Airtel kabhi kabhi port 8000 block karta hai):"
echo "   http://147.79.71.51   (bina :8000)"
echo ""
echo "2. Airtel mobile/data pe phone me try karo:"
echo "   - Chrome: http://147.79.71.51"
echo "   - Agar nahi khula: Settings → DNS change karo → 8.8.8.8 (Google)"
echo ""
echo "3. PC pe Airtel broadband: CMD/terminal me:"
echo "   ping 147.79.71.51"
echo "   curl -I http://147.79.71.51"
echo "   Agar timeout = Airtel is taraf se block/routing issue."
echo ""
echo "4. Quick workaround: User Airtel pe VPN use kare (Jio se chal raha hai to server OK hai)."
echo ""
