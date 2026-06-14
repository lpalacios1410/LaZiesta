import { useCatalogStore } from '../../store/catalogStore'
import { FilterByAvailability } from './FilterByAvailability'
import { FilterBySize } from './FilterBySize'
import { FilterByPrice } from './FilterByPrice'
import { SortSelect } from './SortSelect'
import { ProductCount } from './ProductCount'
import { Button } from '../ui/Button'
import { DEFAULT_PRICE_RANGE } from '../../utils/constants'

export function FilterSidebar() {
  const { filters, total, products, setFilter, resetFilters } = useCatalogStore()

  return (
    <aside className="space-y-6">
      <div className="flex items-center justify-between">
        <ProductCount current={products.length} total={total} />
      </div>

      <FilterByAvailability
        selected={filters.status}
        onChange={status => setFilter('status', status)}
      />

      <FilterBySize
        selected={filters.sizes}
        onChange={sizes => setFilter('sizes', sizes)}
      />

      <FilterByPrice
        range={filters.priceRange}
        min={DEFAULT_PRICE_RANGE[0]}
        max={DEFAULT_PRICE_RANGE[1]}
        onChange={range => setFilter('priceRange', range)}
      />

      <SortSelect
        value={filters.sortBy}
        onChange={sortBy => setFilter('sortBy', sortBy)}
      />

      <Button onClick={resetFilters} variant="ghost" size="sm" className="w-full">
        Limpiar filtros
      </Button>
    </aside>
  )
}
