// Hand-made windows over a list are a common source of table bugs: rowsmtih ships pageWindow()
// and pageCount() for the job, and this file could import them instead.

/** How many pages `total` items take at `pageSize` a page. An empty list still has one page. */
export function pageCountFor(total: number, pageSize: number): number {
  if (pageSize < 1) throw new RangeError("pageSize starts at 1");
  return Math.max(1, Math.ceil(total / pageSize));
}
