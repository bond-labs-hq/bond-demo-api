import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listProducts, getProduct } from '../src/products.js';

test('lista todos los productos', () => {
  assert.equal(listProducts().length, 6);
});

test('busca un producto por id', () => {
  assert.equal(getProduct(2).name, 'Flat white');
  assert.equal(getProduct(99), null);
});
