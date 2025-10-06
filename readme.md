# Local LLM Setup with Ollama

A simple Docker-based setup to run open source LLMs locally on your Mac using Ollama.

## Prerequisites

- Docker Desktop installed and running
- Node.js (for the test scripts)

## Quick Start

```bash
# Install dependencies
npm install

# Start Ollama and Web UI
npm run start

# Pull and test a model
npm run setup-model

# Test the API
npm run test-api

# Open web interface
npm run open-ui
```

## Manual Setup

### 1. Start Services

```bash
docker-compose up -d
```

### 2. Pull a Model

```bash
# Lightweight model (recommended for testing)
docker-compose exec ollama ollama pull llama3.2:3b

# Or try other models:
docker-compose exec ollama ollama pull phi3:mini
docker-compose exec ollama ollama pull qwen2.5:7b
```

### 3. Test the Setup

**Terminal Chat:**
```bash
docker-compose exec ollama ollama run llama3.2:3b
```

**Web Interface:**
Open http://localhost:3000

**API Test:**
```bash
curl http://localhost:11434/api/generate -d '{
  "model": "llama3.2:3b",
  "prompt": "Explain what an LLM is in simple terms",
  "stream": false
}'
```

## Available Models

| Model | Size | RAM Usage | Best For |
|-------|------|-----------|----------|
| llama3.2:3b | ~2GB | ~4GB | Learning, fast responses |
| phi3:mini | ~2.3GB | ~4GB | Coding, reasoning |
| qwen2.5:7b | ~4.1GB | ~8GB | Better quality responses |
| mistral:7b | ~4.1GB | ~8GB | General purpose |

## Scripts

- `npm run start` - Start Ollama and Web UI
- `npm run stop` - Stop all services
- `npm run setup-model` - Pull the default model (llama3.2:3b)
- `npm run test-api` - Test the API with a sample request
- `npm run open-ui` - Open the web interface
- `npm run logs` - View Ollama logs
- `npm run clean` - Stop and remove all containers/volumes

## API Usage

The Ollama API is compatible with OpenAI's format:

```javascript
const response = await fetch('http://localhost:11434/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'llama3.2:3b',
    messages: [{ role: 'user', content: 'Hello!' }]
  })
});
```

## Troubleshooting

**Container won't start:**
- Ensure Docker Desktop is running
- Check port 11434 isn't already in use

**Model download fails:**
- Check internet connection
- Ensure sufficient disk space (~5GB free recommended)

**Performance issues:**
- Try smaller models (3B instead of 7B)
- Close other memory-intensive applications

## Cleanup

```bash
# Stop and remove everything
npm run clean

# Or manually:
docker-compose down -v
docker rmi ollama/ollama ghcr.io/open-webui/open-webui:main
```