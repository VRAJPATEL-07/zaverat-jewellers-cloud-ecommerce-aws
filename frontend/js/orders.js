async function placeOrder(product_id, price) {

    const order = {
        product_id: product_id,
        quantity: 1,
        total_price: price
    };

    await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
    });

    alert("Order Placed Successfully");
}