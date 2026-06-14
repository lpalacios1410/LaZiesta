import type { Size } from '../../types'
import { SIZES } from '../../utils/constants'
import { cn } from '../../utils/formatters'

interface FilterBySizeProps {
  selected: Size[]
  onChange: (sizes: Size[]) => void
}

export function FilterBySize({ selected, onChange }: FilterBySizeProps) {
  const toggle = (size: Size) => {
    if (selected.includes(size)) {
      onChange(selected.filter(s => s !== size))
    } else {
      onChange([...selected, size])
    }
  }

  return (
    <div>
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-light mb-2">Talla</span>
      <div className="flex gap-1.5">
        {SIZES.map(size => {
          const isActive = selected.includes(size)
          return (
            <button
              key={size}
              onClick={() => toggle(size)}
              className={cn(
                'w-9 h-9 rounded-lg text-xs font-medium transition-all cursor-pointer',
                isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white border border-border text-text hover:border-accent hover:text-primary'
              )}
            >
              {size}
            </button>
          )
        })}
      </div>
    </div>
  )
}
