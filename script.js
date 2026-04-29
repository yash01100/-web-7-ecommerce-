// Product Data
const products = [
    { id: 1, name: "Shoes", price: 1000, desc: "Comfortable shoes" },
    { id: 2, name: "T-shirt", price: 500, desc: "Stylish t-shirt" },
    { id: 3, name: "Watch", price: 2000, desc: "Smart watch" }
];

let cart = [];

// Display Products
function displayProducts() {
    let html = "";
    products.forEach(p => {
        html += `
        <div class="card">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
        `;
    });
    document.getElementById("product-list").innerHTML = html;
}

// Add to Cart
function addToCart(id) {
    let item = cart.find(c => c.id === id);
    if (item) {
        item.qty++;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }
    updateCart();
}

// Update Cart
function updateCart() {
    let html = "";
    let total = 0;

    cart.forEach(item => {
        let itemTotal = item.price * item.qty;
        total += itemTotal;

        html += `
        <div>
            ${item.name} - ₹${item.price} x ${item.qty}
            <button onclick="removeItem(${item.id})">Remove</button>
        </div>
        `;
    });

    document.getElementById("cart-items").innerHTML = html;
    document.getElementById("total").innerText = total;
}

// Remove Item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Checkout
function checkout() {
    let name = document.getElementById("name").value;

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    document.getElementById("message").innerText =
        "Order placed successfully! Thank you " + name;

    cart = [];
    updateCart();
}

// Initialize
displayProducts();