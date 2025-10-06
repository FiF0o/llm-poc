#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const http = require('http');

class CodeAnalyzer {
    constructor(ollamaUrl = 'http://localhost:11434', model = 'llama3.2:3b') {
        this.ollamaUrl = ollamaUrl;
        this.model = model;
    }

    async analyzeCode(filePath, analysisType = 'general') {
        try {
            const code = fs.readFileSync(filePath, 'utf8');
            const fileExtension = path.extname(filePath);

            const prompts = {
                general: `Analyze this ${fileExtension} code file. Provide insights about:
- What the code does
- Code quality and potential improvements
- Any bugs or issues you notice
- Suggestions for better practices

Code:
\`\`\`${fileExtension}
${code}
\`\`\``,

                security: `Review this ${fileExtension} code for security vulnerabilities:
- Look for potential security issues
- Check for input validation problems
- Identify any unsafe practices
- Suggest security improvements

Code:
\`\`\`${fileExtension}
${code}
\`\`\``,

                refactor: `Suggest refactoring improvements for this ${fileExtension} code:
- Identify code smells
- Suggest better structure or patterns
- Recommend performance improvements
- Propose cleaner, more maintainable code

Code:
\`\`\`${fileExtension}
${code}
\`\`\``,

                explain: `Explain this ${fileExtension} code in simple terms:
- What does this code do?
- How does it work?
- What are the key components?
- Explain any complex logic

Code:
\`\`\`${fileExtension}
${code}
\`\`\``
            };

            const prompt = prompts[analysisType] || prompts.general;

            console.log(`🔍 Analyzing ${filePath} (${analysisType} analysis)...\n`);

            const response = await this.callOllama(prompt);

            console.log('📋 Analysis Results:');
            console.log('='.repeat(60));
            console.log(response);
            console.log('='.repeat(60));

            return response;
        } catch (error) {
            console.error(`❌ Error analyzing ${filePath}:`, error.message);
            throw error;
        }
    }

    async analyzeDirectory(dirPath, filePattern = /\.(js|ts|py|java|cpp|c|go|rs|php)$/) {
        const files = this.getCodeFiles(dirPath, filePattern);

        console.log(`📁 Found ${files.length} code files in ${dirPath}\n`);

        for (const file of files.slice(0, 5)) { // Limit to first 5 files
            console.log(`\n${'='.repeat(80)}`);
            console.log(`📄 FILE: ${file}`);
            console.log('='.repeat(80));

            try {
                await this.analyzeCode(file, 'general');
            } catch (error) {
                console.error(`Skipping ${file}: ${error.message}`);
            }

            console.log('\n⏳ Waiting 2 seconds before next file...');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }

        if (files.length > 5) {
            console.log(`\n💡 Analyzed first 5 files. ${files.length - 5} more files available.`);
        }
    }

    getCodeFiles(dirPath, pattern) {
        const files = [];

        const scanDir = (currentPath) => {
            const items = fs.readdirSync(currentPath);

            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = fs.statSync(fullPath);

                if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
                    scanDir(fullPath);
                } else if (stat.isFile() && pattern.test(item)) {
                    files.push(fullPath);
                }
            }
        };

        scanDir(dirPath);
        return files;
    }

    async callOllama(prompt) {
        return new Promise((resolve, reject) => {
            const data = JSON.stringify({
                model: this.model,
                prompt: prompt,
                stream: false
            });

            const options = {
                hostname: 'localhost',
                port: 11434,
                path: '/api/generate',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(data)
                }
            };

            const req = http.request(options, (res) => {
                let responseData = '';

                res.on('data', (chunk) => {
                    responseData += chunk;
                });

                res.on('end', () => {
                    try {
                        const response = JSON.parse(responseData);
                        resolve(response.response || 'No response received');
                    } catch (error) {
                        reject(new Error(`Failed to parse response: ${error.message}`));
                    }
                });
            });

            req.on('error', (error) => {
                reject(new Error(`Request failed: ${error.message}`));
            });

            req.write(data);
            req.end();
        });
    }
}

// CLI Interface
async function main() {
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.log(`
🤖 Local Code Analyzer

Usage:
  node code-analyzer.js <file-path> [analysis-type]
  node code-analyzer.js <directory-path> --dir

Analysis Types:
  general   - General code analysis (default)
  security  - Security vulnerability review
  refactor  - Refactoring suggestions
  explain   - Code explanation

Examples:
  node code-analyzer.js ./src/app.js
  node code-analyzer.js ./src/app.js security
  node code-analyzer.js ./src --dir
        `);
        return;
    }

    const analyzer = new CodeAnalyzer();
    const targetPath = args[0];
    const analysisType = args[1] || 'general';
    const isDirectory = args.includes('--dir');

    try {
        if (isDirectory) {
            await analyzer.analyzeDirectory(targetPath);
        } else {
            await analyzer.analyzeCode(targetPath, analysisType);
        }
    } catch (error) {
        console.error('❌ Analysis failed:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = CodeAnalyzer;