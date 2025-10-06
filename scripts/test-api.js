#!/usr/bin/env node

const http = require('http');

const testOllamaAPI = async () => {
    console.log('🧪 Testing Ollama API...\n');

    const data = JSON.stringify({
        model: 'llama3.2:3b',
        prompt: 'Explain what an LLM (Large Language Model) is in simple terms.',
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

    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(responseData);

                    if (response.response) {
                        console.log('✅ API Test Successful!\n');
                        console.log('📝 Response:');
                        console.log('-'.repeat(50));
                        console.log(response.response);
                        console.log('-'.repeat(50));
                        console.log(`\n⏱️  Generated in: ${response.total_duration ? Math.round(response.total_duration / 1000000) + 'ms' : 'N/A'}`);
                        console.log(`🧠 Model: ${response.model || 'llama3.2:3b'}`);
                    } else {
                        console.log('❌ Unexpected response format:', response);
                    }
                    resolve();
                } catch (error) {
                    console.error('❌ Error parsing response:', error.message);
                    console.log('Raw response:', responseData);
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            if (error.code === 'ECONNREFUSED') {
                console.error('❌ Connection refused. Make sure Ollama is running:');
                console.log('   npm run start');
                console.log('   npm run setup-model');
            } else {
                console.error('❌ Request error:', error.message);
            }
            reject(error);
        });

        req.write(data);
        req.end();
    });
};

// Test OpenAI-compatible endpoint too
const testOpenAIAPI = async () => {
    console.log('\n🔄 Testing OpenAI-compatible API...\n');

    const data = JSON.stringify({
        model: 'llama3.2:3b',
        messages: [
            { role: 'user', content: 'What are the benefits of running LLMs locally?' }
        ]
    });

    const options = {
        hostname: 'localhost',
        port: 11434,
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(data)
        }
    };

    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(responseData);

                    if (response.choices && response.choices[0]) {
                        console.log('✅ OpenAI API Test Successful!\n');
                        console.log('📝 Response:');
                        console.log('-'.repeat(50));
                        console.log(response.choices[0].message.content);
                        console.log('-'.repeat(50));
                        console.log(`\n🔧 Usage: ${JSON.stringify(response.usage || {}, null, 2)}`);
                    } else {
                        console.log('❌ Unexpected response format:', response);
                    }
                    resolve();
                } catch (error) {
                    console.error('❌ Error parsing response:', error.message);
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            console.error('❌ OpenAI API test failed:', error.message);
            reject(error);
        });

        req.write(data);
        req.end();
    });
};

// Run tests
const runTests = async () => {
    try {
        await testOllamaAPI();
        await testOpenAIAPI();
        console.log('\n🎉 All tests completed!');
        console.log('\n💡 Next steps:');
        console.log('   • Open http://localhost:3000 for the web UI');
        console.log('   • Try: npm run test-chat');
        console.log('   • Check available models: npm run models');
    } catch (error) {
        console.log('\n❌ Tests failed. Check that:');
        console.log('   1. Docker is running');
        console.log('   2. Services are started: npm run start');
        console.log('   3. Model is downloaded: npm run setup-model');
        process.exit(1);
    }
};

runTests();