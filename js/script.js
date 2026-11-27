
// ==========================================
// 1. PRODUCT CATALOGUE
// ==========================================

const products = [
    {
        id: 1,
        name: "Urban Flex",
        category: "Sneakers",
        price: 45000,
        sizes: ["39", "40", "41", "42", "43"],
        colour: "Black",
        emoji: "👟"
    },
    {
        id: 2,
        name: "Street Motion",
        category: "Sneakers",
        price: 52000,
        sizes: ["38", "39", "40", "41", "42"],
        colour: "White",
        emoji: "👟"
    },
    {
        id: 3,
        name: "Executive Classic",
        category: "Formal Shoes",
        price: 68000,
        sizes: ["40", "41", "42", "43", "44"],
        colour: "Brown",
        emoji: "👞"
    },
    {
        id: 4,
        name: "Oxford Prime",
        category: "Formal Shoes",
        price: 75000,
        sizes: ["40", "41", "42", "43", "44"],
        colour: "Black",
        emoji: "👞"
    },
    {
        id: 5,
        name: "Elegance Heel",
        category: "Heels",
        price: 38000,
        sizes: ["36", "37", "38", "39", "40"],
        colour: "Black",
        emoji: "👠"
    },
    {
        id: 6,
        name: "Velvet Grace",
        category: "Heels",
        price: 42000,
        sizes: ["36", "37", "38", "39", "40"],
        colour: "Purple",
        emoji: "👠"
    },
    {
        id: 7,
        name: "Everyday Muse",
        category: "Flats",
        price: 25000,
        sizes: ["36", "37", "38", "39", "40"],
        colour: "Nude",
        emoji: "🥿"
    },
    {
        id: 8,
        name: "Soft Step",
        category: "Flats",
        price: 28000,
        sizes: ["36", "37", "38", "39", "40"],
        colour: "Black",
        emoji: "🥿"
    },
    {
        id: 9,
        name: "Active Rush",
        category: "Sports Shoes",
        price: 55000,
        sizes: ["39", "40", "41", "42", "43"],
        colour: "Blue",
        emoji: "👟"
    },
    {
        id: 10,
        name: "Velocity Pro",
        category: "Sports Shoes",
        price: 62000,
        sizes: ["39", "40", "41", "42", "43"],
        colour: "Black",
        emoji: "👟"
    },
    {
        id: 11,
        name: "Summer Ease",
        category: "Sandals & Slippers",
        price: 18000,
        sizes: ["36", "37", "38", "39", "40"],
        colour: "Brown",
        emoji: "🩴"
    },
    {
        id: 12,
        name: "Cloud Walk",
        category: "Sandals & Slippers",
        price: 15000,
        sizes: ["37", "38", "39", "40", "41"],
        colour: "White",
        emoji: "🩴"
    }
];

// ==========================================
// 2. CART AND ELEMENT REFERENCES
// ==========================================

let cart = [];

const productGrid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");

const cartButton = document.getElementById("cart-button");
const cartSection = document.getElementById("cart-section");
const closeCartButton = document.getElementById("close-cart");

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-button");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

// ==========================================
// 3. PRICE FORMATTING
// ==========================================

function formatPrice(price) {
    return "₦" + price.toLocaleString("en-NG");
}

// ==========================================
// 4. DISPLAY PRODUCTS
// ==========================================

