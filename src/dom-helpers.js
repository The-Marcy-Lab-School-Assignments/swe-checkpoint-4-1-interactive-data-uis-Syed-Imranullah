export const renderProducts = (products) => {
    const productList = document.getElementById('products-list')
    const productCount = document.getElementById('product-count')

    productList.innerHTML = ''

    productCount.textContent = products.length

    products.forEach((product) => {
        const li = document.createElement('li')

        li.dataset.productId = product.id

        const img = document.createElement('img')
        img.src = product.thumbnail
        img.alt = product.title

        const h3 = document.createElement('h3')
        h3.textContent = product.title

        const p = document.createElement('p')
        p.textContent = product.price

        li.appendChild(img)
        li.appendChild(h3)
        li.appendChild(p)
        
        productList.appendChild(li)
    })


};


export const renderProductDetails = (product) => {
    const productDetail = document.getElementById('product-details')
    const productTitle = document.getElementById('product-title')
    const productThumbnail = document.getElementById('product-thumbnail')
    const productPrice = document.getElementById('product-price')
    const productDescription = document.getElementById('product-description')
    const productRating = document.getElementById('product-rating')
    


    productDetail.classList.remove('hidden')

    productTitle.textContent = product.title
    productThumbnail.src = product.thumbnail
    productThumbnail.alt = product.title
    productPrice.textContent = product.price
    productDescription.textContent = product.description
    productRating.textContent = product.rating

};

