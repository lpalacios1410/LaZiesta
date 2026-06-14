import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/formatters'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer',
        variant === 'primary' && 'bg-primary text-white hover:bg-[#2D2D4E]',
        variant === 'outline' && 'border border-accent text-primary hover:bg-accent/10',
        variant === 'ghost' && 'text-text-light hover:text-primary hover:bg-border/30',
        size === 'sm' && 'px-3 py-1.5 text-xs',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3 text-base',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
