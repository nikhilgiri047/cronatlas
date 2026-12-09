import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCron, validate, nextRuns, humanize, conflicts, forecast, demoExpressions } from './cron/engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATIC = path.resolve(__dirname, '..', 'static');

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 5_000_000) reject(new Error('too large')); });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch (e) { resolve({}); } });
    req.on('error', reject);
  });
}
function serveStatic(req, res) {
  let url = req.url.split('?')[0];
  if (url === '/') url = '/index.html';
  const filePath = path.join(STATIC, url);
  if (!filePath.startsWith(STATIC)) { send(res, 403, 'forbidden', 'text/plain'); return; }
  fs.readFile(filePath, (err, buf) => {
    if (err) { send(res, 404, 'not found', 'text/plain'); return; }
    const ext = path.extname(filePath).toLowerCase();
    const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
    res.end(buf);
  });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = req.url.split('?')[0];
    try {
      if (url === '/favicon.ico') { res.writeHead(204); res.end(); return; }
      if (url === '/api/health' && req.method === 'GET') return send(res, 200, { status: 'ok', version: '1.0.0' });
      if (url === '/api/demo' && req.method === 'GET') return send(res, 200, { expressions: demoExpressions() });
      if (url === '/api/validate' && req.method === 'POST') {
        const b = await readBody(req);
        return send(res, 200, validate(b.expr));
      }
      if (url === '/api/next' && req.method === 'POST') {
        const b = await readBody(req);
        try {
          const runs = nextRuns(b.expr, b.count || 10).map(d => d.toISOString());
          return send(res, 200, { valid: true, runs, human: humanize(b.expr) });
        } catch (e) { return send(res, 200, { valid: false, error: e.message }); }
      }
      if (url === '/api/conflicts' && req.method === 'POST') {
        const b = await readBody(req);
        try { return send(res, 200, { overlaps: conflicts(b.exprs) }); }
        catch (e) { return send(res, 200, { error: e.message }); }
      }
      if (url === '/api/forecast' && req.method === 'POST') {
        const b = await readBody(req);
        try { return send(res, 200, { grid: forecast(b.exprs) }); }
        catch (e) { return send(res, 200, { error: e.message }); }
      }
      return serveStatic(req, res);
    } catch (e) {
      return send(res, 500, { error: e.message });
    }
  });
}
export function start(port = 8110, host = '127.0.0.1') {
  const server = createServer();
  server.listen(port, host, () => console.log(`CronAtlas listening on http://${host}:${port}`));
  return server;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const port = parseInt(process.env.PORT || '', 10) || 8110;
  start(port);
}
