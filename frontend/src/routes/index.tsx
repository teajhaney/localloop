import { type FormEvent, useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { AlertCircle, Search, X } from 'lucide-react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { EventCard } from '@/features/events/EventCard'
import { EventCardSkeletonGrid } from '@/features/events/EventCardSkeleton'
import { EventFilters } from '@/features/events/EventFilters'
import { EventsEmptyState } from '@/features/events/EventsEmptyState'
import { EventsPagination } from '@/features/events/EventsPagination'
import {
  eventsListQueryOptions,
  useToggleRsvpMutation,
} from '@/features/events/eventsQueries'
import {
  browseSearchSchema,
  type BrowseSearchParams,
  type CityFilter,
  type DateRangeFilter,
  type EventCategoryFilter,
} from '@/features/events/types'

export const Route = createFileRoute('/')({
  validateSearch: browseSearchSchema,
  loaderDeps: ({ search }) => ({
    q: search.q,
    category: search.category ?? 'All',
    city: search.city ?? 'All Cities',
    date: search.date ?? 'all',
    page: search.page ?? 1,
  }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(eventsListQueryOptions(deps))
  },
  component: BrowseEventsPage,
})

function BrowseEventsPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const searchInputRef = useRef<HTMLInputElement>(null)

  const normalizedParams: Required<
    Pick<BrowseSearchParams, 'category' | 'city' | 'date' | 'page'>
  > & { q?: string } = {
    q: search.q,
    category: search.category ?? 'All',
    city: search.city ?? 'All Cities',
    date: search.date ?? 'all',
    page: search.page ?? 1,
  }

  const [searchDraft, setSearchDraft] = useState(normalizedParams.q ?? '')
  const [statusMessage, setStatusMessage] = useState('')
  const lastStatusRef = useRef('')

  useEffect(() => {
    setSearchDraft(normalizedParams.q ?? '')
  }, [normalizedParams.q])

  // Keyboard shortcut: Cmd/Ctrl + K focuses the search input.
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  const { data, isLoading, isFetching, isError, refetch } = useQuery(
    eventsListQueryOptions(normalizedParams),
  )

  const toggleRsvpMutation = useToggleRsvpMutation()

  const totalCount = data?.total ?? 0
  const events = data?.items ?? []

  // Keep announcements polite and avoid skipping duplicate consecutive messages.
  const announce = (message: string) => {
    const next = message === lastStatusRef.current ? `${message}\u00A0` : message
    lastStatusRef.current = next
    setStatusMessage(next)
  }

  function updateSearch(patch: Partial<BrowseSearchParams>) {
    const next = { ...normalizedParams, ...patch }
    navigate({
      search: {
        q: next.q?.trim() ? next.q.trim() : undefined,
        category: next.category === 'All' ? undefined : next.category,
        city: next.city === 'All Cities' ? undefined : next.city,
        date: next.date === 'all' ? undefined : next.date,
        page: next.page && next.page > 1 ? next.page : undefined,
      },
      replace: false,
    })
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    updateSearch({ q: searchDraft, page: 1 })
  }

  function handleClearSearch() {
    setSearchDraft('')
    updateSearch({ q: undefined, page: 1 })
    searchInputRef.current?.focus()
  }

  function handleClearAllFilters() {
    setSearchDraft('')
    navigate({ search: {} })
    announce('All filters cleared.')
  }

  function handleToggleRsvp(eventId: string) {
    const target = events.find((item) => item.id === eventId)
    toggleRsvpMutation.mutate(eventId, {
      onSuccess: (updated) => {
        announce(
          updated.isAttending
            ? `RSVP confirmed for ${updated.title}.`
            : `RSVP canceled for ${updated.title}.`,
        )
      },
      onError: (err) => {
        announce(
          err instanceof Error
            ? err.message
            : `Could not update RSVP for ${target?.title ?? 'event'}.`,
        )
      },
    })
  }

  const pendingEventId = toggleRsvpMutation.isPending
    ? toggleRsvpMutation.variables
    : undefined

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Persistent polite live region for screen reader announcements */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {statusMessage}
      </p>

      {/* Hero Section */}
      <section className="mx-auto max-w-3xl space-y-4 pt-4 pb-1 text-center sm:pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold tracking-[0.02em] text-text-secondary shadow-xs">
          <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
          Zero cost • Instant confirmation • 100% Free RSVPs
        </div>

        <h1
          id="main-content"
          tabIndex={-1}
          className="text-[32px] font-semibold leading-[38px] tracking-[-0.025em] text-text-primary outline-none md:text-[48px] md:leading-[52px] md:tracking-[-0.03em]"
        >
          Find what&apos;s happening in your city
        </h1>

        <p className="mx-auto max-w-xl text-[16px] leading-[24px] text-text-secondary sm:text-[17px] sm:leading-[26px]">
          Curated community gatherings, workshops, and meetups. Free to join, direct
          RSVP.
        </p>

        {/* Search form */}
        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="mx-auto max-w-2xl pt-3"
        >
          <label htmlFor="event-search" className="visually-hidden">
            Search events by topic, neighborhood, or organizer
          </label>
          <div className="flex items-center gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-[var(--shadow-card)] transition-all focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/15">
            <Search
              className="ml-2.5 h-5 w-5 shrink-0 text-text-muted"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="event-search"
              type="search"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              placeholder="Search by topic, neighborhood, or organizer..."
              className="w-full bg-transparent px-1.5 py-2 text-[15px] text-text-primary placeholder:text-text-muted focus:outline-none"
            />
            {searchDraft ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={handleClearSearch}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-text-muted hover:bg-surface-subtle hover:text-text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <kbd className="mr-1 hidden shrink-0 items-center gap-0.5 rounded-lg border border-border bg-canvas px-2 py-1 text-[11px] font-medium text-text-secondary sm:inline-flex">
                <span>⌘</span>
                <span>K</span>
              </kbd>
            )}
            <Button type="submit" size="lg" className="shrink-0">
              Find
            </Button>
          </div>
        </form>
      </section>

      {/* Filter Console */}
      <EventFilters
        city={normalizedParams.city as CityFilter}
        date={normalizedParams.date as DateRangeFilter}
        category={normalizedParams.category as EventCategoryFilter}
        totalCount={totalCount}
        isFetching={isFetching}
        onCityChange={(city) => updateSearch({ city, page: 1 })}
        onDateChange={(date) => updateSearch({ date, page: 1 })}
        onCategoryChange={(category) => updateSearch({ category, page: 1 })}
      />

      {/* Error alert for RSVP mutations */}
      {toggleRsvpMutation.isError ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-destructive-border bg-destructive-bg px-4 py-3 text-[13px] font-medium text-destructive-text"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {toggleRsvpMutation.error instanceof Error
              ? toggleRsvpMutation.error.message
              : 'Could not update your RSVP. Please try again.'}
          </span>
        </div>
      ) : null}

      {/* Event Grid / Loading / Error / Empty */}
      <section aria-label="Upcoming events" className="space-y-8">
        {isLoading ? (
          <EventCardSkeletonGrid count={6} />
        ) : isError ? (
          <Card className="mx-auto max-w-2xl p-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-destructive-bg text-destructive">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-[16px] font-semibold text-text-primary">
              Unable to load events
            </h2>
            <p className="mt-1 text-[14px] text-text-secondary">
              Something went wrong while fetching events. Please try again.
            </p>
            <div className="mt-5">
              <Button variant="primary" onClick={() => refetch()}>
                Try again
              </Button>
            </div>
          </Card>
        ) : events.length === 0 ? (
          <EventsEmptyState onClearFilters={handleClearAllFilters} />
        ) : (
          <>
            <ul
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              role="list"
            >
              {events.map((event, index) => (
                <li key={event.id} className="flex">
                  <div className="w-full">
                    <EventCard
                      event={event}
                      isPriority={index < 3}
                      isPending={pendingEventId === event.id}
                      onToggleRsvp={handleToggleRsvp}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <EventsPagination
              page={data?.page ?? 1}
              totalPages={data?.totalPages ?? 1}
              onPageChange={(page) => {
                updateSearch({ page })
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </>
        )}
      </section>
    </div>
  )
}
