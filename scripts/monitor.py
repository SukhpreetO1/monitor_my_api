import os
import re
import time
import requests
import subprocess
import json
from dotenv import load_dotenv
from datetime import datetime
from pathlib import Path
from pymongo import MongoClient

# Load environment variables
load_dotenv()

# Postman API Key
API_KEY = os.getenv("POSTMAN_API_KEY")

# Collection UIDs you want to monitor (comma-separated in .env)
COLLECTIONS = os.getenv("COLLECTIONS", "").split(",")

# Base URL
BASE_URL = "https://api.getpostman.com"

# Sleep time between runs (1 hour = 3600 seconds)
SLEEP_SECONDS = int(os.getenv("CHECK_INTERVAL", 3600))

# Reports base directory
REPORTS_DIR = os.getenv("REPORTS_DIR", "reports")

# MongoDB setup
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB = os.getenv("MONGO_DB", "api_monitoring")
client = MongoClient(MONGO_URI)
db = client[MONGO_DB]
reports_collection = db["reports"]


def get_run_dir():
    """Get today's hourly reports directory, e.g. reports/10 September 2025/12 AM."""
    today_str = datetime.now().strftime("%d %B %Y")
    hour_str = datetime.now().strftime("%I %p")  # e.g., 01 AM
    dir_path = Path(REPORTS_DIR) / today_str / hour_str
    dir_path.mkdir(parents=True, exist_ok=True)
    return dir_path


def log_message(log_file, message):
    """Write message to both console and log file."""
    print(message)
    with open(log_file, "a") as f:
        f.write(message + "\n")


def download_collection(collection_uid, run_dir, log_file):
    """Download a Postman collection JSON file and save it."""
    headers = {"X-Api-Key": API_KEY}
    url = f"{BASE_URL}/collections/{collection_uid.strip()}"
    response = requests.get(url, headers=headers)
    response.raise_for_status()
    collection = response.json()["collection"]

    collection_file = run_dir / "collection.json"
    with open(collection_file, "w") as f:
        json.dump(collection, f)

    log_message(log_file, f"📂 Saved collection to {collection_file}")
    return collection_file


def extract_channel_id(req_url):
    """Extract numeric channel_id from URL dict or string."""
    channel_id = None
    try:
        if isinstance(req_url, dict):
            # Case 1: Newman structured URL
            path_segments = req_url.get("path", [])
            for seg in path_segments:
                match = re.search(r"channel_(\d+)", seg)
                if match:
                    channel_id = int(match.group(1))
                    break
        elif isinstance(req_url, str):
            # Case 2: Raw URL string
            match = re.search(r"channel_(\d+)", req_url)
            if match:
                channel_id = int(match.group(1))
    except Exception:
        pass
    return channel_id


def save_json(filepath, data):
    filepath.parent.mkdir(parents=True, exist_ok=True)
    with open(filepath, "w") as f:
        json.dump(data, f, indent=2)


def run_collection_with_newman(collection_file, run_dir, log_file):
    """Run collection with Newman and capture results + per-channel summaries."""
    report_file = run_dir / "report.json"

    try:
        result = subprocess.run(
            ["newman", "run", str(collection_file), "--reporters", "cli,json",
             "--reporter-json-export", str(report_file)],
            capture_output=True, text=True, check=True
        )
        log_message(log_file, result.stdout)

        with open(report_file) as f:
            report = json.load(f)

        run_stats = report.get("run", {}).get("stats", {})
        timings = report.get("run", {}).get("timings", {})

        channel_data = {}
        channel_overview = {
            "total_channels": 0,
            "all_channel_ids": [],
            "channels": []
        }

        for execution in report.get("run", {}).get("executions", []):
            req_name = execution.get("item", {}).get("name")

            # Normalize request URL
            req_url = None
            try:
                req_url_data = execution.get("request", {}).get("url")
                if isinstance(req_url_data, dict):
                    req_url = req_url_data
                else:
                    req_url = str(req_url_data)
            except Exception:
                req_url = None

            channel_id = extract_channel_id(req_url) or "unknown"
            res = execution.get("response", {})
            status = res.get("code")

            record = {
                "request": req_name,
                "url": req_url,
                "channel_id": channel_id,
                "status": status,
                "response_time": res.get("responseTime")
            }

            if channel_id not in channel_data:
                log_message(log_file, f"▶️ API of Channel {channel_id} has started")
                channel_data[channel_id] = {
                    "summary": {
                        "collection": report.get("collection", {}).get("info", {}).get("name"),
                        "collection_uid": report.get("collection", {}).get("info", {}).get("uid"),
                        "channel_id": channel_id,
                        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                        "stats": run_stats,
                        "timings": timings,
                        "executed": 0,
                        "passed": 0,
                        "failed": 0,
                        "failures": []
                    },
                    "success": [],
                    "failed": []
                }

            channel_data[channel_id]["summary"]["executed"] += 1

            if not status or not (200 <= status < 300):
                channel_data[channel_id]["summary"]["failed"] += 1
                channel_data[channel_id]["summary"]["failures"].append({
                    "request": req_name,
                    "url": req_url
                })
                channel_data[channel_id]["failed"].append(record)
            else:
                channel_data[channel_id]["summary"]["passed"] += 1
                channel_data[channel_id]["success"].append(record)

        # Save per-channel files
        for channel_id, data in channel_data.items():
            chan_dir = run_dir / f"channel_{channel_id}"
            save_json(chan_dir / "summary.json", data["summary"])
            save_json(chan_dir / "success.json", data["success"])
            save_json(chan_dir / "failed.json", data["failed"])
            save_json(chan_dir / "report.json", report)

            reports_collection.insert_one(data["summary"])

            log_message(log_file, f"✅ API of Channel {channel_id} has completed")
            log_message(log_file, f"💾 Channel {channel_id} summary inserted into MongoDB")

            # Add to channel overview
            channel_overview["all_channel_ids"].append(channel_id)
            status_text = "Success" if data["summary"]["failed"] == 0 else "Failed"
            overview_entry = {
                "channel_id": channel_id,
                "status": status_text,
                "success_count": data["summary"]["passed"],
                "failed_count": data["summary"]["failed"]
            }
            if data["summary"]["failed"] > 0:
                # Only store first failure reason
                first_failure = data["summary"]["failures"][0]
                overview_entry["reason"] = f"Status {first_failure.get('status')} failure"
            channel_overview["channels"].append(overview_entry)

        # Finalize channel overview
        channel_overview["total_channels"] = len(channel_overview["all_channel_ids"])
        save_json(run_dir / "channel.json", channel_overview)
        log_message(log_file, "📊 channel.json summary saved")

    except subprocess.CalledProcessError as e:
        log_message(log_file, "❌ Newman run failed")
        log_message(log_file, e.stderr)


if __name__ == "__main__":
    while True:
        run_dir = get_run_dir()
        log_file = run_dir / "run.log"

        log_message(log_file, "\n================ MonitorMyAPI Run =================\n")

        for collection_uid in COLLECTIONS:
            if not collection_uid.strip():
                continue
            try:
                collection_file = download_collection(collection_uid, run_dir, log_file)
                run_collection_with_newman(collection_file, run_dir, log_file)
            except Exception as e:
                log_message(log_file, f"⚠️ Error monitoring collection {collection_uid}: {str(e)}")

        time.sleep(SLEEP_SECONDS)
