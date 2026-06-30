// This file contains the main JavaScript code for the products homepage.
// It handles interactivity and dynamic content loading.

document.addEventListener('DOMContentLoaded', () => {
    const productListElement = document.getElementById('product-list');

    // Function to fetch products from an API or local data
    const fetchProducts = async () => {
        try {
            const response = await fetch('path/to/your/api/products'); // Update with your API endpoint
            const products = await response.json();
            renderProducts(products);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    // Function to render products on the page
    const renderProducts = (products) => {
        productListElement.innerHTML = ''; // Clear existing products
        products.forEach(product => {
            const productItem = document.createElement('div');
            productItem.className = 'product-item';
            productItem.innerHTML = `
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <span>$${product.price}</span>
            `;
            productListElement.appendChild(productItem);
        });
    };

    // Initial fetch of products
    fetchProducts();
});