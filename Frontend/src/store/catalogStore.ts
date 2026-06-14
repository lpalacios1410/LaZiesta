import { create } from 'zustand'
import type { Product, FilterState } from '../types'
import { fetchProducts } from '../services/api'
import { DEFAULT_PRICE_RANGE } from '../utils/constants'

interface CatalogStore {
  products: Product[]
  total: number
  isLoading: boolean
  error: string | null
  filters: FilterState

  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  resetFilters: () => void
  setPage: (page: number) => void
  loadProducts: () => Promise<void>
}

const defaultFilters: FilterState = {
  status: 'todas',
  sizes: [],
  priceRange: DEFAULT_PRICE_RANGE,
  sortBy: 'reciente',
  categoryId: 'todas',
  searchQuery: '',
  page: 1,
  pageSize: 12,
}

export const useCatalogStore = create<CatalogStore>((set, get) => ({
  products: [],
  total: 0,
  isLoading: false,
  error: null,
  filters: { ...defaultFilters },

  setFilter: (key, value) => {
    const filters = { ...get().filters, [key]: value, page: 1 }
    set({ filters })
    get().loadProducts()
  },

  resetFilters: () => {
    set({ filters: { ...defaultFilters } })
    get().loadProducts()
  },

  setPage: (page: number) => {
    const filters = { ...get().filters, page }
    set({ filters })
    get().loadProducts()
  },

  loadProducts: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetchProducts(get().filters)
      set({ products: response.data, total: response.total, isLoading: false })
    } catch (err) {
      set({ error: 'Error al cargar productos. Intenta de nuevo.', isLoading: false })
    }
  },
}))