function displayProducts(items) {
    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML = `
            <p class="empty-message">
                No products found. Try another search.
            </p>
        `;
        return;
    }

    items.forEach(product => {
        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">
                ${product.emoji}
            </div>

            <div class="product-details">
                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <p class="product-category">
                    Colour: ${product.colour}
                </p>

                <label for="size-${product.id}">
                    Select Size
                </label>

                <select id="size-${product.id}">
                    ${product.sizes.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}
                </select>

                <button
                    class="add-cart-button"
                    data-product-id="${product.id}"
                >
                    Add to Cart
                </button>
            </div>
        `;

        productGrid.appendChild(productCard);
    });
}

displayProducts(products);

// ==========================================
// 5. SEARCH AND CATEGORY FILTER
// ==========================================

function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.colour.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

// ==========================================
// 6. CATEGORY CARD FILTERING
// ==========================================

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        categoryFilter.value = card.dataset.category;
        filterProducts();
    });
});

// ==========================================
// 7. CART OPENING AND CLOSING
// ==========================================

function openCart() {
    cartSection.classList.add("active");
    cartSection.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeCartButton.focus();
}

function closeCart() {
    cartSection.classList.remove("active");
    cartSection.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    cartButton.focus();
}

cartButton.addEventListener("click", openCart);

closeCartButton.addEventListener("click", closeCart);

// Close when the dark background is clicked
cartSection.addEventListener("click", event => {
    if (event.target === cartSection) {
        closeCart();
    }
});

// Close with Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape" &&
        cartSection.classList.contains("active")) {
        closeCart();
    }
});

// ==========================================
// 8. ADD PRODUCTS TO CART
// ==========================================

productGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-cart-button");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    const product = products.find(item => item.id === productId);

    const sizeSelect = document.getElementById(`size-${productId}`);

    const selectedSize = sizeSelect.value;

    const existingItem = cart.find(item =>
        item.id === productId && item.size === selectedSize
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            size: selectedSize,
            quantity: 1
        });
    }

    updateCart();

    button.textContent = "Added!";

    setTimeout(() => {
        button.textContent = "Add to Cart";
    }, 1000);
});

// ==========================================
// 9. UPDATE CART DISPLAY
// ==========================================

function updateCart() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cartTotal.textContent = formatPrice(subtotal);

    checkoutButton.disabled = cart.length === 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-message">
                Your cart is currently empty.
            </p>
        `;

        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <div class="cart-item-image">
                ${item.emoji}
            </div>

            <div class="cart-item-details">
                <h3>${item.name}</h3>

                <p>Size: ${item.size}</p>
                <p>Colour: ${item.colour}</p>

                <div class="cart-item-actions">

                    <button
                        class="quantity-button"
                        data-action="decrease"
                        data-id="${item.id}"
                        data-size="${item.size}"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span class="quantity-number">
                        ${item.quantity}
                    </span>

                    <button
                        class="quantity-button"
                        data-action="increase"
                        data-id="${item.id}"
                        data-size="${item.size}"
                        aria-label="Increase quantity"
                    >+</button>

                    <button
                        class="remove-item"
                        data-action="remove"
                        data-id="${item.id}"
                        data-size="${item.size}"
                    >
                        Remove
                    </button>

                </div>
            </div>

            <div class="cart-item-price">
                ${formatPrice(item.price * item.quantity)}
            </div>

        </div>
    `).join("");
}

// ==========================================
// 10. QUANTITY AND REMOVE CONTROLS
// ==========================================

cartItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const productId = Number(button.dataset.id);
    const size = button.dataset.size;

    const itemIndex = cart.findIndex(item =>
        item.id === productId && item.size === size
    );

    if (itemIndex === -1) return;

    if (action === "increase") {
        cart[itemIndex].quantity++;
    }

    if (action === "decrease") {
        cart[itemIndex].quantity--;

        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }

    if (action === "remove") {
        cart.splice(itemIndex, 1);
    }

    updateCart();
});

// ==========================================
// 11. WHATSAPP CHECKOUT
// ==========================================

// Replace with a public business WhatsApp number.
// Use international format without + or spaces.
// This is a demonstration placeholder.

const businessWhatsAppNumber = "2348000000000";

checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) return;

    const orderDetails = cart.map(item => {
        return (
            `${item.name}\n` +
            `Size: ${item.size}\n` +
            `Colour: ${item.colour}\n` +
            `Quantity: ${item.quantity}\n` +
            `Price: ${formatPrice(item.price * item.quantity)}`
        );
    }).join("\n\n");

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const message =
        `Hello Sole District!\n\n` +
        `I would like to enquire about the following order:\n\n` +
        `${orderDetails}\n\n` +
        `Subtotal: ${formatPrice(subtotal)}\n\n` +
        `Please confirm availability. Thank you!`;

    const whatsappURL =
        `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// ==========================================
// 12. GENERAL WHATSAPP ENQUIRY
// ==========================================

const whatsappLink = document.getElementById("whatsapp-link");

whatsappLink.addEventListener("click", event => {
    event.preventDefault();

    const message =
        "Hello Sole District! I would like to make an enquiry about your footwear collection.";

    const whatsappURL =
        `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// ==========================================
// 13. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// ==========================================
// 14. INITIAL CART DISPLAY
// ==========================================

updateCart();
