#!/bin/bash

# Define project root
PROJECT_DIR="/root/my-website"

# Navigate to project directory
cd "$PROJECT_DIR" || exit

# Run the Python Scraper
python3 scraper/update_notifications.py

# Log execution (Optional)
echo "[$(date)] Scraper ran successfully." >> scraper/scraper_log.txt
