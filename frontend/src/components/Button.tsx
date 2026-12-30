import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'attending'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white shadow-sm hover:bg-primary-hover active:bg-primary-active disabled:bg-surface-subtle disabled:text-text-muted disabled:border disabled:border-border disabled:shadow-none',
  secondary:
    'bg-surface-subtle text-text-primary hover:bg-stone-200/80 disabled:opacity-50',
  outline:
    'bg-surface text-text-primary border border-border hover:bg-surface-subtle disabled:opacity-50',
  ghost:
    'bg-transparent text-text-secondary hover:bg-surface-subtle hover:text-text-primary disabled:opacity-50',
  attending:
    'bg-success-bg text-success-text border border-success-border hover:bg-emerald-100/80',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[13px] leading-4 gap-1.5 rounded-[10px]',
  md: 'px-4 py-2 text-[13px] leading-4 gap-1.5 rounded-[10px]',
  lg: 'px-5 py-2.5 text-sm leading-5 gap-2 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center font-medium whitespace-nowrap transition-colors duration-150 select-none',
        'active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  )
})
