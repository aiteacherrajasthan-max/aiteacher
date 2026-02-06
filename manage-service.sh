#!/bin/bash
# AI Teacher Service Management Script
# Usage: ./manage-service.sh [start|stop|restart|status|enable|disable]

set -e

SERVICE_NAME="aiteacher"
ACTION="${1:-status}"

case "$ACTION" in
    start)
        echo "Starting $SERVICE_NAME service..."
        sudo systemctl start $SERVICE_NAME
        sudo systemctl status $SERVICE_NAME --no-pager
        ;;
    stop)
        echo "Stopping $SERVICE_NAME service..."
        sudo systemctl stop $SERVICE_NAME
        echo "Service stopped."
        ;;
    restart)
        echo "Restarting $SERVICE_NAME service..."
        sudo systemctl restart $SERVICE_NAME
        sudo systemctl status $SERVICE_NAME --no-pager
        ;;
    status)
        echo "Checking $SERVICE_NAME service status..."
        sudo systemctl status $SERVICE_NAME --no-pager
        echo ""
        echo "Service is listening on:"
        ss -tlnp | grep :8000 || echo "Port 8000 not listening"
        ;;
    enable)
        echo "Enabling $SERVICE_NAME to start on boot..."
        sudo systemctl enable $SERVICE_NAME
        echo "Service enabled for auto-start on boot."
        ;;
    disable)
        echo "Disabling $SERVICE_NAME from auto-start..."
        sudo systemctl disable $SERVICE_NAME
        echo "Service disabled (will not start on boot)."
        ;;
    logs)
        echo "Showing recent logs..."
        sudo journalctl -u $SERVICE_NAME -n 50 --no-pager
        ;;
    *)
        echo "Usage: $0 [start|stop|restart|status|enable|disable|logs]"
        echo ""
        echo "Current status:"
        sudo systemctl status $SERVICE_NAME --no-pager | head -5
        exit 1
        ;;
esac
