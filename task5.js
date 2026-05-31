const http = require('http');
const fs = require('fs');
const path = require('path');
const fsPromises = require('fs/promises');

// create public folder with some files to serve
if (!fs.existsSync('public')) {
    fs.mkdirSync('public');
    fs.writeFileSync('public/index.html', `
        <html>
            <body>
                <h1>Welcome to File Server!</h1>
                <p>This is index.html</p>
            </body>
        </html>
    `);
    fs.writeFileSync('public/about.html', `
        <html>
            <body>
                <h1>About Page</h1>
                <p>This is about.html</p>
            </body>
        </html>
    `);
    fs.writeFileSync('public/data.json', JSON.stringify({
        message: "Hello from file server!",
        version: "1.0.0"
    }));
    console.log('📁 Public folder created with sample files!');
}

// mime types - tells browser what kind of file it is
const mimeTypes = {
    '.html': 'text/html',
    '.css':  'text/css',
    '.js':   'application/javascript',
    '.json': 'application/json',
    '.png':  'image/png',
    '.jpg':  'image/jpeg',
    '.txt':  'text/plain',
    '.pdf':  'application/pdf'
};

const server = http.createServer(async (req, res) => {
    try {
        console.log(`${req.method} ${req.url}`);

        // default to index.html
        let filePath = req.url === '/'
            ? path.join(__dirname, 'public', 'index.html')
            : path.join(__dirname, 'public', req.url);

        // check if file exists
        try {
            await fsPromises.access(filePath);
        } catch {
            // file not found → send 404
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                    <body>
                        <h1>404 - File Not Found</h1>
                        <p>${req.url} does not exist</p>
                        <a href="/">Go Home</a>
                    </body>
                </html>
            `);
            return;
        }

        // get file extension and mime type
        const ext = path.extname(filePath);
        const contentType = mimeTypes[ext] || 'application/octet-stream';

        // get file stats for Content-Length
        const stats = await fsPromises.stat(filePath);

        // send headers
        res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': stats.size
        });

        // stream file to response
        const readStream = fs.createReadStream(filePath);
        readStream.pipe(res);

        readStream.on('error', (err) => {
            console.error('Stream error:', err.message);
            res.end();
        });

    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Server error', error: err.message }));
    }
});

server.listen(3000, () => {
    console.log('🚀 File server running on http://localhost:3000');
    console.log('📄 Try these URLs:');
    console.log('   http://localhost:3000/');
    console.log('   http://localhost:3000/about.html');
    console.log('   http://localhost:3000/data.json');
    console.log('   http://localhost:3000/notfound.html');
});