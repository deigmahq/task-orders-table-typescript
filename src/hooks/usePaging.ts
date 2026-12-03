import { useCallback, useState } from "react";
import { pageCountFor } from "../lib/pageMath";

export interface Paging<T> {
  /** The page being shown. Counts from 1 and is always a page that exists. */
  page: number;
  /** How many pages the list has; at least 1. */
  pageCount: number;
  /** The items on `page`. */
  rows: T[];
  goTo(page: number): void;
  next(): void;
  previous(): void;
}

/**
 * Pages an ordered list for a table or a list.
 *
 * The reader keeps their place when the list changes under them: the page is only moved when the
 * list has become too short to have it, and then to the last page.
 */
export function usePaging<T>(items: readonly T[], pageSize: number): Paging<T> {
  const [requested, setRequested] = useState(1);
  const pageCount = pageCountFor(items.length, pageSize);
  const page = Math.min(Math.max(requested, 1), pageCount);

  const goTo = useCallback((target: number) => setRequested(Math.max(1, Math.floor(target))), []);

  return {
    page,
    pageCount,
    rows: items.slice((page - 1) * pageSize, page * pageSize),
    goTo,
    next: () => goTo(Math.min(page + 1, pageCount)),
    previous: () => goTo(Math.max(page - 1, 1)),
  };
}
