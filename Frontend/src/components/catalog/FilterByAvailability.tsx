import type { ProductStatus } from '../../types'
import { cn } from '../../utils/formatters'

interface FilterByAvailabilityProps {
  selected: ProductStatus | 'todas'
  onChange: (status: ProductStatus | 'todas') => void
}

const options = [
  { value: 'todas' as const, label: 'Todas' },
  { value: 'disponible' as const, label: 'Disponible' },
  { value: 'agotado' as const, label: 'Agotado' },
]

export function FilterByAvailability({ selected, onChange }: FilterByAvailabilityProps) {
  return (
    <div>
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-light mb-2">Disponibilidad</span>
      <div className="space-y-1.5">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              'flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-all cursor-pointer',
              selected === opt.value
                ? 'bg-primary/5 text-primary font-medium'
                : 'text-text-light hover:text-primary hover:bg-border/30'
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded border-2 flex items-center justify-center transition-colors',
                selected === opt.value ? 'border-accent bg-accent' : 'border-border'
              )}
            >
              {selected === opt.value && (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
