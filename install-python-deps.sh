#!/bin/bash
# Install Python dependencies using a virtual environment (avoids externally-managed-environment error)

set -e
cd "$(dirname "$0")"

# Step 1: Ensure python3.12-venv is installed (required for venv with pip)
if ! python3 -m venv --help &>/dev/null; then
    echo "Installing python3.12-venv (run once, may ask for sudo password)..."
    sudo apt-get update && sudo apt-get install -y python3.12-venv
fi

# Step 2: Remove broken .venv if it exists but has no pip
if [ -d ".venv" ] && [ ! -f ".venv/bin/pip" ]; then
    echo "Removing incomplete .venv (will recreate)..."
    rm -rf .venv
fi

# Step 3: Create venv if not exists
if [ ! -d ".venv" ]; then
    echo "Creating virtual environment .venv ..."
    python3 -m venv .venv
fi

# Step 4: Install from requirements.txt (use python -m pip so it works even if pip symlink missing)
echo "Installing dependencies from requirements.txt ..."
.venv/bin/python3 -m pip install -r requirements.txt

echo "Done. To use this environment, run: source .venv/bin/activate"
