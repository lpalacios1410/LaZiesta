import { useProducts } from '../hooks/useProducts'
import { FilterSidebar } from '../components/catalog/FilterSidebar'
import { ProductGrid } from '../components/catalog/ProductGrid'
import { Pagination } from '../components/catalog/Pagination'

export function CatalogPage() {
  const { products, isLoading, error, total, filters, resetFilters, setPage } = useProducts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-bold text-primary">Catálogo</h1>
        <p className="text-text-light text-sm mt-1">Explora todos nuestros diseños</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-24">
            <FilterSidebar />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <ProductGrid
            products={products}
            isLoading={isLoading}
            error={error}
            total={total}
            onResetFilters={resetFilters}
          />
          <Pagination
            currentPage={filters.page}
            total={total}
            pageSize={filters.pageSize}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  )
}
