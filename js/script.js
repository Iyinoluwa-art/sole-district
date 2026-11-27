
// =========================================
// 1. PRODUCT CATALOGUE
// =========================================

const products = [
    {
        id: 1,
        name: "Urban Flex",
        category: "Sneakers",
        price: 45000,
        colour: "Black",
        sizes: [39, 40, 41, 42, 43],
        image: "assets/images/products/urban-flex.jpg"
    },
    {
        id: 2,
        name: "Street Motion",
        category: "Sneakers",
        price: 52000,
        colour: "White",
        sizes: [38, 39, 40, 41, 42],
        image: "assets/images/products/street-motion.jpg"
    },
    {
        id: 3,
        name: "Executive Classic",
        category: "Formal Shoes",
        price: 68000,
        colour: "Brown",
        sizes: [40, 41, 42, 43, 44],
        image: "assets/images/products/executive-classic.jpg"
    },
    {
        id: 4,
        name: "Oxford Prime",
        category: "Formal Shoes",
        price: 75000,
        colour: "Black",
        sizes: [40, 41, 42, 43, 44],
        image: "assets/images/products/oxford-prime.jpg"
    },
    {
        id: 5,
        name: "Elegance Heel",
        category: "Heels",
        price: 38000,
        colour: "Black",
        sizes: [36, 37, 38, 39, 40],
        image: "assets/images/products/elegance-heel.jpg"
    },
    {
        id: 6,
        name: "Velvet Grace",
        category: "Heels",
        price: 42000,
        colour: "Purple",
        sizes: [36, 37, 38, 39, 40],
        image: "assets/images/products/velvet-grace.jpg"
    },
    {
        id: 7,
        name: "Everyday Muse",
        category: "Flats",
        price: 25000,
        colour: "Nude",
        sizes: [36, 37, 38, 39, 40],
        image: "assets/images/products/everyday-muse.jpg"
    },
    {
        id: 8,
        name: "Soft Step",
        category: "Flats",
        price: 28000,
        colour: "Black",
        sizes: [36, 37, 38, 39, 40],
        image: "assets/images/products/soft-step.jpg"
    },
    {
        id: 9,
        name: "Active Rush",
        category: "Sports Shoes",
        price: 55000,
        colour: "Blue",
        sizes: [39, 40, 41, 42, 43],
        image: "assets/images/products/active-rush.jpg"
    },
    {
        id: 10,
        name: "Velocity Pro",
        category: "Sports Shoes",
        price: 62000,
        colour: "Black",
        sizes: [39, 40, 41, 42, 43],
        image: "assets/images/products/velocity-pro.jpg"
    },
    {
        id: 11,
        name: "Summer Ease",
        category: "Sandals & Slippers",
        price: 18000,
        colour: "Brown",
        sizes: [36, 37, 38, 39, 40],
        image: "assets/images/products/summer-ease.jpg"
    },
    {
        id: 12,
        name: "Cloud Walk",
        category: "Sandals & Slippers",
        price: 15000,
        colour: "White",
        sizes: [37, 38, 39, 40, 41],
        image: "assets/images/products/cloud-walk.jpg"
    }
];


// =========================================
// 2. ELEMENT REFERENCES
// =========================================

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

const cartButton = document.getElementById("cart-button");
const cartSection = document.getElementById("cart-section");
const closeCartButton = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");

const whatsappLink = document.getElementById("whatsapp-link");


// =========================================
// 3. CART AND WHATSAPP SETTINGS
// =========================================

// Replace this demo number only with a public
// business WhatsApp number before publishing.

const businessWhatsAppNumber = "2348000000000";

let cart = [];


// =========================================
// 4. PRICE FORMATTING
// =========================================

function formatPrice(price) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(price);
}


// =========================================
// 5. DISPLAY PRODUCTS
// =========================================

