import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  XCircle,
} from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { cn } from '@/lib/cn'
import type { LocalEvent } from './types'

interface EventCardProps {
  event: LocalEvent
  isPriority?: boolean
  isPending?: boolean
  onToggleRsvp: (eventId: string) => void
}

const FEW_SPOTS_THRESHOLD = 4

export function EventCard({
  event,
  isPriority = false,
  isPending = false,
  onToggleRsvp,
}: EventCardProps) {
  const spotsLeft = Math.max(0, event.capacity - event.attendingCount)
  const isCanceled = event.status === 'canceled'
  const isFull = !isCanceled && !event.isAttending && spotsLeft === 0
  const isFewSpots =
    !isCanceled && !event.isAttending && spotsLeft > 0 && spotsLeft <= FEW_SPOTS_THRESHOLD

  const cardStateClass = isCanceled
    ? 'border-border/70 bg-surface/75 opacity-75'
    : event.isAttending
      ? 'border-2 border-success/40'
      : 'border-border'

  return (
    <Card
      as="article"
      interactive={!isCanceled}
      className={cn('group flex h-full flex-col overflow-hidden', cardStateClass)}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-surface-subtle">
        <img
          src={event.coverImage}
          alt={event.coverAlt}
          width={640}
          height={360}
          loading={isPriority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={isPriority ? 'high' : 'auto'}
          className={cn(
            'h-full w-full object-cover transition-transform duration-300',
            isCanceled
              ? 'grayscale-[45%]'
              : 'group-hover:scale-[1.03] motion-reduce:group-hover:scale-100',
          )}
        />

        {/* Category pill */}
        <Badge
          variant="surface"
          className={cn(
            'absolute top-3 left-3',
            isCanceled && 'text-text-muted',
          )}
        >
          {event.category}
        </Badge>

        {/* Status / Availability pill */}
        {isCanceled ? (
          <Badge variant="destructive" className="absolute top-3 right-3 shadow-sm">
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Canceled
          </Badge>
        ) : event.isAttending ? (
          <Badge variant="success" className="absolute top-3 right-3 shadow-sm">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Going
          </Badge>
        ) : isFull ? (
          <Badge variant="destructive" className="absolute top-3 right-3 shadow-sm">
            Full
          </Badge>
        ) : isFewSpots ? (
          <Badge variant="warning" className="absolute top-3 right-3 shadow-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-warning motion-safe:animate-pulse"
              aria-hidden="true"
            />
            Few spots left
          </Badge>
        ) : (
          <Badge variant="surface" className="absolute top-3 right-3">
            {spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div
            className={cn(
              'flex items-center gap-1.5 text-[12px] font-medium leading-4',
              isCanceled
                ? 'text-text-muted line-through'
                : event.isAttending
                  ? 'font-semibold text-success'
                  : isFull
                    ? 'text-text-muted'
                    : 'text-primary',
            )}
          >
            {event.isAttending ? (
              <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {event.dateLabel} • {event.timeLabel}
            </span>
          </div>

          <h2
            className={cn(
              'line-clamp-2 text-[16px] font-semibold leading-[22px] tracking-[-0.015em] transition-colors',
              isCanceled
                ? 'text-text-secondary line-through'
                : 'text-text-primary group-hover:text-primary',
            )}
          >
            {event.title}
          </h2>

          <p className="flex items-center gap-1.5 text-[13px] leading-[18px] text-text-secondary">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-text-muted" aria-hidden="true" />
            <span className="truncate">
              {event.venue} • {event.neighborhood}
            </span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3.5">
          <span
            className={cn(
              'text-[12px] font-medium leading-4',
              isCanceled
                ? 'text-destructive-text'
                : event.isAttending
                  ? 'text-success'
                  : isFewSpots
                    ? 'text-warning-text'
                    : 'text-text-secondary',
            )}
          >
            {isCanceled
              ? 'Called off by organizer'
              : event.isAttending
                ? 'Your RSVP is confirmed'
                : isFull
                  ? `Capacity reached (${event.attendingCount}/${event.capacity})`
                  : isFewSpots
                    ? `Only ${spotsLeft} ${spotsLeft === 1 ? 'seat' : 'seats'} left`
                    : `${event.attendingCount} attending`}
          </span>

          {isCanceled ? (
            <Button
              variant="secondary"
              size="sm"
              disabled
              aria-label={`${event.title} is unavailable`}
            >
              Unavailable
            </Button>
          ) : isFull ? (
            <Button
              variant="secondary"
              size="sm"
              disabled
              aria-label={`${event.title} is full`}
            >
              Full
            </Button>
          ) : event.isAttending ? (
            <Button
              variant="attending"
              size="sm"
              disabled={isPending}
              onClick={() => onToggleRsvp(event.id)}
              aria-label={`Cancel RSVP for ${event.title}`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {isPending ? 'Updating…' : "You're Going"}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              disabled={isPending}
              onClick={() => onToggleRsvp(event.id)}
              aria-label={`RSVP to ${event.title}`}
            >
              {isPending ? 'Saving…' : 'RSVP'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
