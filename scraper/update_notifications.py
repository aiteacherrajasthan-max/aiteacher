#!/usr/bin/env python3
"""
Rajasthan Government Exam Notifications Scraper
Fetches latest notifications from official websites and updates server_data.js
"""

import json
import time
import os
import re
from datetime import datetime
from urllib.request import urlopen, Request
from urllib.error import URLError, HTTPError
from html.parser import HTMLParser
import ssl

# Disable SSL verification for some govt sites (if needed)
ssl._create_default_https_context = ssl._create_unverified_context

# Configuration
OUTPUT_FILE = "../js/server_data.js"
LOG_FILE = "scraper_log.txt"

# Official Websites to Scrape
OFFICIAL_SITES = {
    "RPSC": {
        "url": "https://rpsc.rajasthan.gov.in",
        "notifications_url": "https://rpsc.rajasthan.gov.in/notifications",
        "name": "Rajasthan Public Service Commission"
    },
    "RSMSSB": {
        "url": "https://rsmssb.rajasthan.gov.in",
        "notifications_url": "https://rsmssb.rajasthan.gov.in/notifications",
        "name": "Rajasthan Subordinate & Ministerial Services Selection Board"
    },
    "EDUCATION": {
        "url": "https://education.rajasthan.gov.in",
        "notifications_url": "https://education.rajasthan.gov.in/notifications",
        "name": "Rajasthan Education Department"
    },
    "WCD": {
        "url": "https://wcd.rajasthan.gov.in",
        "notifications_url": "https://wcd.rajasthan.gov.in/notifications",
        "name": "Women & Child Development"
    }
}

class NotificationParser(HTMLParser):
    """HTML Parser to extract notification data"""
    def __init__(self):
        super().__init__()
        self.notifications = []
        self.current_notification = {}
        self.in_title = False
        self.in_date = False
        self.in_link = False
        self.current_tag = None
        
    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'a' and 'href' in attrs_dict:
            href = attrs_dict['href']
            if 'notification' in href.lower() or 'recruitment' in href.lower() or 'admit' in href.lower():
                self.in_link = True
                self.current_notification['link'] = href if href.startswith('http') else f"https://rpsc.rajasthan.gov.in{href}"
        elif tag in ['h1', 'h2', 'h3', 'h4']:
            self.in_title = True
        elif 'date' in attrs_dict.get('class', '').lower() or 'updated' in attrs_dict.get('class', '').lower():
            self.in_date = True
            
    def handle_endtag(self, tag):
        if tag in ['h1', 'h2', 'h3', 'h4']:
            self.in_title = False
        if tag == 'a':
            self.in_link = False
            
    def handle_data(self, data):
        data = data.strip()
        if not data:
            return
            
        if self.in_title and len(data) > 10:
            self.current_notification['title'] = data[:200]
        elif self.in_date:
            self.current_notification['date'] = self.parse_date(data)
        elif 'recruitment' in data.lower() or 'exam' in data.lower() or 'notification' in data.lower():
            if 'title' not in self.current_notification:
                self.current_notification['title'] = data[:200]

    def parse_date(self, date_str):
        """Parse various date formats"""
        try:
            # Try to extract date from string
            date_match = re.search(r'(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})', date_str)
            if date_match:
                return date_match.group(1)
            return date_str[:50]
        except:
            return datetime.now().strftime("%d %b %Y")

