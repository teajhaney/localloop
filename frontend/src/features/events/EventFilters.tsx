import { useId } from 'react'
import { Calendar, ChevronDown, MapPin } from 'lucide-react'
import { cn } from '@/lib/cn'
import {
  CITY_OPTIONS,
  DATE_RANGES,
  EVENT_CATEGORIES,
  type CityFilter,
  type DateRangeFilter,
  type EventCategoryFilter,
} from './types'

interface EventFiltersProps {
  city: CityFilter
  date: DateRangeFilter
  category: EventCategoryFilter
  totalCount: number
  isFetching?: boolean
  onCityChange: (city: CityFilter) => void
  onDateChange: (date: DateRangeFilter) => void
  onCategoryChange: (category: EventCategoryFilter) => void
}

export function EventFilters({
  city,
  date,
  category,
  totalCount,
  isFetching = false,
  onCityChange,
  onDateChange,
  onCategoryChange,
}: EventFiltersProps) {
  const citySelectId = useId()
  const dateSelectId = useId()

  return (
    <section
      aria-label="Event filters"
      className="card-surface space-y-4 rounded-2xl border border-border bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 border-b border-border/70 pb-3.5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* City select */}
          <div className="relative flex items-center">
            <label htmlFor={citySelectId} className="visually-hidden">
              Filter by city
            </label>
            <MapPin
              className="pointer-events-none absolute left-3 h-4 w-4 text-primary"
              aria-hidden="true"
            />
            <select
              id={citySelectId}
              name="city"
              value={city}
              onChange={(event) => onCityChange(event.target.value as CityFilter)}
              className="appearance-none rounded-xl border border-border bg-canvas py-2 pr-9 pl-9 text-[13px] font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-surface-subtle/70"
            >
              {CITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 h-4 w-4 text-text-muted"
              aria-hidden="true"
            />
          </div>

          {/* Date range select */}
          <div className="relative flex items-center">
            <label htmlFor={dateSelectId} className="visually-hidden">
              Filter by date
            </label>
            <Calendar
              className="pointer-events-none absolute left-3 h-4 w-4 text-text-muted"
              aria-hidden="true"
            />
            <select
              id={dateSelectId}
              name="date"
              value={date}
              onChange={(event) => onDateChange(event.target.value as DateRangeFilter)}
              className="appearance-none rounded-xl border border-border bg-canvas py-2 pr-9 pl-9 text-[13px] font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-surface-subtle/70"
            >
              {DATE_RANGES.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 h-4 w-4 text-text-muted"
              aria-hidden="true"
            />
          </div>
        </div>

        <p className="flex items-center gap-2 text-[13px] text-text-secondary">
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              isFetching ? 'bg-primary motion-safe:animate-pulse' : 'bg-success',
            )}
            aria-hidden="true"
          />
          <span>
            Showing{' '}
            <strong className="font-semibold text-text-primary">
              {totalCount} {totalCount === 1 ? 'event' : 'events'}
            </strong>
          </span>
        </p>
      </div>

      {/* Category pills */}
      <ul
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
        role="list"
      >
        {EVENT_CATEGORIES.map((item) => {
          const isActive = category === item
          return (
            <li key={item}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(item)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
                  isActive
                    ? 'border-text-primary bg-text-primary text-white shadow-sm'
                    : 'border-border bg-canvas text-text-secondary hover:border-border-strong hover:bg-surface-subtle hover:text-text-primary',
                )}
              >
                {item}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
