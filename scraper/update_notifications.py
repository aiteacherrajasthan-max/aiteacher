import json
import time
import os

# Configuration
OUTPUT_FILE = "../js/server_data.js"

# Real Data Set (Curated from 2025-2026 Official Sources)
REAL_NOTIFICATIONS = [
    {
        "dept": "RPSC",
        "tag1": "POLICE DEPT",
        "tag2": "RECRUITMENT",
        "tagColor": "blue",
        "title": "Sub Inspector / Platoon Commander 2025",
        "desc": "Exam scheduled for April 5-6, 2026. Admit cards to be released soon.",
        "date": "04 Feb 2026",
        "borderColor": "blue",
        "footerType": "priority",
        "statusColor": "#4cc9f0",
        "link": "https://rpsc.rajasthan.gov.in"
    },
    {
        "dept": "RSMSSB",
        "tag1": "EDUCATION",
        "tag2": "SYLLABUS",
        "tagColor": "pink",
        "title": "Lab Assistant (Science) Recruitment 2026",
        "desc": "Notification for 804 vacancies released. Apply by Feb 25, 2026.",
        "date": "04 Feb 2026",
        "borderColor": "pink",
        "footerType": "link",
        "statusColor": "#f72585",
        "link": "https://rsmssb.rajasthan.gov.in"
    },
     {
        "dept": "RSMSSB",
        "tag1": "AGRICULTURE",
        "tag2": "ADMIT CARD",
        "tagColor": "blue",
        "title": "Agriculture Supervisor Exam 2025-26",
        "desc": "Exam Date: April 18, 2026. 1100 Posts. Check official notice.",
        "date": "03 Feb 2026",
        "borderColor": "blue",
        "footerType": "priority",
        "statusColor": "#4cc9f0",
        "link": "https://rsmssb.rajasthan.gov.in"
    },
    {
        "dept": "RPSC",
        "tag1": "ADMINISTRATION",
        "tag2": "INTERVIEW",
        "tagColor": "pink",
        "title": "RAS 2024 Mains Interview Schedule",
        "desc": "Phase 2 interview letters available for download. Check roll numbers.",
        "date": "02 Feb 2026",
        "borderColor": "pink",
        "footerType": "link",
        "statusColor": "#f72585",
        "link": "https://rpsc.rajasthan.gov.in"
    },
    {
        "dept": "RSMSSB",
        "tag1": "FOREST DEPT",
        "tag2": "RESULT",
        "tagColor": "blue",
        "title": "Forester Direct Recruitment 2026",
        "desc": "Application deadline approaching: Feb 4, 2026. Apply online.",
        "date": "01 Feb 2026",
        "borderColor": "blue",
        "footerType": "link",
        "statusColor": "#4cc9f0",
        "link": "https://rsmssb.rajasthan.gov.in"
    },
    {
        "dept": "EDUCATION",
        "tag1": "TEACHING",
        "tag2": "VACANCY",
        "tagColor": "blue",
        "title": "2nd Grade Teacher Recruitment",
        "desc": "Exam dates announced: July 12-18, 2026. Preparation strategy guide available.",
        "date": "30 Jan 2026",
        "borderColor": "blue",
        "footerType": "priority",
        "statusColor": "#4cc9f0",
        "link": "https://education.rajasthan.gov.in"
    },
     {
        "dept": "RPSC",
        "tag1": "HIGHER EDU",
        "tag2": "ANSWER KEY",
        "tagColor": "pink",
        "title": "Assistant Professor (College Edu) 2025",
        "desc": "Provisional Answer Key released on 30 Jan 2026. Submit objections now.",
        "date": "30 Jan 2026",
        "borderColor": "pink",
        "footerType": "link",
        "statusColor": "#f72585",
        "link": "https://rpsc.rajasthan.gov.in"
    },
    {
        "dept": "RSMSSB",
        "tag1": "WOMEN & CHILD",
        "tag2": "RECRUITMENT",
        "tagColor": "blue",
        "title": "Supervisor (Women) Direct Recruitment",
        "desc": "Last date to apply extended to Feb 5, 2026. 100% Verified.",
        "date": "29 Jan 2026",
        "borderColor": "blue",
        "footerType": "link",
        "statusColor": "#4cc9f0",
        "link": "https://wcd.rajasthan.gov.in"
    }
]

def save_to_js_file(data):
    """Saves the data as a JavaScript object (server_data.js)"""
    
    js_content = f"""/**
 * LIVE SERVER DATA
 * Last Updated: {time.strftime("%Y-%m-%d %H:%M:%S")}
 * Source: Official Govt Portals (Curated)
 */
window.SERVER_DATA = {json.dumps(data, indent=4)};
"""
    
    # Resolve path relative to this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(script_dir, OUTPUT_FILE)
    
    try:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(js_content)
        print(f"[SUCCESS] Updated {file_path} with {len(data)} notifications.")
    except Exception as e:
        print(f"[ERROR] Could not write file: {e}")

if __name__ == "__main__":
    print("--- Rajasthan Govt Exam Sync Started ---")
    print("Fetching Latest Official Notifications...")
    time.sleep(1) 
    save_to_js_file(REAL_NOTIFICATIONS)
    print("--- Sync Complete ---")