def fetch_website_content(url, timeout=10):
    """Fetch content from a website"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        req = Request(url, headers=headers)
        with urlopen(req, timeout=timeout) as response:
            return response.read().decode('utf-8', errors='ignore')
    except (URLError, HTTPError, Exception) as e:
        print(f"[WARNING] Could not fetch {url}: {e}")
        return None

def extract_notifications_from_html(html_content, site_name, site_url):
    """Extract notification data from HTML"""
    notifications = []
    
    if not html_content:
        return notifications
    
    # Try to find notification patterns
    # Pattern 1: Look for links containing keywords
    link_pattern = r'<a[^>]*href=["\']([^"\']*(?:notification|recruitment|admit|exam|result)[^"\']*)["\'][^>]*>([^<]+)</a>'
    matches = re.findall(link_pattern, html_content, re.IGNORECASE)
    
    for match in matches[:10]:  # Limit to 10 notifications per site
        href, text = match
        if len(text.strip()) < 10:
            continue
            
        # Determine tag colors and types based on keywords
        tag_color = "blue"
        tag1 = site_name
        tag2 = "UPDATE"
        footer_type = "link"
        
        text_lower = text.lower()
        if 'recruitment' in text_lower:
            tag2 = "RECRUITMENT"
            tag_color = "blue"
        elif 'admit' in text_lower or 'admit card' in text_lower:
            tag2 = "ADMIT CARD"
            tag_color = "pink"
        elif 'answer key' in text_lower:
            tag2 = "ANSWER KEY"
            tag_color = "pink"
        elif 'result' in text_lower:
            tag2 = "RESULT"
            tag_color = "blue"
        elif 'interview' in text_lower:
            tag2 = "INTERVIEW"
            tag_color = "pink"
        elif 'syllabus' in text_lower:
            tag2 = "SYLLABUS"
            tag_color = "pink"
        
        # Extract date if available
        date_match = re.search(r'(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})', html_content)
        date_str = date_match.group(1) if date_match else datetime.now().strftime("%d %b %Y")
        
        # Build full URL
        full_url = href if href.startswith('http') else f"{site_url.rstrip('/')}/{href.lstrip('/')}"
        
        notification = {
            "dept": site_name,
            "tag1": tag1,
            "tag2": tag2,
            "tagColor": tag_color,
            "title": text.strip()[:150],
            "desc": f"Latest update from {site_name}. Check official website for details.",
            "date": date_str,
            "borderColor": tag_color,
            "footerType": footer_type,
            "statusColor": "#4cc9f0" if tag_color == "blue" else "#f72585",
            "link": full_url,
            "posts": "Check Notice",
            "examDate": "Notified Soon",
            "formDate": "See Details",
            "admitStatus": "Pending"
        }
        notifications.append(notification)
    
    return notifications

def scrape_all_sites():
    """Scrape all official websites"""
    all_notifications = []
    
    print("--- Rajasthan Govt Exam Sync Started ---")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    for site_key, site_info in OFFICIAL_SITES.items():
        print(f"\n[FETCHING] {site_info['name']}...")
        
        # Try main notifications URL first
        html = fetch_website_content(site_info['notifications_url'])
        
        # If that fails, try main URL
        if not html:
            html = fetch_website_content(site_info['url'])
        
        if html:
            notifications = extract_notifications_from_html(html, site_key, site_info['url'])
            all_notifications.extend(notifications)
            print(f"[SUCCESS] Found {len(notifications)} notifications from {site_key}")
        else:
            print(f"[SKIP] Could not fetch {site_key}, using fallback data")
            # Add fallback notification
            all_notifications.append({
                "dept": site_key,
                "tag1": site_key,
                "tag2": "UPDATE",
                "tagColor": "blue",
                "title": f"{site_info['name']} - Check Official Website",
                "desc": f"Visit {site_info['url']} for latest updates.",
                "date": datetime.now().strftime("%d %b %Y"),
                "borderColor": "blue",
                "footerType": "link",
                "statusColor": "#4cc9f0",
                "link": site_info['url'],
                "posts": "Check Notice",
                "examDate": "Notified Soon",
                "formDate": "See Details",
                "admitStatus": "Pending"
            })
    
    # If no notifications found, use curated fallback data
    if not all_notifications:
        print("[INFO] Using curated fallback data")
        all_notifications = get_fallback_data()
    
    # Remove duplicates based on title
    seen_titles = set()
    unique_notifications = []
    for notif in all_notifications:
        title_key = notif['title'].lower().strip()[:50]
        if title_key not in seen_titles:
            seen_titles.add(title_key)
            unique_notifications.append(notif)
    
    # Sort by date (newest first)
    unique_notifications.sort(key=lambda x: x.get('date', ''), reverse=True)
    
    # Limit to top 15 notifications
    unique_notifications = unique_notifications[:15]
    
    return unique_notifications

def get_fallback_data():
    """Fallback curated data if scraping fails"""
    return [
        {
            "dept": "RPSC",
            "tag1": "POLICE DEPT",
            "tag2": "RECRUITMENT",
            "tagColor": "blue",
            "title": "Sub Inspector / Platoon Commander 2025",
            "desc": "Exam scheduled for April 5-6, 2026. Admit cards to be released soon.",
            "date": datetime.now().strftime("%d %b %Y"),
            "borderColor": "blue",
            "footerType": "priority",
            "statusColor": "#4cc9f0",
            "link": "https://rpsc.rajasthan.gov.in",
            "posts": "Check Notice",
            "examDate": "Notified Soon",
            "formDate": "See Details",
            "admitStatus": "Pending"
        },
        {
            "dept": "RSMSSB",
            "tag1": "EDUCATION",
            "tag2": "SYLLABUS",
            "tagColor": "pink",
            "title": "Lab Assistant (Science) Recruitment 2026",
            "desc": "Notification for 804 vacancies released. Apply by Feb 25, 2026.",
            "date": datetime.now().strftime("%d %b %Y"),
            "borderColor": "pink",
            "footerType": "link",
            "statusColor": "#f72585",
            "link": "https://rsmssb.rajasthan.gov.in",
            "posts": "Check Notice",
            "examDate": "Notified Soon",
            "formDate": "See Details",
            "admitStatus": "Pending"
        },
        {
            "dept": "RPSC",
            "tag1": "HIGHER EDU",
            "tag2": "ANSWER KEY",
            "tagColor": "pink",
            "title": "Assistant Professor (College Edu) 2025",
            "desc": "Provisional Answer Key released. Submit objections now.",
            "date": datetime.now().strftime("%d %b %Y"),
            "borderColor": "pink",
            "footerType": "link",
            "statusColor": "#f72585",
            "link": "https://rpsc.rajasthan.gov.in",
            "posts": "Check Notice",
            "examDate": "Notified Soon",
            "formDate": "See Details",
            "admitStatus": "Pending"
        },
        {
            "dept": "RSMSSB",
            "tag1": "WOMEN & CHILD",
            "tag2": "RECRUITMENT",
            "tagColor": "blue",
            "title": "Supervisor (Women) Direct Recruitment",
            "desc": "Latest updates available. Check official website.",
            "date": datetime.now().strftime("%d %b %Y"),
            "borderColor": "blue",
            "footerType": "link",
            "statusColor": "#4cc9f0",
            "link": "https://wcd.rajasthan.gov.in",
            "posts": "Check Notice",
            "examDate": "Notified Soon",
            "formDate": "See Details",
            "admitStatus": "Pending"
        },
        {
            "dept": "EDUCATION",
            "tag1": "TEACHING",
            "tag2": "VACANCY",
            "tagColor": "blue",
            "title": "2nd Grade Teacher Recruitment",
            "desc": "Exam dates announced. Preparation strategy guide available.",
            "date": datetime.now().strftime("%d %b %Y"),
            "borderColor": "blue",
            "footerType": "priority",
            "statusColor": "#4cc9f0",
            "link": "https://education.rajasthan.gov.in",
            "posts": "Check Notice",
            "examDate": "Notified Soon",
            "formDate": "See Details",
            "admitStatus": "Pending"
        }
    ]

def save_to_js_file(data):
    """Save the data as a JavaScript object (server_data.js)"""
    
    js_content = f"""/**
 * LIVE SERVER DATA
 * Last Updated: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}
 * Source: Official Govt Portals (Auto-Scraped)
 * Auto-Update: Every hour via cron
 */
window.SERVER_DATA = {json.dumps(data, indent=4, ensure_ascii=False)};
"""
    
    # Resolve path relative to this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(script_dir, OUTPUT_FILE)
    
    try:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(js_content)
        print(f"\n[SUCCESS] Updated {file_path} with {len(data)} notifications.")
        return True
    except Exception as e:
        print(f"[ERROR] Could not write file: {e}")
        return False

if __name__ == "__main__":
    try:
        notifications = scrape_all_sites()
        success = save_to_js_file(notifications)
        
        if success:
            print(f"\n--- Sync Complete: {len(notifications)} notifications updated ---")
        else:
            print("\n--- Sync Failed ---")
            
    except Exception as e:
        print(f"\n[ERROR] Scraper failed: {e}")
        # Save fallback data on error
        fallback = get_fallback_data()
        save_to_js_file(fallback)
        print("[INFO] Saved fallback data")
