import { createServer } from 'node:http';
import { listProducts, getProduct } from './products.js';

export function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const send = (status, body) => {
    res.writeHead(status, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
    res.end(JSON.stringify(body));
  };
  if (url.pathname === '/api/products') return send(200, listProducts());
  const m = url.pathname.match(/^\/api\/products\/(\d+)$/);
  if (m) {
    const p = getProduct(Number(m[1]));
    return p ? send(200, p) : send(404, { error: 'not_found' });
  }
  send(404, { error: 'not_found' });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? 3000);
  createServer(handle).listen(port, () => console.log(`API en http://localhost:${port}`));
}
