interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
}

const buildPageNumbers = (
  current: number,
  total: number,
): Array<number | 'ellipsis'> => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }

  const pages: Array<number | 'ellipsis'> = [1];

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) {
    pages.push('ellipsis');
  }

  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (end < total - 1) {
    pages.push('ellipsis');
  }

  pages.push(total);
  return pages;
};

export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
  itemLabel = 'TOTAL',
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const pageNumbers = buildPageNumbers(currentPage, totalPages);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 border-t border-outline-variant/50 bg-surface-container-lowest">
      <div className="text-[10px] font-headline font-bold text-secondary tracking-widest uppercase">
        PÁGINA {currentPage} DE {totalPages}
        {totalItems !== undefined ? ` (${totalItems} ${itemLabel})` : ''}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="px-3 py-1.5 border border-outline-variant bg-white text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-40 hover:bg-surface-container transition-colors"
        >
          ANTERIOR
        </button>

        {pageNumbers.map((item, idx) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 py-1.5 text-xs text-secondary select-none"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === currentPage ? 'page' : undefined}
              className={`min-w-[32px] px-2.5 py-1.5 border text-[11px] font-headline font-bold transition-colors ${
                item === currentPage
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-secondary border-outline-variant hover:bg-surface-container hover:text-black'
              }`}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() =>
            currentPage < totalPages && onPageChange(currentPage + 1)
          }
          disabled={currentPage >= totalPages}
          className="px-3 py-1.5 border border-outline-variant bg-white text-[10px] font-headline font-bold tracking-widest uppercase disabled:opacity-40 hover:bg-surface-container transition-colors"
        >
          SIGUIENTE
        </button>
      </div>
    </div>
  );
};
