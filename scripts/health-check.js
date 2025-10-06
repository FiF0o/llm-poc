#!/usr/bin/env node

const http = require('http');

const checkHealth = () => {
    console.log('🏥 Checking Ollama health...\n');

    const options = {
        hostname: 'localhost',
        port: 11434,
        path: '/api/tags',
        method: 'GET'
    };

    const req = http.request(options, (res) => {
        let data = '';

        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            try {
                const response = JSON.parse(data);

                if (response.models) {
                    console.log('✅ Ollama is running!');
                    console.log(`📦 Available models: ${response.models.length}`);

                    if (response.models.length > 0) {
                        console.log('\n🤖 Models:');
                        response.models.forEach(model => {
                            const size = model.size ? `(${Math.round(model.size / 1024 / 1024 / 1024 * 10) / 10}GB)` : '';
                            console.log(`   • ${model.name} ${size}`);
                        });
                    } else {
                        console.log('\n⚠️  No models installed. Run: npm run setup-model');
                    }
                }
            } catch (error) {
                console.error('❌ Error parsing response:', error.message);
            }
        });
    });

    req.on('error', (error) => {
        if (error.code === 'ECONNREFUSED') {
            console.error('❌ Ollama is not running. Start it with: npm run start');
        } else {
            console.error('❌ Health check failed:', error.message);
        }
    });

    req.end();
};

checkHealth();