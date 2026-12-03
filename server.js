const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('node:child_process');
const { createHash } = require('node:crypto');
const ROOT = __dirname;
const rejectionFile = path.join(ROOT, '..', 'modules', 'guide-workbench', 'main-site-rejections.json');

function saveGuideRejection(guideId) {
  const tempFile = rejectionFile + '.tmp';
  const fd = fs.openSync(tempFile, 'wx');
  let replaced = false;
  try {
    try {
      const records = JSON.parse(fs.readFileSync(rejectionFile, 'utf8').replace(/^\uFEFF/, ''));
      if (!records || typeof records !== 'object' || Array.isArray(records)) throw new Error('过滤记录必须是 JSON 对象');
      if (Object.hasOwn(records, guideId)) return;
      records[guideId] = { submittedAt: new Date().toISOString() };
      fs.writeFileSync(fd, JSON.stringify(records, null, 2) + '\n', 'utf8');
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tempFile, rejectionFile);
    replaced = true;
  } finally {
    if (!replaced) fs.rmSync(tempFile, { force: true });
  }
}

async function submitGuideRejection(req, res) {
  function reply(status, message) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ message }));
  }
  if (req.method !== 'POST') return reply(405, '请从攻略详情提交。');
  const host = req.headers.host || '';
  const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
  if (!local || !/^(localhost|127\.0\.0\.1|\[::1\]):\d+$/i.test(host) || req.headers.origin !== `http://${host}`) {
    return reply(403, '请在本机用主站的 localhost 地址打开后提交。');
  }
  if (req.headers['content-type'] !== 'application/json') return reply(415, '提交格式不正确。');
  let payload = '';
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes <= 256) payload += chunk.toString('utf8');
  }
  if (bytes > 256) return reply(413, '提交内容过长。');
  let guideId;
  try { guideId = JSON.parse(payload)?.guideId; } catch { return reply(400, '提交格式不正确。'); }
  if (typeof guideId !== 'string' || !/^\d{1,40}$/.test(guideId)) return reply(400, '攻略 ID 不正确。');

  try {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const { index } = JSON.parse(html.match(/^const GUIDE_SOURCE = (.+);\r?$/m)[1]);
    if (!/^index-[a-f0-9]{20}\.js$/.test(index)) throw new Error('主站攻略索引文件名不正确');
    const source = fs.readFileSync(path.join(ROOT, 'guide-data', index), 'utf8');
    const snapshot = JSON.parse(source.match(/^receiveGuideData\((.+)\);\r?$/m)[1]);
    if (!snapshot.guides.some(guide => guide.i === guideId)) return reply(404, '当前主站没有这篇攻略。');
    saveGuideRejection(guideId);
    return reply(200, '已成功提交过滤记录。');
  } catch (error) {
    if (error.code === 'EEXIST') return reply(409, '过滤记录正在写入，请稍后再试。');
    console.error('保存攻略过滤记录失败：', error.message);
    return reply(500, '保存失败，请检查工作台记录文件后重试。');
  }
}

const server = http.createServer((req, res) => {
  if (req.url === '/api/guide-rejections') {
    submitGuideRejection(req, res).catch(() => {
      if (!res.destroyed && !res.headersSent) res.writeHead(500).end();
    });
    return;
  }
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
