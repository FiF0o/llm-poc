# Local Code Analyzer Usage Examples

## Basic Usage

### Analyze a single file
```bash
node code-analyzer.js path/to/your/file.js
```

### Different analysis types
```bash
# Security review
node code-analyzer.js src/auth.js security

# Refactoring suggestions  
node code-analyzer.js src/legacy-code.js refactor

# Code explanation
node code-analyzer.js src/complex-algorithm.js explain
```

### Analyze entire directory
```bash
node code-analyzer.js ./src --dir
```

## Real-world Examples

### Analyze your current project
```bash
# Analyze this project's files
node code-analyzer.js scripts/test-api.js
node code-analyzer.js docker-compose.yml explain
```

### Analyze external codebases
```bash
# Clone any repo and analyze it
git clone https://github.com/some-user/some-repo.git
node code-analyzer.js some-repo/src --dir
```

### Security audit
```bash
# Check for security issues
node code-analyzer.js src/user-auth.js security
node code-analyzer.js src/api-routes.js security
```

## Supported File Types

The analyzer automatically detects and works with:
- JavaScript (.js, .ts)
- Python (.py)
- Java (.java)
- C/C++ (.c, .cpp)
- Go (.go)
- Rust (.rs)
- PHP (.php)

## Tips for Better Results

1. **Smaller files work better** - Large files may hit token limits
2. **Be specific** - Use targeted analysis types for better insights
3. **Review suggestions** - The AI provides suggestions, but you decide what to implement
4. **Privacy first** - Everything runs locally, your code never leaves your machine

## Performance Notes

- First analysis takes longer (model loading)
- Subsequent analyses are faster
- Directory analysis processes files sequentially with delays
- Consider using smaller models (llama3.2:1b) for faster results