const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = String.raw`C:\Users\Liii\Documents\Codex\2026-06-25\zuo\outputs`;
http.createServer((req, res) => {
  let file = req.url === '/' ? '/军事理论刷题.html' : decodeURIComponent(req.url);
  const fp = path.join(dir, file);
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    const ext = path.extname(fp).toLowerCase();
    const types = {'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json'};
    res.writeHead(200, {'Content-Type': types[ext] || 'application/octet-stream'});
    res.end(data);
  });
}).listen(8899, '127.0.0.1', () => console.log('Server on http://127.0.0.1:8899'));
