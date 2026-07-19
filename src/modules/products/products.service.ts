import { AppError } from '../../utils/AppError.js';
import { paginate, parsePagination } from '../../utils/pagination.js';
import {
  createProduct,
  deleteProduct,
  findProductById,
  listProducts,
  updateProduct,
  type NewProduct
} from './products.repository.js';

interface ListProductsQuery {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'rating';
}

export function getProducts(query: ListProductsQuery) {
  let results = listProducts();

  if (query.category) {
    results = results.filter((product) => product.category.toLowerCase() === query.category!.toLowerCase());
  }

  if (query.search) {
    const term = query.search.trim().toLowerCase();
    results = results.filter(
      (product) =>
        product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term)
    );
  }

  switch (query.sort) {
    case 'price_asc':
      results = results.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      results = results.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      results = results.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      results = results.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
      break;
  }

  return paginate(results, parsePagination(query));
}

export function getProductOrThrow(id: string) {
  const product = findProductById(id);
  if (!product) throw AppError.notFound('Product');
  return product;
}

export function addProduct(input: NewProduct) {
  return createProduct(input);
}

export function editProduct(id: string, input: Partial<NewProduct>) {
  const updated = updateProduct(id, input);
  if (!updated) throw AppError.notFound('Product');
  return updated;
}

export function removeProduct(id: string) {
  const deleted = deleteProduct(id);
  if (!deleted) throw AppError.notFound('Product');
}
