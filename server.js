const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('node:child_process');
const { createHash } = require('node:crypto');
const ROOT = __dirname;

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const fp = path.join(ROOT, p);
  if (!fp.startsWith(ROOT)) { res.writeHead(403); res.end('forbidden'); return; }
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end('nf'); return; }
    const ext = path.extname(fp).toLowerCase();
    const types = {
      '.html': 'text/html; charset=utf-8',
      '.png': 'image/png',
      '.avif': 'image/avif',
      '.webp': 'image/webp',
      '.svg': 'image/svg+xml',
      '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
      '.woff2': 'font/woff2',
      '.json': 'application/json; charset=utf-8',
      '.webmanifest': 'application/manifest+json; charset=utf-8',
      '.js': 'text/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.md': 'text/markdown; charset=utf-8',
    };
    const guidePack = /^\/guide-data\/(index|detail)-[a-f0-9]{20}\.js$/.test(p);
    const type = types[ext] || 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Cache-Control': guidePack ? 'public, max-age=31536000, immutable' : 'no-store' };
    const media = /^(image|font)\//.test(type);
    const stableIcon = type.startsWith('image/') && /^\/(avatars|enemy-icons|cov-icons)\//.test(p);
    const revalidate = !guidePack && ['.html', '.css', '.js'].includes(ext);
    if ((media || revalidate) && (req.method === 'GET' || req.method === 'HEAD')) {
      const etag = `"${createHash('sha256').update(data).digest('base64url')}"`;
      headers['Cache-Control'] = stableIcon ? 'private, max-age=86400, immutable' : media ? 'private, max-age=86400' : 'private, no-cache';
      headers.ETag = etag;
      if (req.headers['if-none-match']?.split(',').some(value => {
        const tag = value.trim();
        return tag === '*' || tag.replace(/^W\//, '') === etag;
      })) {
        res.writeHead(304, headers).end();
        return;
      }
    }
    res.writeHead(200, headers);
    res.end(data);
  });
});
let port = 8766;
server.on('error', error => {
  if (error.code === 'EADDRINUSE' && port < 8866) {
    port += 1;
    server.listen(port);
  } else {
    console.error('启动服务器失败：', error.message);
    process.exitCode = 1;
  }
});
server.listen(port, () => {
  const url = 'http://localhost:' + port + '/';
  console.log('网页目录:', ROOT);
  console.log('服务器已启动:', url);
  console.log('请在浏览器中打开上面的地址，关闭此窗口会停止服务。');
  if (process.argv.includes('--open-browser')) {
    execFile('cmd.exe', ['/d', '/c', 'start', url], { windowsHide: true }, error => {
      if (error) console.error('无法自动打开浏览器，请手动访问', url);
    });
  }
});
