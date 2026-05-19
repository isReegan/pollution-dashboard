#!/usr/bin/env bash
# exit on error
set -o errexit

# Prevent Out-Of-Memory (OOM) errors during npm install/build on Render's 512MB free tier
export NODE_OPTIONS="--max-old-space-size=400"

echo "=== Building React Frontend ==="
cd frontend
if [ -f package-lock.json ]; then
  npm ci --no-audit --no-fund
else
  npm install --no-audit --no-fund
fi
npm run build
cd ..

echo "=== Installing Python Backend Dependencies ==="
pip install --upgrade pip
pip install -r requirements.txt

echo "=== Running Django Tasks ==="
cd backend
# Collect static files into the staticfiles directory (WhiteNoise will serve them)
python manage.py collectstatic --no-input
# Run database migrations
python manage.py migrate

echo "=== Build Complete ==="
