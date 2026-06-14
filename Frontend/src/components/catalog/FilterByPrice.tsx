interface FilterByPriceProps {
  range: [number, number]
  min: number
  max: number
  onChange: (range: [number, number]) => void
}

export function FilterByPrice({ range, min, max, onChange }: FilterByPriceProps) {
  return (
    <div>
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-light mb-3">Precio</span>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={range[0]}
            min={min}
            max={range[1]}
            onChange={e => onChange([Number(e.target.value), range[1]])}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
            placeholder={`$${min}`}
          />
          <span className="text-text-light text-xs">—</span>
          <input
            type="number"
            value={range[1]}
            min={range[0]}
            max={max}
            onChange={e => onChange([range[0], Number(e.target.value)])}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
            placeholder={`$${max}`}
          />
        </div>
      </div>
    </div>
  )
}
