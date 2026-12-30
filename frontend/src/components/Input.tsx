import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-[10px] border border-border bg-surface px-3.5 py-2.5 text-[15px] leading-[22px] text-text-primary',
        'placeholder:text-text-muted transition-colors duration-150',
        'focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15',
        'disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted',
        className,
      )}
      {...props}
    />
  )
})
