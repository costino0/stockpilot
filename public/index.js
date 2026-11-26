const productsContainer = document.querySelector('#products-container')

const addProductBtn = document.querySelector('#add-product-btn')

const addProductForm = document.querySelector('#add-product-form')
const nameInput = document.querySelector('#name')
const categoryInput = document.querySelector('#category')
const priceInput = document.querySelector('#price')
const stockInput = document.querySelector('#stock')

const submitProductBtn = document.querySelector('#submit-product-btn')

const errorMessage = document.querySelector('#error-message-form')
const deleteError = document.querySelector('#delete-error')

async function renderProducts() {
    try {
        const res = await fetch('/api/products')

        if (!res.ok) {
            throw new Error('Failed to fetch products')
        }

        const products = await res.json()

        productsContainer.replaceChildren()

        if (products.length === 0) {
            productsContainer.textContent = 'No products to display'
            return
        }

        for (const product of products) {
            const productCard = document.createElement('article')

            const name = document.createElement('h2')
            name.textContent = product.name

            const category = document.createElement('h3')
            category.textContent = product.category

            const price = document.createElement('h2')
            price.textContent = `$${product.price}`

            const stock = document.createElement('p')
            stock.textContent = `Stock: ${product.stock}`

            const delBtn = document.createElement('button')
            delBtn.textContent = 'Delete product'
            delBtn.dataset.id = product.id

            delBtn.addEventListener('click', () => {
                deleteProduct(product.id)
            })

            productCard.append(name, category, price, stock, delBtn)

            productsContainer.appendChild(productCard)
        }

    } catch (err) {
        console.error('Failed to fetch products:', err.message)
        productsContainer.textContent = 'Failed to load products'
    }
}

addProductBtn.addEventListener('click', () => {
    addProductForm.hidden = false
})

addProductForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    await createProduct()
})

async function createProduct() {
    errorMessage.textContent = ''

    const name = nameInput.value
    const category = categoryInput.value
    const price = Number(priceInput.value)
    const stock = Number(stockInput.value)

    if (typeof name !== 'string' || !name.trim()) {
        errorMessage.textContent = 'Invalid product name'
        return
    }

    if (typeof category !== 'string' || !category.trim()) {
        errorMessage.textContent = 'Invalid product category'
        return
    }

    if (!Number.isFinite(price) || price <= 0) {
        errorMessage.textContent = 'Invalid product price'
        return
    }

    if (!Number.isInteger(stock) || stock < 0) {
        errorMessage.textContent = 'Invalid product stock'
        return
    }

    await fetch('/api/products', {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            name,
            category,
            price,
            stock
        })
    })
    .then(async (res) => {
        if (!res.ok) {
            errorMessage.textContent = 'Error adding the product'
            return
        } else {
            addProductForm.reset()
            await renderProducts()
        }
    })
    .catch(err => {
        console.error('Failed to add product', err.message)
        errorMessage.textContent = 'Failed to add product'
    })
}

async function deleteProduct(id) {
    try {
        deleteError.textContent = ''

        const res = await fetch(`/api/products/${id}`, {
            method: 'DELETE'
        })

        if (!res.ok) {
            throw new Error('Failed to delete product')
        }

        await renderProducts()
    } catch(err) {
        console.error('Failed to fetch products: ', err.message)
        deleteError.textContent = 'Failed to fetch products'
    }
}

renderProducts()
