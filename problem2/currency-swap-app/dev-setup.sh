#!/bin/bash

echo "🚀 Setting up Currency Swap App..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✅ Dependencies already installed"
fi

echo "🔧 Starting development server..."
echo "🌐 App will be available at: http://localhost:5173"
echo "📱 Press Ctrl+C to stop the server"
echo ""

npm run dev
