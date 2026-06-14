import { cn } from '../../utils/formatters'

interface BadgeProps {
  variant?: 'default' | 'success' | 'danger' | 'new'
  children: string
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full',
        variant === 'default' && 'bg-border text-text-light',
        variant === 'success' && 'bg-green-100 text-green-800',
        variant === 'danger' && 'bg-red-100 text-red-800',
        variant === 'new' && 'bg-accent text-white'
      )}
    >
      {children}
    </span>
  )
}
