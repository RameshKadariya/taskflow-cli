#!/bin/bash

# TaskFlow CLI Demo Script
# This demonstrates the main features of TaskFlow

echo "🚀 TaskFlow CLI Demo"
echo "===================="
echo ""

echo "📝 Adding tasks..."
node ../index.js add "Review pull requests" -p high -t code
node ../index.js add "Update documentation" -p medium -t docs
node ../index.js add "Refactor authentication module" -p high -t refactor
node ../index.js add "Write unit tests" -p medium -t testing
node ../index.js add "Update dependencies" -p low -t maintenance

echo ""
echo "📋 Listing all tasks..."
node ../index.js list

echo ""
echo "✅ Completing a task..."
node ../index.js done 1

echo ""
echo "📊 Viewing statistics..."
node ../index.js stats

echo ""
echo "🔍 Searching for 'test'..."
node ../index.js search "test"

echo ""
echo "🎯 Filtering high priority tasks..."
node ../index.js list -p high

echo ""
echo "Demo complete! 🎉"
