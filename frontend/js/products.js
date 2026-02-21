async function loadProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    const data = await response.json();
    const products = JSON.parse(data.body);

    const container = document.getElementById("product-list");
    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image_url}" alt="${product.product_name}">
                <h3>${product.product_name}</h3>
                <p class="price">₹ ${product.price}</p>
                <p>${product.description}</p>
                <button onclick="placeOrder('${product.product_id}', ${product.price})">Buy Now</button>
            </div>
        `;
    });
}

async function addProduct() {
    const product = {
        product_name: document.getElementById("product_name").value,
        category: document.getElementById("category").value,
        price: parseInt(document.getElementById("price").value),
        description: document.getElementById("description").value,
        image_url: document.getElementById("image_url").value,
        stock: parseInt(document.getElementById("stock").value)
    };

    await fetch(`${API_BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    });

    alert("Product Added Successfully");
}

window.onload = loadProducts;