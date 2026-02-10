#!/bin/bash
# Setup cron job for automatic notification updates

PROJECT_DIR="/root/my-website"
CRON_LOG="$PROJECT_DIR/scraper/scraper_log.txt"

# Create cron job to run every hour
CRON_JOB="0 * * * * cd $PROJECT_DIR && /usr/bin/python3 $PROJECT_DIR/scraper/update_notifications.py >> $CRON_LOG 2>&1"

# Check if cron job already exists
if crontab -l 2>/dev/null | grep -q "update_notifications.py"; then
    echo "Cron job already exists. Removing old entry..."
    crontab -l 2>/dev/null | grep -v "update_notifications.py" | crontab -
fi

# Add new cron job
(crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -

echo "✅ Cron job setup complete!"
echo "📅 Scraper will run every hour automatically"
echo "📝 Logs: $CRON_LOG"
echo ""
echo "Current cron jobs:"
crontab -l | grep -E "(update_notifications|#)"
