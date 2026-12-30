import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from '@/components/Button'

interface EventsPaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function EventsPagination({
  page,
  totalPages,
  onPageChange,
}: EventsPaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-2 pt-2"
    >
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Previous
      </Button>

      <div className="flex items-center gap-1 px-1">
        {pages.map((pageNumber) => {
          const isCurrent = pageNumber === page
          return (
            <button
              key={pageNumber}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              aria-label={`Page ${pageNumber}`}
              onClick={() => onPageChange(pageNumber)}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-[10px] text-[13px] font-medium transition-colors',
                isCurrent
                  ? 'bg-text-primary font-semibold text-white shadow-sm'
                  : 'text-text-secondary hover:bg-surface-subtle hover:text-text-primary',
              )}
            >
              {pageNumber}
            </button>
          )
        })}
      </div>

      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </nav>
  )
}
