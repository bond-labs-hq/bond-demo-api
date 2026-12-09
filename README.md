# bond-demo-api

API de la tienda de café que usan las demos de
[bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator). Node 22, sin
dependencias.

```sh
npm start   # http://localhost:3000/api/products
npm test
```

| Ruta | Qué devuelve |
| --- | --- |
| `GET /api/products` | El catálogo |
| `GET /api/products/:id` | Un producto (404 si no existe) |
