# Local LLM Setup with Ollama

This project provides a local LLM setup using Ollama for code analysis and AI assistance.

## Setup Options

### Option 1: Local Installation with Homebrew (Recommended)

#### Prerequisites

- macOS with Homebrew installed
- Node.js (for testing scripts)
- **Hardware Requirements:**
  - **Minimum**: 8GB RAM (for 3B models)
  - **Recommended**: 16GB+ RAM (for 7B+ models)
  - **CPU**: Apple Silicon (M1/M2/M3) or Intel with good cooling
  - **Storage**: 5GB+ free space per model

**⚠️ MacBook Air Users**: The fanless design may cause thermal throttling with larger models (7B+). Models like `llama3.1:8b` can cause system crashes due to heat buildup. Stick with `llama3.2:3b` for stable performance.

**Tested Configuration**:

- MacBook Air M1 (16GB RAM) - Works well with `llama3.2:3b`, struggles with `llama3.1:8b`

#### Installation Steps

1. **Install Ollama**

   ```bash
   brew install ollama
   ```

2. **Start Ollama Server**

   ```bash
   ollama serve
   ```

3. **Install Models**

   ```bash
   # Install the main model (recommended for most Macs)
   ollama pull llama3.2:3b

   # ⚠️ CAUTION: Larger models may cause system instability on some Macs
   # Only install if you have 16GB+ RAM and good cooling
   # ollama pull llama3.1:8b
   # ollama pull qwen2.5:7b
   ```

4. **Verify Installation**

   ```bash
   # List installed models
   ollama list

   # Test the model
   ollama run llama3.2:3b
   ```

5. **Test API Connection**
   ```bash
   npm install
   npm run test-api
   npm run health
   ```

#### Available Commands

```bash
# Code Analysis
npm run analyze                 # Analyze code files
npm run analyze-security        # Security-focused analysis
npm run analyze-refactor        # Refactoring suggestions

# API Testing
npm run test-api               # Test Ollama API connection
npm run health                 # Health check

# Model Management
ollama list                    # List installed models
ollama pull <model-name>       # Install new models
ollama run <model-name>        # Chat with model directly
```

#### Configuration

The project uses these default settings:

- **Server**: `http://localhost:11434`
- **Model**: `llama3.2:3b`
- **Context Length**: Set via `OLLAMA_CONTEXT_LENGTH=32768`

To increase context window:

```bash
export OLLAMA_CONTEXT_LENGTH=32768
ollama serve
```

### Option 2: Docker Setup (Legacy)

<details>
<summary>Click to expand Docker instructions</summary>

#### Prerequisites

- Docker Desktop installed and running
- Node.js (for the test scripts)

#### Quick Start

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

#### Manual Setup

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

#### Docker Scripts

- `npm run start` - Start Ollama and Web UI
- `npm run stop` - Stop all services
- `npm run setup-model` - Pull the default model (llama3.2:3b)
- `npm run test-api` - Test the API with a sample request
- `npm run open-ui` - Open the web interface
- `npm run logs` - View Ollama logs
- `npm run clean` - Stop and remove all containers/volumes

#### Cleanup

```bash
# Stop and remove everything
npm run clean

# Or manually:
docker-compose down -v
docker rmi ollama/ollama ghcr.io/open-webui/open-webui:main
```

</details>

## Usage Examples

### Direct Model Interaction

```bash
# Chat with the model
ollama run llama3.2:3b

# API call example
curl -X POST http://localhost:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama3.2:3b",
    "prompt": "Explain this code: console.log('hello')",
    "stream": false
  }'
```

### Code Analysis

```bash
# Analyze a specific file
node scripts/code-analyzer.js path/to/file.js

# Analyze entire directory
node scripts/code-analyzer.js ./src --dir

# Security analysis
node scripts/code-analyzer.js src/auth.js security
```

### VS Code Integration (Cline)

1. Install the Cline extension
2. Configure settings in `.vscode/settings.json`:
   ```json
   {
     "cline.apiProvider": "openai-compatible",
     "cline.openaiCompatible.baseUrl": "http://localhost:11434/v1",
     "cline.openaiCompatible.apiKey": "ollama",
     "cline.openaiCompatible.modelId": "llama3.2:3b",
     "cline.maxTokens": 8192,
     "cline.temperature": 0.7
   }
   ```

