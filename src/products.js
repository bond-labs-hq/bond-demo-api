// Catálogo en memoria de la tienda de demo.
export const products = [
  { id: 1, name: 'Espresso', category: 'cafe', price: 1.6 },
  { id: 2, name: 'Flat white', category: 'cafe', price: 2.8 },
  { id: 3, name: 'Cold brew', category: 'cafe', price: 3.2 },
  { id: 4, name: 'Té matcha', category: 'te', price: 3.0 },
  { id: 5, name: 'Croissant', category: 'bolleria', price: 1.9 },
  { id: 6, name: 'Cookie de avena', category: 'bolleria', price: 2.1 },
];

export function listProducts() {
  return products;
}

export function getProduct(id) {
  return products.find((p) => p.id === id) ?? null;
}
