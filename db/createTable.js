import { getDBConnection } from './db.js'

async function createTable() {
    const db = await getDBConnection()

    try {
        await db.exec(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price REAL NOT NULL CHECK(price > 0),
                stock INTEGER NOT NULL CHECK(stock >= 0)
            );
        `)

        console.log('Products table created successfully')
    } catch(err) {
        console.error('Database error: ', err.message)
    } finally {
        await db.close()
    }
}

createTable()