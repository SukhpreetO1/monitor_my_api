import os
import subprocess
import sys
from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent

# Service directories
FRONTEND_DIR = ROOT_DIR / "frontend"
SCRIPTS_DIR = ROOT_DIR / "scripts"
API_SERVICE_DIR = ROOT_DIR / "apps" / "api_service"

# Requirements and env files
SERVICE_CONFIGS = {
    "FASTAPI": {
        "dir": ROOT_DIR,  # run from project root
        "req": API_SERVICE_DIR / "requirements.txt",
        "env": API_SERVICE_DIR / ".env",
        "cmd": "uvicorn apps.api_service.main:app --reload --port 8000",
    },
    "FRONTEND": {
        "dir": FRONTEND_DIR,
        "req": None,  # handled by npm
        "env": FRONTEND_DIR / ".env",
        "cmd": "npm run dev"
    },
    # "SCRIPT": {
    #     "dir": SCRIPTS_DIR,
    #     "req": SCRIPTS_DIR / "requirements.txt",
    #     "env": SCRIPTS_DIR / ".env",
    #     # "cmd": "python3 monitor.py"
    # }
}

def run_command(command, cwd=None, label=""):
    """Run a shell command and stream output live with label"""
    process = subprocess.Popen(
        command,
        cwd=cwd,
        shell=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )

    def stream_output(stream, prefix):
        for line in iter(stream.readline, ''):
            sys.stdout.write(f"[{label}] {line}")
        stream.close()

    import threading
    threading.Thread(target=stream_output, args=(process.stdout, f"{label}")).start()
    threading.Thread(target=stream_output, args=(process.stderr, f"{label}")).start()

    return process

def install_dependencies(service_name, config):
    """Install requirements for each service"""
    req_file = config.get("req")
    if req_file and req_file.exists():
        print(f"📦 Installing Python deps for {service_name}...")
        subprocess.run(f"pip install -r {req_file}", shell=True, check=True)
    elif service_name == "FRONTEND":
        print(f"📦 Installing Node deps for {service_name}...")
        subprocess.run("npm install", shell=True, check=True, cwd=config["dir"])

def load_service_env(service_name, config):
    """Load service-specific env file"""
    env_file = config.get("env")
    if env_file and env_file.exists():
        load_dotenv(dotenv_path=env_file, override=True)
        print(f"✅ Loaded env for {service_name} from {env_file}")

def main():
    print("\n🚀 Starting MonitorMyAPI Project...\n")

    processes = []

    for service_name, config in SERVICE_CONFIGS.items():
        # 1. Load env for this service
        load_service_env(service_name, config)

        # 2. Install dependencies
        install_dependencies(service_name, config)

        # 3. Start process
        if config["cmd"]:
            print(f"▶️  Starting {service_name}...")
            processes.append(
                run_command(config["cmd"], cwd=config["dir"], label=service_name)
            )

    # Keep processes alive
    try:
        for p in processes:
            p.wait()
    except KeyboardInterrupt:
        print("\n🛑 Stopping all services...")
        for p in processes:
            p.terminate()

if __name__ == "__main__":
    main()
