# Auto-Update Notification Scraper

यह scraper official Rajasthan government websites से automatically data fetch करता है और slider में दिखाता है।

## Features

✅ **Automatic Data Fetching** - Official websites से data automatically fetch होता है  
✅ **Auto-Update** - हर 1 घंटे में automatically update होता है  
✅ **Frontend Auto-Refresh** - Browser में हर 30 मिनट में data refresh होता है  
✅ **Fallback Data** - अगर website fetch नहीं हो पाए तो fallback data use होता है

## Setup Instructions

### 1. Cron Job Setup (Automatic Updates)

```bash
cd /root/my-website
./scraper/setup_cron.sh
```

यह script automatically cron job setup कर देगा जो हर 1 घंटे में scraper run करेगा।

### 2. Manual Run

अगर manually run करना हो:

```bash
cd /root/my-website
python3 scraper/update_notifications.py
```

### 3. Check Logs

Scraper logs देखने के लिए:

```bash
tail -f /root/my-website/scraper/scraper_log.txt
```

## How It Works

1. **Scraper** (`update_notifications.py`):
   - Official websites (RPSC, RSMSSB, Education, WCD) से data fetch करता है
   - HTML parse करके notifications extract करता है
   - `js/server_data.js` file में data save करता है

2. **Frontend** (`home.html`):
   - Page load होने पर `server_data.js` से data load करता है
   - हर 30 मिनट में automatically refresh करता है
   - User जब page पर वापस आता है तो data refresh होता है

3. **Cron Job**:
   - हर 1 घंटे में automatically scraper run होता है
   - Latest data fetch करके update करता है

## Websites Scraped

- **RPSC** - https://rpsc.rajasthan.gov.in
- **RSMSSB** - https://rsmssb.rajasthan.gov.in  
- **Education** - https://education.rajasthan.gov.in
- **WCD** - https://wcd.rajasthan.gov.in

## Troubleshooting

### Scraper नहीं चल रहा?

```bash
# Check Python version
python3 --version

# Check permissions
ls -l scraper/update_notifications.py

# Run manually to see errors
python3 scraper/update_notifications.py
```

### Cron Job नहीं चल रहा?

```bash
# Check cron jobs
crontab -l

# Check cron logs
grep CRON /var/log/syslog

# Re-setup cron
./scraper/setup_cron.sh
```

### Data update नहीं हो रहा?

1. Check `js/server_data.js` file - last updated time देखें
2. Browser cache clear करें (Ctrl+Shift+R)
3. Check browser console for errors

## File Structure

```
scraper/
├── update_notifications.py  # Main scraper script
├── setup_cron.sh            # Cron setup script
├── scraper_log.txt          # Execution logs
└── README.md               # This file
```

## Notes

- Scraper network access के साथ run होना चाहिए
- अगर websites down हों तो fallback data use होगा
- Data format `server_data.js` में JavaScript object के रूप में save होता है
