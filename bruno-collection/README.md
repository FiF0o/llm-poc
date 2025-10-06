# Ollama API Testing with Bruno

This Bruno collection provides comprehensive API tests for your local Ollama LLM setup.

## Setup

1. **Install Bruno**: Download from [usebruno.com](https://www.usebruno.com/)
2. **Start Ollama**: Run `docker-compose up -d` in the project root
3. **Open Collection**: In Bruno, open this folder as a collection
4. **Select Environment**: Choose "Local" environment

## Test Collection Overview

### 1. Health Check
- **Purpose**: Verify Ollama is running
- **Endpoint**: `GET /api/tags`
- **Expected**: List of available models

### 2. Simple Generate
- **Purpose**: Basic text generation test
- **Endpoint**: `POST /api/generate`
- **Model**: Llama 3.2 3B
- **Tests**: Response validation, model verification

### 3. OpenAI Compatible Chat
- **Purpose**: Test OpenAI-style API
- **Endpoint**: `POST /v1/chat/completions`
- **Use Case**: Drop-in replacement for OpenAI API

### 4. Code Analysis
- **Purpose**: Test code understanding capabilities
- **Example**: Fibonacci function analysis
- **Validates**: Code comprehension, technical explanations

### 5. Streaming Response
- **Purpose**: Test real-time token streaming
- **Benefit**: Better UX for long responses
- **Note**: Shows raw streaming format

### 6. Model Comparison
- **Purpose**: Compare different models
- **Models**: Llama 3.2 vs Phi3 Mini
- **Same prompt**: Different model responses

## Environment Variables

The collection uses these variables (defined in `Local.bru`):

```
baseUrl: http://localhost:11434
model: llama3.2:3b
altModel: phi3:mini
```

## Running Tests

### Individual Tests
1. Select any request
2. Click "Send"
3. View response and test results

### Collection Runner
1. Right-click collection name
2. Select "Run Collection"
3. View aggregated results

## Performance Notes

- **First request**: Slower (model loading)
- **Subsequent requests**: Faster
- **Streaming**: Same total time, better perceived performance
- **Model size**: Smaller models = faster responses

## Troubleshooting

### Connection Refused
```bash
# Check if services are running
docker-compose ps

# Start services if needed
docker-compose up -d
```

### Model Not Found
```bash
# List available models
docker-compose exec ollama ollama list

# Pull missing model
docker-compose exec ollama ollama pull llama3.2:3b
```

### Slow Responses
- Normal for CPU inference
- Try smaller model: `llama3.2:1b`
- Consider native installation for better performance

## Extending the Collection

### Add New Test
1. Create new `.bru` file
2. Follow naming convention: `07 - Test Name.bru`
3. Include tests and documentation

### Test Different Models
1. Update environment variables
2. Or create new environment for different setups

### Custom Prompts
- Modify existing requests
- Add domain-specific tests
- Test different use cases

## Integration with Development

These tests are perfect for:
- **CI/CD**: Automated API testing
- **Development**: Quick API validation
- **Debugging**: Isolate API issues
- **Performance**: Monitor response times
- **Model Evaluation**: Compare model outputs