function displayProducts(productList) {
    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (productList.length === 0) {
        productGrid.innerHTML = `
            <p class="no-products">
                No products found. Try another search.
            </p>
        `;
        return;
    }

    productList.forEach(product => {
        const productCard = document.createElement("article");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name} footwear"
                    loading="lazy"
                >
            </div>

            <div class="product-info">
                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <p class="product-colour">
                    Colour: ${product.colour}
                </p>

                <label for="size-${product.id}">
                    Select Size
                </label>

                <select
                    id="size-${product.id}"
                    class="size-select"
                >
                    ${product.sizes.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}
                </select>

                <button
                    class="add-to-cart"
                    data-id="${product.id}"
                >
                    Add to Cart
                </button>
            </div>
        `;

        productGrid.appendChild(productCard);
    });
}


// =========================================
// 6. SEARCH AND CATEGORY FILTER
// =========================================

function filterProducts() {
    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.colour.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}


// =========================================
// 7. CATEGORY CARD FILTERING
// =========================================

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        const category = card.dataset.category;

        categoryFilter.value = category;
        filterProducts();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// =========================================
// 8. ADD PRODUCTS TO CART
// =========================================

if (productGrid) {
    productGrid.addEventListener("click", event => {
        const button = event.target.closest(".add-to-cart");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const product = products.find(
            item => item.id === productId
        );

        const sizeSelect = document.getElementById(
            `size-${productId}`
        );

        const selectedSize = Number(sizeSelect.value);

        const existingItem = cart.find(item =>
            item.id === productId &&
            item.size === selectedSize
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
        }, 900);
    });
}


// =========================================
// 9. OPEN AND CLOSE CART
// =========================================

function openCart() {
    if (!cartSection) return;

    cartSection.classList.add("active");
    cartSection.setAttribute("aria-hidden", "false");
    document.body.classList.add("cart-open");

    if (closeCartButton) {
        closeCartButton.focus();
    }
}

function closeCart() {
    if (!cartSection) return;

    cartSection.classList.remove("active");
    cartSection.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cart-open");
}

if (cartButton) {
    cartButton.addEventListener("click", openCart);
}

if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
}

if (cartSection) {
    cartSection.addEventListener("click", event => {
        if (event.target === cartSection) {
            closeCart();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
    }
});


// =========================================
// 10. UPDATE CART
// =========================================

function updateCart() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is currently empty.
            </p>
        `;
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                class="cart-item-image"
            >

            <div class="cart-item-details">
                <h4>${item.name}</h4>

                <p>Size: ${item.size}</p>

                <p class="cart-item-price">
                    ${formatPrice(item.price)}
                </p>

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
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    if (cartTotal) {
        cartTotal.textContent = formatPrice(totalPrice);
    }

    if (checkoutButton) {
        checkoutButton.disabled = cart.length === 0;
    }
}


// =========================================
// 11. CART QUANTITY AND REMOVE ACTIONS
// =========================================

if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", event => {
        const button = event.target.closest("button");

        if (!button) return;

        const action = button.dataset.action;
        const productId = Number(button.dataset.id);
        const size = Number(button.dataset.size);

        const item = cart.find(product =>
            product.id === productId &&
            product.size === size
        );

        if (!item) return;

        if (action === "increase") {
            item.quantity++;
        }

        if (action === "decrease") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(product =>
                    !(product.id === productId &&
                    product.size === size)
                );
            }
        }

        if (action === "remove") {
            cart = cart.filter(product =>
                !(product.id === productId &&
                product.size === size)
            );
        }

        updateCart();
    });
}


// =========================================
// 12. WHATSAPP CHECKOUT
// =========================================

function checkoutOnWhatsApp() {
    if (cart.length === 0) return;

    const orderLines = cart.map(item => {
        return `${item.name} | Size: ${item.size} | Quantity: ${item.quantity} | ${formatPrice(item.price * item.quantity)}`;
    });

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const message = `
Hello Sole District!

I would like to enquire about the following items:

${orderLines.join("\n")}

Total: ${formatPrice(totalPrice)}

Please confirm availability and delivery details.
    `;

    const whatsappURL =
        `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

if (checkoutButton) {
    checkoutButton.addEventListener(
        "click",
        checkoutOnWhatsApp
    );
}


// =========================================
// 13. GENERAL WHATSAPP ENQUIRY
// =========================================

if (whatsappLink) {
    whatsappLink.href =
        `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(
            "Hello Sole District! I would like to make an enquiry."
        )}`;

    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
}


// =========================================
// 14. MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// =========================================
// 15. INITIALISE WEBSITE
// =========================================

displayProducts(products);
updateCart();
