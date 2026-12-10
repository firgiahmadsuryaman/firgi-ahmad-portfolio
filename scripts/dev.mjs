import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = process.cwd();
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = normalize(join(root, pathname === '/' ? 'index.html' : pathname));
    if (!file.startsWith(root)) throw new Error('Invalid path');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

let port = Number(process.env.PORT || 4173);
const firstPort = port;
server.on('error', error => {
  if (error.code === 'EADDRINUSE' && port < firstPort + 10) {
    port += 1;
    server.listen(port, '0.0.0.0');
    return;
  }
  console.error(`Unable to start preview server: ${error.message}`);
  process.exitCode = 1;
});
server.on('listening', () => {
  const address = server.address();
  console.log(`Portfolio preview: http://localhost:${address.port}`);
  if (address.port !== firstPort) console.log(`Port ${firstPort} was busy, so the preview moved to ${address.port}.`);
});
server.listen(port, '0.0.0.0');
