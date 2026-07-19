import crypto from 'node:crypto';
import { productSeed } from '../../data/products.seed.js';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  image: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

const products: Product[] = productSeed.map((seed) => {
  const now = new Date().toISOString();
  return { id: crypto.randomUUID(), createdAt: now, updatedAt: now, ...seed };
});

export function listProducts(): Product[] {
  return [...products];
}

export function findProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export type NewProduct = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;

export function createProduct(data: NewProduct): Product {
  const now = new Date().toISOString();
  const product: Product = { id: crypto.randomUUID(), createdAt: now, updatedAt: now, ...data };
  products.push(product);
  return product;
}

export function updateProduct(id: string, data: Partial<NewProduct>): Product | undefined {
  const product = findProductById(id);
  if (!product) return undefined;
  Object.assign(product, data, { updatedAt: new Date().toISOString() });
  return product;
}

export function deleteProduct(id: string): boolean {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}
