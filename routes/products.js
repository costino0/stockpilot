import express from 'express'

import { 
    getProducts, 
    createProduct, 
    deleteProduct 
} from '../controllers/productControllers.js'

export const apiRouter = express.Router()

apiRouter.get('/', getProducts)
apiRouter.post('/', createProduct)
apiRouter.delete('/:id', deleteProduct)