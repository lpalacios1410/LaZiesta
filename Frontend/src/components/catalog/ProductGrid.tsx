import { AnimatePresence } from 'framer-motion'
import type { Product } from '../../types'
import { ProductCard } from './ProductCard'
import { ProductCardSkeleton } from '../ui/Skeleton'
import { EmptyState } from '../ui/EmptyState'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  error: string | null
  total: number
  onResetFilters: () => void
}

export function ProductGrid({ products, isLoading, error, total, onResetFilters }: ProductGridProps) {
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h3 className="font-heading text-xl text-primary mb-2">Algo salió mal</h3>
        <p className="text-text-light text-sm mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 border border-accent text-primary rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors cursor-pointer"
        >
          Reintentar
        </button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return <EmptyState onAction={onResetFilters} />
  }

  return (
    <AnimatePresence mode="wait">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {total > 0 && (
        <p className="text-sm text-text-light text-center mt-6">
          Mostrando <span className="font-semibold text-primary">{products.length}</span> de{' '}
          <span className="font-semibold text-primary">{total}</span> productos
        </p>
      )}
    </AnimatePresence>
  )
}
