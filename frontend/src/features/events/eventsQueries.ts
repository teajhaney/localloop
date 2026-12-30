import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { listEvents, toggleEventRsvp } from './eventsApi'
import type { BrowseSearchParams } from './types'

export const eventsKeys = {
  all: ['events'] as const,
  list: (params: BrowseSearchParams) => ['events', 'list', params] as const,
}

export function eventsListQueryOptions(params: BrowseSearchParams) {
  return queryOptions({
    queryKey: eventsKeys.list(params),
    queryFn: () => listEvents(params),
  })
}

export function useToggleRsvpMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (eventId: string) => toggleEventRsvp(eventId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: eventsKeys.all }),
  })
}
