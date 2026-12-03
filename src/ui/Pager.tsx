export interface PagerProps {
  page: number;
  pageCount: number;
  onPrevious(): void;
  onNext(): void;
}

export function Pager({ page, pageCount, onPrevious, onNext }: PagerProps) {
  return (
    <nav aria-label="Pages">
      <button type="button" onClick={onPrevious} disabled={page <= 1}>
        Previous
      </button>
      <span aria-live="polite">
        Page {page} of {pageCount}
      </span>
      <button type="button" onClick={onNext} disabled={page >= pageCount}>
        Next
      </button>
    </nav>
  );
}
