import express from 'express'

import { getProducts } from '../controllers/productControllers.js'
import { createProduct } from '../controllers/productControllers.js'

export const apiRouter = express.Router()

apiRouter.get('/', getProducts)
apiRouter.post('/', createProduct)