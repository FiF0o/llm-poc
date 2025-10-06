#!/usr/bin/env node

const http = require('http');

const testStreaming = (prompt = "Tell me a short joke") => {
    console.log('🚀 Testing Streaming Response...\n');
    console.log(`📝 Prompt: "${prompt}"\n`);
    console.log('💬 Response (streaming):');
    console.log('-'.repeat(50));

    const data = JSON.stringify({
        model: 'llama3.2:3b',
        prompt: prompt,
        stream: true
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

    const startTime = Date.now();
    let tokenCount = 0;
    let fullResponse = '';

    const req = http.request(options, (res) => {
        res.on('data', (chunk) => {
            const lines = chunk.toString().split('\n').filter(line => line.trim());

            lines.forEach(line => {
                try {
                    const json = JSON.parse(line);
                    if (json.response) {
                        process.stdout.write(json.response);
                        fullResponse += json.response;
                        tokenCount++;
                    }

                    if (json.done) {
                        const totalTime = Date.now() - startTime;
                        console.log('\n' + '-'.repeat(50));
                        console.log(`\n✅ Streaming completed!`);
                        console.log(`⏱️  Total time: ${totalTime}ms`);
                        console.log(`🔢 Tokens: ${tokenCount}`);
                        console.log(`⚡ Speed: ${(tokenCount / (totalTime / 1000)).toFixed(2)} tokens/sec`);
                        console.log(`📊 Model: ${json.model}`);
                    }
                } catch (error) {
                    // Ignore parsing errors for incomplete chunks
                }
            });
        });

        res.on('end', () => {
            console.log('\n\n🎉 Stream ended');
        });
    });

    req.on('error', (error) => {
        console.error('❌ Error:', error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log('💡 Make sure Ollama is running: docker-compose up -d');
        }
    });

    req.write(data);
    req.end();
};

// Get prompt from command line or use default
const prompt = process.argv.slice(2).join(' ') || "Tell me a short joke";
testStreaming(prompt);