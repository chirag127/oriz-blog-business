export interface PageSlice<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly pageCount: number;
}

export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / size));
}

export function paginate<T>(items: readonly T[], page: number, size: number): PageSlice<T> {
  const count = pageCount(items.length, size);
  if (!Number.isInteger(page) || page < 1 || page > count) {
    throw new Error(`Page ${page} is out of range 1..${count}`);
  }
  return { items: items.slice((page - 1) * size, page * size), page, pageCount: count };
}
