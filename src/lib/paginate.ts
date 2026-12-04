export type Page<T> = {
  items: T[];
  /** 1-based. */
  page: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
};

/**
 * Returns one page of `items`, or null when `page` is not a whole number in 1..totalPages
 * (callers then show 404). An empty list still has one, empty, page.
 */
export function paginate<T>(items: readonly T[], page: number, perPage: number): Page<T> | null {
  if (!Number.isInteger(perPage) || perPage < 1) {
    throw new RangeError(`perPage must be a positive integer, got ${perPage}`);
  }
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return null;

  const start = (page - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    page,
    totalPages,
    hasPrevious: page > 1,
    hasNext: page < totalPages,
  };
}

/**
 * Reads the `?page=` search param. Missing or empty means page 1; anything that is not a
 * plain positive whole number gives null.
 */
export function parsePageParam(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === undefined || raw === "") return 1;
  if (!/^[1-9]\d*$/.test(raw)) return null;
  return Number(raw);
}
