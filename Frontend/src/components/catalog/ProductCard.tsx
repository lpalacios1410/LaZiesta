import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Product } from '../../types'
import { formatPrice } from '../../utils/formatters'
import { Badge } from '../ui/Badge'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0]
  const availableSizes = product.sizes.filter(s => s.stock > 0).map(s => s.size)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/producto/${product.slug}`} className="group block">
        <div className="relative rounded-xl overflow-hidden bg-bg border border-border mb-3">
          <div className="aspect-[3/4] overflow-hidden">
            {primaryImage ? (
              <img
                src={primaryImage.url}
                alt={primaryImage.alt || product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-text-light text-sm">
                Sin imagen
              </div>
            )}
          </div>

          <div className="absolute top-2 left-2 flex gap-1.5">
            {product.isNew && <Badge variant="new">Nuevo</Badge>}
            {product.isBestSeller && <Badge variant="default">Más vendido</Badge>}
            {product.status === 'agotado' && <Badge variant="danger">Agotado</Badge>}
          </div>

          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs font-medium">Ver detalle</span>
          </div>
        </div>

        <div className="space-y-1">
          {product.comparePrice ? (
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-bold text-primary">{formatPrice(product.price)}</span>
              <span className="text-sm text-text-light line-through">{formatPrice(product.comparePrice)}</span>
            </div>
          ) : (
            <span className="font-heading text-lg font-bold text-primary">{formatPrice(product.price)}</span>
          )}
          <h3 className="text-sm font-medium text-primary truncate">{product.name}</h3>
          {availableSizes.length > 0 && (
            <div className="flex gap-1.5">
              {availableSizes.map(size => (
                <span key={size} className="text-[10px] font-medium text-text-light border border-border rounded px-1.5 py-0.5">
                  {size}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
