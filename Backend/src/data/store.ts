import type { Product, Category, Collection, ProductsQueryParams, ProductsResponse } from '../types'
import { products as seedProducts, categories as seedCategories, collections as seedCollections } from './seed'

class Store {
  products: Product[] = [...seedProducts]
  categories: Category[] = [...seedCategories]
  collections: Collection[] = [...seedCollections]

  getProducts(params: ProductsQueryParams): ProductsResponse {
    let filtered = [...this.products]

    if (params.status && params.status !== 'todas') {
      filtered = filtered.filter(p => p.status === params.status)
    }

    if (params.sizes && params.sizes.length > 0) {
      filtered = filtered.filter(p =>
        p.sizes.some(s => params.sizes!.includes(s.size) && s.stock > 0)
      )
    }

    if (params.priceMin !== undefined) {
      filtered = filtered.filter(p => p.price >= params.priceMin!)
    }

    if (params.priceMax !== undefined) {
      filtered = filtered.filter(p => p.price <= params.priceMax!)
    }

    if (params.categoryId) {
      filtered = filtered.filter(p => p.categoryId === params.categoryId)
    }

    if (params.search) {
      const q = params.search.toLowerCase()
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      )
    }

    const sortBy = params.sortBy || 'reciente'
    switch (sortBy) {
      case 'reciente':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'precio-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'precio-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
        break
      case 'coleccion':
        filtered.sort((a, b) => (a.collectionId || '').localeCompare(b.collectionId || ''))
        break
    }

    const total = filtered.length
    const page = params.page || 1
    const pageSize = params.pageSize || 12
    const start = (page - 1) * pageSize
    const data = filtered.slice(start, start + pageSize)

    return { data, total, page, pageSize }
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.products.find(p => p.slug === slug)
  }

  getCategories(): Category[] {
    return this.categories
  }

  getCollections(): Collection[] {
    return this.collections
  }
}

export const store = new Store()
