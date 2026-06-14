import type { SortOption, Size, ProductStatus } from '../types'

export const SIZES: Size[] = ['XS', 'S', 'M', 'L']

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'reciente', label: 'Más recientes' },
  { value: 'coleccion', label: 'Por colección' },
  { value: 'popular', label: 'Más vendidos' },
  { value: 'precio-asc', label: 'Precio: menor a mayor' },
  { value: 'precio-desc', label: 'Precio: mayor a menor' },
]

export const STATUS_OPTIONS: { value: ProductStatus | 'todas'; label: string }[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'disponible', label: 'Disponible' },
  { value: 'agotado', label: 'Agotado' },
]

export const DEFAULT_PRICE_RANGE: [number, number] = [0, 200]
