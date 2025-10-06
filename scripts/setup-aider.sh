#!/bin/bash

# Install Aider (AI coding assistant that works with local LLMs)
echo "🚀 Setting up Aider for local LLM coding assistance..."

# Install aider via pip
pip install aider-chat

# Create aider config for Ollama
mkdir -p ~/.aider
cat > ~/.aider/aider.conf.yml << EOF
# Aider configuration for local Ollama
model: ollama/llama3.2:3b
api-base: http://localhost:11434/v1
api-key: ollama

# Optional: Use faster model for quick tasks
weak-model: ollama/llama3.2:1b

# Git integration
auto-commits: true
dirty-commits: true

# Editor integration
editor-model: ollama/llama3.2:3b
EOF

echo "✅ Aider configured for local Ollama!"
echo ""
echo "Usage:"
echo "  aider                    # Start aider in current directory"
echo "  aider file1.js file2.py # Work on specific files"
echo "  aider --model ollama/phi3:mini # Use different model"
echo ""
echo "In aider chat:"
echo "  /add file.js            # Add file to chat"
echo "  /drop file.js           # Remove file from chat"
echo "  /diff                   # Show pending changes"
echo "  /commit                 # Commit changes"
echo "  /help                   # Show all commands"