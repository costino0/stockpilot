import { getDBConnection } from "./db.js"

const db = await getDBConnection()

const products = [
    {
        name: 'Wireless Mouse',
        category: 'Electronics',
        price: 29.99,
        stock: 15
    },
    {
        name: 'Mechanical Keyboard',
        category: 'Electronics',
        price: 89.99,
        stock: 8
    },
    {
        name: 'USB-C Cable',
        category: 'Accessories',
        price: 19.99,
        stock: 40
    },
    {
        name: 'Laptop Stand',
        category: 'Accessories',
        price: 34.99,
        stock: 12
    },
    {
        name: 'Desk Lamp',
        category: 'Office',
        price: 24.99,
        stock: 20
    }
]

try {
    const result = await db.get(`
            SELECT COUNT(*) AS total FROM products
        `)

    if (result.total === 0) {
        for (const product of products) {
            await db.run(`
                INSERT INTO products (name, category, price, stock)
                    VALUES (?, ?, ?, ?)
            `, [
                product.name,
                product.category,
                product.price,
                product.stock
            ])
        }

        console.log('Products table seeded successfully')
    } else {
        console.log('Database already contains products')
    }
} catch(err) {
    console.error(`Error inserting products: `, err.message)
} finally {
    await db.close()
}