## Model Recommendations

| Model         | Size  | RAM Required | Use Case         | Cline Compatible | System Impact                   |
| ------------- | ----- | ------------ | ---------------- | ---------------- | ------------------------------- |
| `llama3.2:1b` | 1.3GB | 4GB+         | Fast responses   | ❌               | Low                             |
| `llama3.2:3b` | 2.0GB | 8GB+         | General use      | ⚠️ Limited       | Low-Medium                      |
| `llama3.1:8b` | 4.7GB | 16GB+        | Better reasoning | ✅               | ⚠️ **High - May cause crashes** |
| `qwen2.5:7b`  | 4.4GB | 16GB+        | Code-focused     | ✅               | ⚠️ **High - May cause crashes** |

**⚠️ Warning**: 7B+ models can cause system instability, crashes, or thermal throttling on Macs with limited cooling (especially MacBook Air). The fanless design of MacBook Air makes it particularly susceptible to thermal issues with resource-intensive models. Start with `llama3.2:3b` and monitor system performance.

## API Usage

The Ollama API is compatible with OpenAI's format:

```javascript
const response = await fetch("http://localhost:11434/v1/chat/completions", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "llama3.2:3b",
    messages: [{ role: "user", content: "Hello!" }],
  }),
});
```

## Troubleshooting

### Common Issues

**Ollama not responding:**

```bash
# Check if Ollama is running
ps aux | grep ollama

# Restart Ollama
pkill ollama
ollama serve
```

**Model not found:**

```bash
# List available models
ollama list

# Pull missing model
ollama pull llama3.2:3b
```

**Context too small (truncation warnings):**

```bash
# Increase context length
export OLLAMA_CONTEXT_LENGTH=32768
ollama serve
```

**Port conflicts:**

- Default Ollama port: `11434`
- Check if port is in use: `lsof -i :11434`

### Performance Tips

1. **For stable performance**: Stick with `llama3.2:3b` or smaller
2. **For faster responses**: Use `llama3.2:1b`
3. **For Cline compatibility**: Consider cloud providers (Claude, GPT-4) instead of large local models
4. **Monitor system resources**: Use Activity Monitor to watch RAM/CPU usage
5. **Cooling considerations**: Ensure good ventilation, especially for MacBook Air

### System Safety

**Before installing large models (7B+):**

- Check available RAM: `system_profiler SPHardwareDataType | grep Memory`
- Monitor temperature: Install tools like `TG Pro` or `Macs Fan Control`
- Close unnecessary applications
- Ensure adequate cooling/ventilation

**Signs your system is struggling:**

- Fan noise increases significantly
- System becomes unresponsive
- Temperature warnings
- Ollama responses become very slow

**If system crashes:**

```bash
# Check currently installed models
ollama list

# Remove problematic large models (if they cause crashes)
ollama rm llama3.1:8b
ollama rm qwen2.5:7b

# Stick with lighter, more stable models
ollama pull llama3.2:3b

# For better context handling without thermal issues
ollama pull llama3.2:3b-8k
```

**MacBook Air M1 Specific Notes:**

- `llama3.2:3b` and `llama3.2:3b-8k` run smoothly
- `qwen2.5:7b` and `llama3.1:8b` may cause thermal throttling/crashes
- Monitor Activity Monitor for CPU temperature and memory pressure

### Legacy Docker Issues

**Container won't start:**

- Ensure Docker Desktop is running
- Check port 11434 isn't already in use

**Model download fails:**

- Check internet connection
- Ensure sufficient disk space (~5GB free recommended)

**Performance issues:**

- Try smaller models (3B instead of 7B)
- Close other memory-intensive applications

## Project Structure

```
poc-llm/
├── scripts/
│   ├── test-api.js          # API testing
│   ├── health-check.js      # Health monitoring
│   └── code-analyzer.js     # Code analysis tool
├── bruno-collection/        # API testing collection
├── vscode-extension/        # VS Code extension
├── docker-compose.yml       # Docker setup (legacy)
├── package.json            # NPM scripts
└── .vscode/
    └── settings.json       # VS Code/Cline config
```
