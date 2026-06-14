import type { SortOption } from '../../types'
import { SORT_OPTIONS } from '../../utils/constants'
import { Select } from '../ui/Select'

interface SortSelectProps {
  value: SortOption
  onChange: (sort: SortOption) => void
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <Select label="Ordenar por" value={value} onChange={e => onChange(e.target.value as SortOption)}>
      {SORT_OPTIONS.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </Select>
  )
}
