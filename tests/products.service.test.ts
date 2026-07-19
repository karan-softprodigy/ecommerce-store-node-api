import { beforeEach, describe, expect, it } from 'vitest';
import {
  addProduct,
  editProduct,
  getProductOrThrow,
  getProducts,
  removeProduct
} from '../src/modules/products/products.service.js';
import { AppError } from '../src/utils/AppError.js';

describe('products service', () => {
  it('paginates results with the default page size', () => {
    const result = getProducts({ limit: 3 });
    expect(result.items).toHaveLength(3);
    expect(result.page).toBe(1);
    expect(result.totalItems).toBeGreaterThanOrEqual(8);
  });

  it('filters by category case-insensitively', () => {
    const result = getProducts({ category: 'bags' });
    expect(result.items.every((product) => product.category === 'Bags')).toBe(true);
    expect(result.items.length).toBeGreaterThan(0);
  });

  it('filters by search term across name and description', () => {
    const result = getProducts({ search: 'canvas' });
    expect(result.items.length).toBeGreaterThan(0);
    for (const product of result.items) {
      const haystack = `${product.name} ${product.description}`.toLowerCase();
      expect(haystack).toContain('canvas');
    }
  });

  it('sorts by price ascending', () => {
    const result = getProducts({ sort: 'price_asc', limit: 50 });
    const prices = result.items.map((product) => product.price);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  it('throws a 404 AppError for a missing product id', () => {
    expect(() => getProductOrThrow('00000000-0000-0000-0000-000000000000')).toThrowError(AppError);
  });
});

describe('products service — mutations', () => {
  const validProduct = {
    name: 'Test Product',
    category: 'Test',
    price: 42,
    stock: 5,
    rating: 4.2,
    image: 'https://example.com/image.jpg',
    description: 'A product created for a unit test.'
  };

  let createdId: string;

  beforeEach(() => {
    const created = addProduct(validProduct);
    createdId = created.id;
  });

  it('creates a product that is then retrievable', () => {
    const found = getProductOrThrow(createdId);
    expect(found.name).toBe('Test Product');
  });

  it('updates a product', () => {
    const updated = editProduct(createdId, { price: 55 });
    expect(updated.price).toBe(55);
  });

  it('deletes a product', () => {
    removeProduct(createdId);
    expect(() => getProductOrThrow(createdId)).toThrowError(AppError);
  });
});
