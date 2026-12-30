import { Card } from '@/components/Card'

interface EventCardSkeletonGridProps {
  count?: number
}

export function EventCardSkeletonGrid({ count = 6 }: EventCardSkeletonGridProps) {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-hidden="true"
      inert
    >
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="overflow-hidden">
          <div className="skeleton-shimmer aspect-video w-full" />
          <div className="space-y-3 p-5">
            <div className="skeleton-shimmer h-3 w-2/5 rounded-full" />
            <div className="skeleton-shimmer h-5 w-4/5 rounded-md" />
            <div className="skeleton-shimmer h-3.5 w-3/5 rounded-full" />
            <div className="flex items-center justify-between border-t border-border/70 pt-3.5">
              <div className="skeleton-shimmer h-3 w-20 rounded-full" />
              <div className="skeleton-shimmer h-8 w-20 rounded-[10px]" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
