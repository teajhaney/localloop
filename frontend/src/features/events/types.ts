import { z } from 'zod'

export const EVENT_CATEGORIES = [
  'All',
  'Meetup',
  'Workshop',
  'Popup',
  'Social',
  'Other',
] as const

export type EventCategoryFilter = (typeof EVENT_CATEGORIES)[number]
export type EventCategory = Exclude<EventCategoryFilter, 'All'>

export const DATE_RANGES = [
  { value: 'all', label: 'Any Date' },
  { value: 'weekend', label: 'This Weekend' },
  { value: 'next-week', label: 'Next Week' },
] as const

export type DateRangeFilter = (typeof DATE_RANGES)[number]['value']

export const CITY_OPTIONS = [
  'All Cities',
  'San Francisco, CA',
  'Oakland, CA',
  'Berkeley, CA',
] as const

export type CityFilter = (typeof CITY_OPTIONS)[number]

export type EventStatus = 'open' | 'canceled'

export interface LocalEvent {
  id: string
  slug: string
  title: string
  category: EventCategory
  dateLabel: string
  timeLabel: string
  dateBucket: Exclude<DateRangeFilter, 'all'>
  venue: string
  neighborhood: string
  city: Exclude<CityFilter, 'All Cities'>
  organizer: string
  coverImage: string
  coverAlt: string
  capacity: number
  attendingCount: number
  status: EventStatus
  isAttending: boolean
}

export const browseSearchSchema = z.object({
  q: z.string().optional().catch(undefined),
  category: z.enum(EVENT_CATEGORIES).optional().catch('All'),
  city: z.enum(CITY_OPTIONS).optional().catch('All Cities'),
  date: z.enum(['all', 'weekend', 'next-week']).optional().catch('all'),
  page: z.coerce.number().int().min(1).optional().catch(1),
})

export type BrowseSearchParams = z.infer<typeof browseSearchSchema>

export interface EventListResponse {
  items: LocalEvent[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
