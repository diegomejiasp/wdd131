const products = [
    {
        id: "us-01",
        name: "Classic Linen Shirt",
        category: "men",
        price: 45.00,
        sizes: ["S", "M", "L", "XL"],
        image: "./images/men-shirt.jpg",
        alt: "Men's Classic Linen Shirt in beige tone"
    },
    {
        id: "us-02",
        name: "Slim Fit Dress Pants",
        category: "men",
        price: 62.00,
        sizes: ["30", "32", "34", "36"],
        image: "./images/men-pants.jpg",
        alt: "Men's tailored Slim Fit Dress Pants"
    },
    {
        id: "us-03",
        name: "Urban Cotton Overshirt",
        category: "men",
        price: 58.00,
        sizes: ["M", "L", "XL"],
        image: "./images/men-jacket.jpg",
        alt: "Men's Urban Cotton Overshirt in dark neutral"
    },
    {
        id: "us-04",
        name: "Tailored Sand Blazer",
        category: "women",
        price: 78.00,
        sizes: ["XS", "S", "M", "L"],
        image: "./images/women-blazer.jpg",
        alt: "Women's Tailored Sand Blazer"
    },
    {
        id: "us-05",
        name: "High-Waist Dress Pants",
        category: "women",
        price: 64.00,
        sizes: ["XS", "S", "M", "L"],
        image: "./images/women-pants.jpg",
        alt: "Women's High-Waist Dress Pants"
    },
    {
        id: "us-06",
        name: "Relaxed Cream Blouse",
        category: "women",
        price: 42.00,
        sizes: ["S", "M", "L"],
        image: "./images/women-blouse.jpg",
        alt: "Women's Relaxed Cream Blouse"
    }
];

function loadCart() {
    try {
        const stored = JSON.parse(localStorage.getItem("urbanStyleCart"));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

let activeCategory = "all";
let searchQuery = "";
let cart = loadCart();

function saveCart() {
    localStorage.setItem("urbanStyleCart", JSON.stringify(cart));
}

function showStatusMessage(message) {
    const statusBox = document.querySelector("#checkout-message");
    if (!statusBox) {
        return;
    }

    if (!message) {
        statusBox.textContent = "";
        statusBox.classList.add("hidden");
        return;
    }

    statusBox.classList.remove("hidden");
    statusBox.textContent = `${message}`;
}

function renderProducts() {
    const productGrid = document.querySelector("#product-grid");
    if (!productGrid) {
        return;
    }

    const filteredProducts = products.filter((product) => {
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `<p class="status-message">No clothing items match your filter. Try another category or search term.</p>`;
        return;
    }

    productGrid.innerHTML = filteredProducts.map((product) => `
        <article class="product-card">
            <div>
                <img src="${product.image}" alt="${product.alt}" width="300" height="210" loading="lazy">
                <h3>${product.name}</h3>
                <p class="product-meta">Category: ${product.category.toUpperCase()} | Sizes: ${product.sizes.join(", ")}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
            <button type="button" class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        </article>
    `).join("");

    const addButtons = document.querySelectorAll(".add-to-cart-btn");
    addButtons.forEach((button) => {
        button.addEventListener("click", () => {
            addToCart(button.dataset.id);
        });
    });
}

function addToCart(productId) {
    const selectedProduct = products.find((item) => item.id === productId);
    if (!selectedProduct) {
        return;
    }

    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    showStatusMessage(`Added "${selectedProduct.name}" to your cart.`);
}

function removeFromCart(productId) {
    const removedItem = cart.find((item) => item.id === productId);
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
    renderCart();

    if (removedItem) {
        showStatusMessage(`Removed "${removedItem.name}" from your cart.`);
    }
}

function renderCart() {
    const cartList = document.querySelector("#cart-items");
    const cartTotal = document.querySelector("#cart-total");
    const cartCount = document.querySelector("#cart-count");

    if (!cartList || !cartTotal || !cartCount) {
        return;
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = `${totalItems}`;

    if (cart.length === 0) {
        cartList.innerHTML = `<li class="cart-item">Your cart is currently empty.</li>`;
        cartTotal.textContent = `Total: $0.00`;
        return;
    }

    cartList.innerHTML = cart.map((item) => `
        <li class="cart-item">
            <span>${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}</span>
            <button type="button" class="remove-btn" data-id="${item.id}" aria-label="Remove ${item.name}">Remove</button>
        </li>
    `).join("");

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `Total: $${totalPrice.toFixed(2)}`;

    const removeButtons = document.querySelectorAll(".remove-btn");
    removeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            removeFromCart(button.dataset.id);
        });
    });
}

function handleCheckout() {
    if (cart.length === 0) {
        showStatusMessage(`Please add at least one item before completing checkout.`);
        return;
    }

    const orderTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    showStatusMessage(`Simulated checkout complete! Order summary total: $${orderTotal.toFixed(2)}.`);

    cart = [];
    saveCart();
    renderCart();
}

document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const searchInput = document.querySelector("#search-input");
    const checkoutBtn = document.querySelector("#checkout-btn");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
            activeCategory = btn.dataset.category;
            renderProducts();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (event) => {
            searchQuery = event.target.value;
            renderProducts();
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", handleCheckout);
    }

    renderProducts();
    renderCart();
});