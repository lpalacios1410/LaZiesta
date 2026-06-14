import ky from 'ky'
import type { Product, ProductsResponse, FilterState, Category, Collection } from '../types'

const api = ky.create({
  prefix: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 10000,
})

export async function fetchProducts(filters: FilterState): Promise<ProductsResponse> {
  const params = new URLSearchParams()

  if (filters.status !== 'todas') params.set('status', filters.status)
  if (filters.sizes.length > 0) params.set('sizes', filters.sizes.join(','))
  params.set('priceMin', String(filters.priceRange[0]))
  params.set('priceMax', String(filters.priceRange[1]))
  params.set('sortBy', filters.sortBy)
  if (filters.categoryId !== 'todas') params.set('categoryId', filters.categoryId)
  if (filters.searchQuery) params.set('search', filters.searchQuery)
  params.set('page', String(filters.page))
  params.set('pageSize', String(filters.pageSize))

  return api.get(`products?${params}`).json<ProductsResponse>()
}

export async function fetchProduct(slug: string): Promise<Product> {
  return api.get(`products/${slug}`).json<Product>()
}

export async function fetchCategories(): Promise<Category[]> {
  return api.get('categories').json<Category[]>()
}

export async function fetchCollections(): Promise<Collection[]> {
  return api.get('collections').json<Collection[]>()
}
