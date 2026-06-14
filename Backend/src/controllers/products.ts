import type { Request, Response } from 'express'
import { store } from '../data/store.js'
import type { ProductsQueryParams, Size } from '../types'

function parseIntParam(val: unknown, fallback: number): number {
  const n = Number(val)
  return Number.isFinite(n) ? n : fallback
}

export function getProducts(req: Request, res: Response) {
  const params: ProductsQueryParams = {
    status: (req.query.status as ProductsQueryParams['status']) || undefined,
    sizes: req.query.sizes
      ? String(req.query.sizes).split(',').filter(Boolean) as Size[]
      : undefined,
    priceMin: req.query.priceMin ? parseIntParam(req.query.priceMin, 0) : undefined,
    priceMax: req.query.priceMax ? parseIntParam(req.query.priceMax, 200) : undefined,
    sortBy: (req.query.sortBy as ProductsQueryParams['sortBy']) || undefined,
    categoryId: req.query.categoryId as string || undefined,
    search: req.query.search as string || undefined,
    page: req.query.page ? parseIntParam(req.query.page, 1) : 1,
    pageSize: req.query.pageSize ? parseIntParam(req.query.pageSize, 12) : 12,
  }

  const result = store.getProducts(params)
  res.json(result)
}

export function getProductBySlug(req: Request, res: Response) {
  const slug = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug
  const product = store.getProductBySlug(slug)
  if (!product) {
    res.status(404).json({ error: 'Producto no encontrado' })
    return
  }
  res.json(product)
}

export function getCategories(_req: Request, res: Response) {
  res.json(store.getCategories())
}

export function getCollections(_req: Request, res: Response) {
  res.json(store.getCollections())
}
