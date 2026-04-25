#!/bin/bash
echo "🔷 System Design Visualizer - Setup"
echo "======================================"

# Check Node
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org"
  exit 1
fi
echo "✅ Node.js $(node -v)"

# Backend deps
echo ""
echo "📦 Installing backend dependencies..."
cd backend && npm install && cd ..

# Frontend deps
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend && npm install && cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "To run the app:"
echo "  Terminal 1: cd backend && npm run dev"
echo "  Terminal 2: cd frontend && npm run dev"
echo ""
echo "  Then open: http://localhost:3000"
