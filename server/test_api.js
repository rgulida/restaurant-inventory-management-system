const http = require('http');

const testEndpoints = [
    '/inventory/scan',
    '/inventory/alerts',
    '/inventory/expiring',
    '/orders',
    '/recipes',
    '/waste/report'
];

async function runTests() {
    console.log("Testing API Endpoints...");
    for (let ep of testEndpoints) {
        await new Promise(resolve => {
            http.get(`http://localhost:3000${ep}`, (res) => {
                console.log(`[GET] ${ep} - Status: ${res.statusCode}`);
                res.resume(); // consume response data to free up memory
                resolve();
            }).on('error', (e) => {
                console.log(`[GET] ${ep} - Error: ${e.message}`);
                resolve();
            });
        });
    }
}

runTests();
