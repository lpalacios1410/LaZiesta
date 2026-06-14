import type { Request, Response } from 'express'
import { store } from '../data/store.js'

export function getCategories(_req: Request, res: Response) {
  res.json(store.getCategories())
}

export function getCollections(_req: Request, res: Response) {
  res.json(store.getCollections())
}
