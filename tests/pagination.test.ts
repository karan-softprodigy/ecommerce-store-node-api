import { describe, expect, it } from 'vitest';
import { paginate, parsePagination } from '../src/utils/pagination.js';

describe('pagination utils', () => {
  it('defaults to page 1, limit 10 when nothing is provided', () => {
    expect(parsePagination({})).toEqual({ page: 1, limit: 10 });
  });

  it('caps limit at 50', () => {
    expect(parsePagination({ limit: '500' })).toEqual({ page: 1, limit: 50 });
  });

  it('slices items according to page and limit', () => {
    const items = Array.from({ length: 25 }, (_, i) => i + 1);
    const result = paginate(items, { page: 2, limit: 10 });

    expect(result.items).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    expect(result.totalPages).toBe(3);
    expect(result.totalItems).toBe(25);
  });
});
