// Static server (root = garden-tag/) + frame sink → promo/out/frames, promo/out/snap
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = fileURLToPath(new URL('.', import.meta.url)), ROOT = normalize(join(HERE, '..'));
const port = +(process.argv[2] ?? 5251);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.wav': 'audio/wav', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.otf': 'font/otf', '.ttf': 'font/ttf' };
await mkdir(join(HERE, 'out', 'frames'), { recursive: true }); await mkdir(join(HERE, 'out', 'snap'), { recursive: true });
createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const path = decodeURIComponent(req.url.split('?')[0]);
  if (req.method === 'POST') {
    const chunks = []; for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks), name = path.split('/').pop();
    if (path.startsWith('/frame/')) await writeFile(join(HERE, 'out', 'frames', name + '.png'), body);
    if (path.startsWith('/snap/')) await writeFile(join(HERE, 'out', 'snap', name + '.png'), body);
    if (path === '/done') console.log('done', body.toString());
    return res.writeHead(204).end();
  }
  const file = normalize(join(ROOT, path === '/' ? 'promo/index.html' : path.endsWith('/') ? path + 'index.html' : path));
  if (!file.startsWith(ROOT)) return res.writeHead(403).end();
  let data;
  try { data = await readFile(file); } catch { return res.writeHead(404).end('not found'); }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' }).end(data);
}).listen(port, '127.0.0.1', () => console.log(`garden-tag promo on http://127.0.0.1:${port}/promo/`));
