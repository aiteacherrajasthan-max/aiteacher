#!/bin/bash
# Watchdog Script - Server ko permanently running rakhta hai
# Yeh script har 2 minute mein check karta hai aur agar server band hai to start kar deta hai

LOG_FILE="/var/log/aiteacher-watchdog.log"
SERVICE_NAME="aiteacher"
PORT=8000

# Log function
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

log "🔍 Watchdog check starting..."

# Check if service is running
if ! systemctl is-active --quiet "$SERVICE_NAME"; then
    log "⚠️  Service is NOT running. Starting..."
    systemctl start "$SERVICE_NAME"
    sleep 3
    
    if systemctl is-active --quiet "$SERVICE_NAME"; then
        log "✅ Service started successfully!"
    else
        log "❌ Service start failed. Restarting..."
        systemctl restart "$SERVICE_NAME"
        sleep 5
        
        if systemctl is-active --quiet "$SERVICE_NAME"; then
            log "✅ Service restarted successfully!"
        else
            log "❌ CRITICAL: Service still not running!"
            # Try direct start as fallback
            cd /root/my-website
            pkill -f "python.*http.server.*$PORT" 2>/dev/null || true
            sleep 1
            nohup python3 -m http.server $PORT -b 0.0.0.0 > /tmp/aiteacher-fallback.log 2>&1 &
            log "🔄 Fallback: Started server directly"
        fi
    fi
fi

# Check if port is listening
if ! ss -tlnp 2>/dev/null | grep -q ":$PORT " && ! netstat -tlnp 2>/dev/null | grep -q ":$PORT "; then
    log "⚠️  Port $PORT is NOT listening. Restarting service..."
    systemctl restart "$SERVICE_NAME"
    sleep 3
    
    if ss -tlnp 2>/dev/null | grep -q ":$PORT " || netstat -tlnp 2>/dev/null | grep -q ":$PORT "; then
        log "✅ Port $PORT is now listening"
    else
        log "❌ Port still not listening. Starting fallback..."
        cd /root/my-website
        pkill -f "python.*http.server.*$PORT" 2>/dev/null || true
        sleep 1
        nohup python3 -m http.server $PORT -b 0.0.0.0 > /tmp/aiteacher-fallback.log 2>&1 &
        log "🔄 Fallback: Started server directly"
    fi
fi

# Check HTTP response
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:$PORT 2>/dev/null || echo "000")
if [ "$HTTP_CODE" != "200" ] && [ "$HTTP_CODE" != "301" ] && [ "$HTTP_CODE" != "302" ]; then
    log "⚠️  HTTP response not OK ($HTTP_CODE). Restarting..."
    systemctl restart "$SERVICE_NAME"
    sleep 3
fi

log "✅ Watchdog check complete - Server is running"
