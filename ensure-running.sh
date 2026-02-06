#!/bin/bash
# Ensure Server Running Script - Server ko guarantee karta hai ki chalega
# Ye script automatically server ko start/restart karega agar band ho

cd /root/my-website

# Check if service is running
if ! systemctl is-active --quiet aiteacher; then
    echo "⚠️  Service not running. Starting..."
    sudo systemctl start aiteacher
    sleep 2
    
    if systemctl is-active --quiet aiteacher; then
        echo "✅ Service started successfully!"
    else
        echo "❌ Failed to start service. Restarting..."
        sudo systemctl restart aiteacher
        sleep 3
        
        if systemctl is-active --quiet aiteacher; then
            echo "✅ Service restarted successfully!"
        else
            echo "❌ Service still not running. Check logs:"
            sudo journalctl -u aiteacher -n 20
            exit 1
        fi
    fi
else
    # Service is running, verify port
    if ! ss -tlnp 2>/dev/null | grep -q ":8000"; then
        echo "⚠️  Service running but port not listening. Restarting..."
        sudo systemctl restart aiteacher
        sleep 3
    fi
fi

echo "✅ Server is running on http://147.79.71.51:8000"
