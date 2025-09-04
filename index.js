require('dotenv').config();
const http = require('http');

const port = process.env.PORT || 3009;

const server = http.createServer((req, res) => {
    let body = '';

    console.log('--- New Request ---');
    console.log(`Method: ${req.method}`);
    console.log(`URL: ${req.url}`);
    console.log('Headers:', req.headers);

    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
        if (body) {
            try {
                // Try to parse as JSON for pretty printing
                const parsedBody = JSON.parse(body);
                console.log('Body:', JSON.stringify(parsedBody, null, 2));
            } catch (error) {
                console.log('Body:', body);
            }
        }
        
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Webhook received\n');
    });

    req.on('error', (err) => {
        console.error('Request error:', err);
    });
});

server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
