// Simple static file server for emotion energy bar
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {
  // Remove hash from URL path
  const urlPath = req.url.split('#')[0].split('?')[0];
  let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);

  // If no extension, serve index.html (SPA-like behavior)
  if (!path.extname(filePath)) {
    filePath = path.join(ROOT, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // File not found — serve index.html for SPA routing
        fs.readFile(path.join(ROOT, 'index.html'), (err2, data2) => {
          res.writeHead(err2 ? 404 : 200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(err2 ? '404 Not Found' : data2);
        });
      } else {
        res.writeHead(500);
        res.end('500 Internal Server Error');
      }
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`🌈 情绪能量条服务器已启动`);
  console.log(`   本地访问: http://localhost:${PORT}/`);
  console.log(`   局域网访问: http://<你的IP>:${PORT}/`);
  console.log(`   按 Ctrl+C 停止服务器`);
});
