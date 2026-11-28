
// Products data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 999,
        image: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1499,
        image: "⌚"
    },
    {
        id: 3,
        name: "Sneakers",
        price: 1999,
        image: "👟"
    },
    {
        id: 4,
        name: "Backpack",
        price: 799,
        image: "🎒"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 499,
        image: "🕶️"
    },
    {
        id: 6,
        name: "Camera",
        price: 2999,
        image: "📷"
    }
];

const productList = document.getElementById("productList");

function displayProducts() {
    products.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <h2>${product.image}</h2>
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(productCard);
    });
}

displayProducts();

// Empty cart
let cart = [];

// Add product to cart
function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    // Clear old cart display
    cartItems.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(function(item) {

        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        const cartRow = document.createElement("div");

        cartRow.innerHTML = `
            <p>
                ${item.name} -
                ₹${item.price} × ${item.quantity}
                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </p>
        `;

        cartItems.appendChild(cartRow);
    });

    // Update count and total
    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice;
}

function removeFromCart(productId) {

    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (item) {
        item.quantity--;

        if (item.quantity === 0) {
            cart = cart.filter(function(product) {
                return product.id !== productId;
            });
        }
    }

    updateCart();
}

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const orderSummary = document.getElementById("orderSummary");
const closeModal = document.getElementById("closeModal");

// Checkout button
checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    orderSummary.innerHTML = "";

    let finalTotal = 0;

    cart.forEach(function(item) {

        let itemTotal = item.price * item.quantity;
        finalTotal += itemTotal;

        orderSummary.innerHTML += `
            <p>
                ${item.name} × ${item.quantity}
                = ₹${itemTotal}
            </p>
        `;
    });

    orderSummary.innerHTML += `
        <h3>Final Total: ₹${finalTotal}</h3>
        <p>Thank you for shopping with us!</p>
    `;

    checkoutModal.style.display = "flex";
});

// Close modal
closeModal.addEventListener("click", function() {
    checkoutModal.style.display = "none";
});
