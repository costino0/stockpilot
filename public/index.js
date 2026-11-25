const productsContainer = document.querySelector('#products-container')

fetch('/api/products')
    .then(res => {
        if (!res.ok) {
            throw new Error('Failed to fetch products')
        }
        return res.json()
    })
    .then(data => {
        if (data.length === 0) {
            productsContainer.innerHTML = 'No products to display'
        } else {
            productsContainer.innerHTML = data.map(product => {
                return `
                    <h2>${product.name}</h2>
                    <h3>${product.category}</h3>
                    <h2>$${product.price}</h2>
                    <p>Stock: ${product.stock}</p>
                `
            }).join('')
        }
    })
    .catch(err => {
        console.error('Failed to fetch products', err.message)
        productsContainer.innerHTML = 'Failed to load products'
    })
