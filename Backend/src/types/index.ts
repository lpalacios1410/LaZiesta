export type ProductStatus = 'disponible' | 'agotado'
export type Size = 'XS' | 'S' | 'M' | 'L'
export type SortOption = 'reciente' | 'coleccion' | 'popular' | 'precio-asc' | 'precio-desc'

export interface ProductImage {
  id: string
  url: string
  alt: string
  isPrimary: boolean
}

export interface ProductSize {
  size: Size
  stock: number
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  status: ProductStatus
  images: ProductImage[]
  sizes: ProductSize[]
  categoryId: string
  collectionId?: string
  tags: string[]
  isNew: boolean
  isBestSeller: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
}

export interface Collection {
  id: string
  name: string
  slug: string
  description?: string
  imageUrl?: string
}

export interface ProductsQueryParams {
  status?: ProductStatus | 'todas'
  sizes?: Size[]
  priceMin?: number
  priceMax?: number
  sortBy?: SortOption
  categoryId?: string
  search?: string
  page?: number
  pageSize?: number
}

export interface ProductsResponse {
  data: Product[]
  total: number
  page: number
  pageSize: number
}
