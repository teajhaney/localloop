import { RotateCcw, SearchX } from 'lucide-react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'

interface EventsEmptyStateProps {
  onClearFilters: () => void
}

export function EventsEmptyState({ onClearFilters }: EventsEmptyStateProps) {
  return (
    <Card className="mx-auto max-w-2xl px-6 py-12 text-center sm:p-14">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-subtle text-text-muted">
        <SearchX className="h-7 w-7" aria-hidden="true" />
      </div>
      <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-text-primary">
        No events match your filters
      </h2>
      <p className="mx-auto mt-1.5 max-w-sm text-[15px] leading-[22px] text-text-secondary">
        Try selecting another category, city, or search term to discover community
        gatherings near you.
      </p>
      <div className="mt-6">
        <Button variant="primary" size="lg" onClick={onClearFilters}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Clear all filters
        </Button>
      </div>
    </Card>
  )
}
