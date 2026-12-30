import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant =
  | 'neutral'
  | 'surface'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'primary'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-subtle text-text-secondary border-border',
  surface: 'bg-surface/95 text-text-primary border-border/70 backdrop-blur-md shadow-sm',
  success: 'bg-success-bg text-success-text border-success-border',
  warning: 'bg-warning-bg text-warning-text border-warning-border',
  destructive: 'bg-destructive-bg text-destructive-text border-destructive-border',
  primary: 'bg-primary-soft text-primary border-primary-border',
}

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-[14px] tracking-[0.02em] whitespace-nowrap',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}
