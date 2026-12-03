/** Page arithmetic for tables and lists: pageWindow() and pageCount(). */

export const version = "0.2.0";

/** Pages needed for `total` items, at least one. */
export function pageCount(total: number, pageSize: number): number {
  if (pageSize < 1) throw new RangeError("pageSize starts at 1");
  return Math.max(1, Math.ceil(total / pageSize));
}

/** The items on `page` of an ordered list. Pages count from 1. */
export function pageWindow<T>(items: readonly T[], page: number, pageSize: number): T[] {
  if (page < 1 || pageSize < 1) throw new RangeError("page and pageSize start at 1");
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
