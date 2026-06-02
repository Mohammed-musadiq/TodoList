#!/bin/bash
set -e

echo "🔧 Setting up Taskr Todo App..."

# ── Backend ──────────────────────────────────────────────────────────────────
echo ""
echo "📦 Installing Python dependencies..."
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt -q

echo "🗄  Running migrations..."
python manage.py migrate

echo "✅ Backend ready."
deactivate
cd ..

# ── Frontend ─────────────────────────────────────────────────────────────────
echo ""
echo "📦 Installing Node dependencies..."
cd frontend
npm install
echo "✅ Frontend ready."
cd ..

echo ""
echo "🚀 Setup complete! To start the app:"
echo ""
echo "   Terminal 1 (Django API):"
echo "   cd backend && source .venv/bin/activate && python manage.py runserver"
echo ""
echo "   Terminal 2 (React dev server):"
echo "   cd frontend && npm run dev"
echo ""
echo "   Then open: http://localhost:5173"
