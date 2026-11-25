import express from 'express'

import { apiRouter } from './routes/products.js'

const PORT = 8000

const app = express()

app.use(express.json())

app.use(express.static('public'))

app.use('/api/products', apiRouter)

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})
