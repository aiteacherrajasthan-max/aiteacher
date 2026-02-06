#!/bin/bash
# Nginx Setup Script - Port 80 (HTTP) - NO PORT NUMBER NEEDED!
# Ye script chalao aur website http://147.79.71.51 pe chalegi (port 8000 ki zaroorat nahi)

set -e

echo "=========================================="
echo "Nginx Setup - Port 80 (HTTP)"
echo "URL: http://147.79.71.51 (NO PORT NUMBER!)"
echo "=========================================="
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "⚠️  Root access chahiye. 'sudo' ke saath chalao:"
    echo "   sudo ./setup-nginx-port80.sh"
    exit 1
fi

cd /root/my-website

echo "[1/6] Checking if nginx is installed..."
if ! command -v nginx >/dev/null 2>&1; then
    echo "   → Nginx install nahi hai. Installing..."
    apt-get update -qq
    apt-get install -y nginx >/dev/null 2>&1
    echo "   ✅ Nginx installed"
else
    echo "   ✅ Nginx already installed"
fi

echo "[2/6] Stopping default nginx site..."
rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
echo "   ✅ Default site disabled"

echo "[3/6] Creating nginx config..."
cat > /etc/nginx/sites-available/aiteacher << 'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name 147.79.71.51 _;
    root /root/my-website;
    index index.html dashboard.html;

    # Logging
    access_log /var/log/nginx/aiteacher-access.log;
    error_log /var/log/nginx/aiteacher-error.log;

    # Main location
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Static files caching
    location ~* \.(css|js|html|ico|png|jpg|jpeg|gif|svg|woff|woff2|json)$ {
        expires 7d;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
}
EOF

echo "   ✅ Config created"

echo "[4/6] Enabling nginx site..."
ln -sf /etc/nginx/sites-available/aiteacher /etc/nginx/sites-enabled/aiteacher
echo "   ✅ Site enabled"

echo "[5/6] Testing nginx config..."
if nginx -t >/dev/null 2>&1; then
    echo "   ✅ Config test passed"
else
    echo "   ❌ Config test failed. Showing errors:"
    nginx -t
    exit 1
fi

echo "[6/6] Reloading nginx..."
systemctl reload nginx
sleep 2

# Verify nginx is running
if systemctl is-active --quiet nginx; then
    echo "   ✅ Nginx running"
else
    echo "   ⚠️  Starting nginx..."
    systemctl start nginx
    sleep 2
    if systemctl is-active --quiet nginx; then
        echo "   ✅ Nginx started"
    else
        echo "   ❌ Nginx start failed"
        exit 1
    fi
fi

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "🌐 Access your website:"
echo "   → http://147.79.71.51"
echo "   → http://147.79.71.51/dashboard.html"
echo ""
echo "✨ Ab port number ki zaroorat nahi hai!"
echo ""
echo "📊 Status Check:"
systemctl status nginx --no-pager -l | head -10 || true
echo ""
echo "🔧 Useful Commands:"
echo "   Status:  sudo systemctl status nginx"
echo "   Restart: sudo systemctl restart nginx"
echo "   Logs:    sudo tail -f /var/log/nginx/aiteacher-access.log"
echo ""
