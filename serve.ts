// Minimal static server for local testing: serves game/ on http://localhost:8080
// (and any sibling file by path, e.g. /screenshots/1-start.jpg for a quick look).
// Node 22, standard library only. No caching headers: reload to see edits.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};
const port = Number(process.env.PORT ?? 8080);
createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
  const rel = url === '/' ? 'game/index.html' : url.replace(/^\//, '');
  const file = join(here, rel);
  if (!existsSync(file) || !file.startsWith(here)) { res.writeHead(404); res.end('not found'); return; }
  try {
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  } catch {
    res.writeHead(500); res.end('error');
  }
}).listen(port, () => console.log(`Serving game/ at http://localhost:${port}/`));
