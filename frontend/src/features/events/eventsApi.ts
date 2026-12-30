import { INITIAL_MOCK_EVENTS } from './mockEvents'
import type { BrowseSearchParams, EventListResponse, LocalEvent } from './types'

const PAGE_SIZE = 6

// Local in-memory store until the Go backend event endpoints are wired.
let eventsStore: LocalEvent[] = INITIAL_MOCK_EVENTS.map((event) => ({ ...event }))

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function listEvents(
  params: BrowseSearchParams,
): Promise<EventListResponse> {
  // Brief simulated latency so loading states remain testable in dev without delaying SSR too much.
  if (typeof window !== 'undefined') {
    await wait(120)
  }

  const query = params.q?.trim().toLowerCase() ?? ''
  const category = params.category ?? 'All'
  const city = params.city ?? 'All Cities'
  const date = params.date ?? 'all'
  const requestedPage = params.page ?? 1

  const filtered = eventsStore.filter((event) => {
    if (category !== 'All' && event.category !== category) return false
    if (city !== 'All Cities' && event.city !== city) return false
    if (date !== 'all' && event.dateBucket !== date) return false

    if (query) {
      const haystack = `${event.title} ${event.venue} ${event.neighborhood} ${event.city} ${event.organizer} ${event.category}`.toLowerCase()
      if (!haystack.includes(query)) return false
    }

    return true
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const page = Math.min(Math.max(1, requestedPage), totalPages)
  const start = (page - 1) * PAGE_SIZE
  const items = filtered.slice(start, start + PAGE_SIZE)

  return {
    items,
    total,
    page,
    pageSize: PAGE_SIZE,
    totalPages,
  }
}

export async function toggleEventRsvp(eventId: string): Promise<LocalEvent> {
  if (typeof window !== 'undefined') {
    await wait(140)
  }

  const index = eventsStore.findIndex((event) => event.id === eventId)
  if (index === -1) {
    throw new Error('Event not found.')
  }

  const current = eventsStore[index]
  if (current.status === 'canceled') {
    throw new Error('This event has been canceled.')
  }

  if (!current.isAttending && current.attendingCount >= current.capacity) {
    throw new Error('This event is at full capacity.')
  }

  const updated: LocalEvent = current.isAttending
    ? {
        ...current,
        isAttending: false,
        attendingCount: Math.max(0, current.attendingCount - 1),
      }
    : {
        ...current,
        isAttending: true,
        attendingCount: current.attendingCount + 1,
      }

  eventsStore = [
    ...eventsStore.slice(0, index),
    updated,
    ...eventsStore.slice(index + 1),
  ]

  return updated
}
