import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/formatters'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
}

export function Select({ label, className, children, ...props }: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-text-light">
          {label}
        </label>
      )}
      <select
        className={cn(
          'w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm text-primary',
          'focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent',
          'appearance-none cursor-pointer',
          className
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}
