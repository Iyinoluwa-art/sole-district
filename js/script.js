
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
// 2. CART STORAGE
// ==========================================

let cart = [];

// ==========================================
// 3. FORMAT NAIRA PRICES
// ==========================================

function formatPrice(price) {
    return "₦" + price.toLocaleString("en-NG");
}

// ==========================================
// 4. DISPLAY PRODUCTS
// ==========================================

const productGrid = document.getElementById("product-grid");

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
// 5. SEARCH AND FILTER
// ==========================================

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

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
// 7. ADD PRODUCTS TO CART
// ==========================================

const cartCount = document.getElementById("cart-count");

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

    updateCartCount();

    button.textContent = "Added!";
    setTimeout(() => {
        button.textContent = "Add to Cart";
    }, 1000);
});

// ==========================================
// 8. UPDATE CART COUNT
// ==========================================

function updateCartCount() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;
}

// ==========================================
// 9. CART BUTTON
// ==========================================

document.getElementById("cart-button").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    const cartDetails = cart.map(item =>
        `${item.name} | Size ${item.size} | Quantity: ${item.quantity}`
    ).join("\n");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "YOUR SOLE DISTRICT CART\n\n" +
        cartDetails +
        "\n\nTotal: " + formatPrice(total)
    );
});

// ==========================================
// 10. WHATSAPP ENQUIRY
// ==========================================

// Replace this demo number with a public business
// WhatsApp number in international format.
// Do not include the + sign or spaces.

const businessWhatsAppNumber = "2348000000000";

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
// 11. MOBILE NAVIGATION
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
