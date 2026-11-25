import { getDBConnection } from "../db/db.js"

export async function getProducts(req, res) {
    let db

    try {
        db = await getDBConnection()

        const products = await db.all(`
                SELECT * FROM products
            `)

        res.json(products)
    } catch(err) {
        console.error('Error retrieving products: ', err.message)
        res.status(500).json({
            error: 'Failed to fetch products'
        })
    } finally {
        if (db) await db.close()
    }
}

export async function createProduct(req, res) {
    let db

    try {
        
        if (typeof req.body !== 'object'
            || Array.isArray(req.body)
            || req.body === null
        ) {
            res.status(400).json({
                error: 'Bad request',
                message: 'Invalid product'
            })
            return
        }
        
        const { name, category, price, stock } = req.body
        
        if (typeof name !== 'string' || !name.trim()) {
            res.status(400).json({
                error: 'Bad request',
                message: 'Invalid product name'
            })
            return
        }
        
        if (typeof category !== 'string' || !category.trim()) {
            res.status(400).json({
                error: 'Bad request',
                message: 'Invalid product category'
            })
            return
        }
        
        if (!Number.isFinite(price) || price <= 0) {
            res.status(400).json({
                error: 'Bad request',
                message: 'Invalid product price'
            })
            return
        }
        
        if (!Number.isInteger(stock) || stock < 0) {
            res.status(400).json({
                error: 'Bad request',
                message: 'Invalid product stock'
            })
            return
        }

        db = await getDBConnection()
        
        const result = await db.run(`
            INSERT INTO products (name, category, price, stock)
                VALUES (?, ?, ?, ?)  
        `, [name.trim(), category.trim(), price, stock])

        const createdProduct = await db.get(`
            SELECT * FROM products
            WHERE id = ?
        `, [result.lastID])

        res.status(201).json(createdProduct)
    } catch(err) {
        console.error('Error creating the product: ', err.message)
        res.status(500).json({
            error: 'Failed to create product'
        })
    } finally {
        if (db) await db.close()
    }
}
