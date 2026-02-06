#!/bin/bash

# AI Teacher Website - Complete Server Setup Script
# Yeh script server ko properly configure karega

set -e

DIRECTORY="/root/.cursor/worktrees/my-website__SSH__ai-teacher_/ovi"
NGINX_CONFIG="/etc/nginx/sites-available/aiteacher"
NGINX_ENABLED="/etc/nginx/sites-enabled/aiteacher"

echo "🔧 AI Teacher Website Server Setup"
echo "=================================="
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "❌ Please run as root (use sudo)"
    exit 1
fi

# Step 1: Make start script executable
echo "📝 Step 1: Setting up startup script..."
chmod +x "$DIRECTORY/start-server.sh"
echo "✅ Startup script ready"

# Step 2: Setup Nginx (if available)
if command -v nginx >/dev/null 2>&1; then
    echo ""
    echo "📝 Step 2: Configuring Nginx..."
    
    # Copy nginx config
    cp "$DIRECTORY/nginx-config.conf" "$NGINX_CONFIG"
    
    # Create symlink if doesn't exist
    if [ ! -L "$NGINX_ENABLED" ]; then
        ln -s "$NGINX_CONFIG" "$NGINX_ENABLED" 2>/dev/null || true
    fi
    
    # Test nginx config
    if nginx -t 2>/dev/null; then
        echo "✅ Nginx configuration valid"
        echo "🔄 Reloading Nginx..."
        systemctl reload nginx 2>/dev/null || service nginx reload 2>/dev/null || true
        echo "✅ Nginx configured and reloaded"
    else
        echo "⚠️  Nginx config test failed, but continuing..."
    fi
else
    echo "⚠️  Nginx not found, skipping Nginx setup"
fi

# Step 3: Setup firewall (if ufw is available)
if command -v ufw >/dev/null 2>&1; then
    echo ""
    echo "📝 Step 3: Configuring firewall..."
    ufw allow 80/tcp 2>/dev/null || true
    ufw allow 8000/tcp 2>/dev/null || true
    echo "✅ Firewall configured"
fi

# Step 4: Start Python server
echo ""
echo "📝 Step 4: Starting Python HTTP Server..."
cd "$DIRECTORY"

# Stop any existing server on port 8000
pkill -f "python.*http.server.*8000" 2>/dev/null || true
sleep 1

# Start server
nohup python3 -m http.server 8000 -b 0.0.0.0 > /dev/null 2>&1 &
echo "✅ Python server started on port 8000"

echo ""
echo "=================================="
echo "✅ Setup Complete!"
echo ""
echo "🌐 Your website is now accessible at:"
echo "   - http://localhost:8000"
echo "   - http://127.0.0.1:8000"
if [ -f "$NGINX_CONFIG" ]; then
    echo "   - http://147.79.71.51 (via Nginx on port 80)"
fi
echo ""
echo "📋 To manually start server:"
echo "   cd $DIRECTORY && ./start-server.sh"
echo ""
