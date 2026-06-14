import { Router } from 'express'
import { getProducts, getProductBySlug } from '../controllers/products.js'
import { getCategories, getCollections } from '../controllers/categories.js'

const router = Router()

router.get('/products', getProducts)
router.get('/products/:slug', getProductBySlug)
router.get('/categories', getCategories)
router.get('/collections', getCollections)

export default router
