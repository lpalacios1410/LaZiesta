import { useEffect } from 'react'
import { useCatalogStore } from '../store/catalogStore'

export function useProducts() {
  const store = useCatalogStore()

  useEffect(() => {
    store.loadProducts()
  }, [])

  return store
}
