import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  interactive?: boolean
  as?: 'div' | 'article' | 'section'
}

export function Card({
  className,
  interactive = false,
  as: Component = 'div',
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        'card-surface rounded-2xl border border-border bg-surface',
        interactive && 'card-surface-interactive',
        className,
      )}
      {...props}
    />
  )
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5', className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex items-center justify-between border-t border-border/70 px-5 py-3.5', className)}
      {...props}
    />
  )
}
