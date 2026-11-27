
/* =========================================
   SOLE DISTRICT
   COMPLETE SHOPPING FUNCTIONALITY
========================================= */


/* 1. CONFIGURATION */

const businessWhatsAppNumber = "2348000000000";

const STORAGE_KEY = "soleDistrictCart";

const currencyFormatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
});


/* 2. PRODUCT CATALOGUE */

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


/* 3. DOM ELEMENTS */

const productGrid = document.getElementById("product-grid");

const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");

const productResultCount = document.getElementById("product-result-count");

const cartButton = document.getElementById("cart-button");

const cartCount = document.getElementById("cart-count");

const cartSection = document.getElementById("cart-section");

const cartItemsContainer = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-button");

const closeCartButton = document.getElementById("close-cart");

const cartBackdrop = document.getElementById("cart-backdrop");

const continueShoppingButton = document.getElementById("continue-shopping");

const menuToggle = document.getElementById("menu-toggle");

const navbar = document.getElementById("navbar");

const whatsappLink = document.getElementById("whatsapp-link");


/* 4. SHOPPING CART DATA */

let cart = loadCart();


/* 5. HELPER FUNCTIONS */

function formatPrice(amount) {
    return currencyFormatter.format(amount);
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


function getProduct(productId) {
    return products.find(product => product.id === Number(productId));
}


function saveCart() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.warn("The cart could not be saved in this browser.", error);
    }
}


function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart.filter(item => {
            const product = getProduct(item.productId);

            return (
                product &&
                product.sizes.includes(Number(item.size)) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0 &&
                item.quantity <= 99
            );
        });

    } catch (error) {
        console.warn("Could not restore the saved cart.", error);
        return [];
    }
}


/* 6. DISPLAY PRODUCTS */

function displayProducts(productList = products) {

    if (!productGrid) {
        return;
    }

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                <h3>No products found.</h3>
                <p>Try another search term or category.</p>
            </div>
        `;

        productResultCount.textContent = "0 products found.";

        return;
    }

    productList.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        const sizeOptions = product.sizes.map(size => `
            <option value="${size}">${size}</option>
        `).join("");

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)} footwear"
                    loading="lazy"
                    width="400"
                    height="300"
                >

                <div class="image-fallback" hidden>
                    <span>👟</span>
                    <p>${escapeHTML(product.name)}</p>
                </div>
            </div>

            <div class="product-info">

                <p class="product-category">
                    ${escapeHTML(product.category)}
                </p>

                <h3>${escapeHTML(product.name)}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <p class="product-colour">
                    Colour: ${escapeHTML(product.colour)}
                </p>

                <label for="size-${product.id}">
                    Select size
                </label>

                <select
                    id="size-${product.id}"
                    class="size-select"
                    aria-label="Select size for ${escapeHTML(product.name)}"
                >
                    ${sizeOptions}
                </select>

                <button
                    class="add-to-cart"
                    type="button"
                    data-product-id="${product.id}"
                >
                    Add to Cart
                </button>

            </div>
        `;

        const image = card.querySelector("img");

        const fallback = card.querySelector(".image-fallback");

        image.addEventListener("error", () => {
            image.hidden = true;
            fallback.hidden = false;
        }, { once: true });

        productGrid.appendChild(card);

    });

    productResultCount.textContent =
        `${productList.length} product${productList.length === 1 ? "" : "s"} found.`;

}


/* 7. SEARCH AND FILTER */

function filterProducts() {

    const searchTerm = searchInput.value.trim().toLowerCase();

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


/* 8. CATEGORY CARD FILTERING */

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        categoryFilter.value = category;

        searchInput.value = "";

        filterProducts();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* 9. ADD PRODUCTS TO CART */

function addToCart(productId, size) {

    const product = getProduct(productId);

    if (!product || !product.sizes.includes(Number(size))) {
        return;
    }

    const existingItem = cart.find(item =>
        item.productId === product.id &&
        item.size === Number(size)
    );

    if (existingItem) {

        if (existingItem.quantity >= 99) {
            alert("The maximum quantity for this item is 99.");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            productId: product.id,
            size: Number(size),
            quantity: 1
        });

    }

    saveCart();

    updateCart();

}


/* 10. PRODUCT GRID EVENT LISTENER */

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-to-cart");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.productId);

    const productCard = button.closest(".product-card");

    const sizeSelect = productCard.querySelector(".size-select");

    addToCart(productId, Number(sizeSelect.value));

    const originalText = button.textContent;

    button.textContent = "Added ✓";

    setTimeout(() => {
        button.textContent = originalText;
    }, 1000);

});


/* 11. UPDATE CART DISPLAY */

function updateCart() {

    let total = 0;

    let totalQuantity = 0;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is currently empty.
            </p>
        `;

    } else {

        cart.forEach((item, index) => {

            const product = getProduct(item.productId);

            if (!product) {
                return;
            }

            const itemTotal = product.price * item.quantity;

            total += itemTotal;

            totalQuantity += item.quantity;

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    class="cart-item-image"
                >

                <div class="cart-item-details">

                    <h4>${escapeHTML(product.name)}</h4>

                    <p>
                        Size: ${item.size} |
                        ${escapeHTML(product.colour)}
                    </p>

                    <p class="cart-item-price">
                        ${formatPrice(itemTotal)}
                    </p>

                    <div class="cart-item-actions">

                        <button
                            type="button"
                            class="quantity-button"
                            data-action="decrease"
                            data-index="${index}"
                            aria-label="Decrease quantity of ${escapeHTML(product.name)}"
                        >
                            −
                        </button>

                        <span class="quantity-number">
                            ${item.quantity}
                        </span>

                        <button
                            type="button"
                            class="quantity-button"
                            data-action="increase"
                            data-index="${index}"
                            aria-label="Increase quantity of ${escapeHTML(product.name)}"
                        >
                            +
                        </button>

                        <button
                            type="button"
                            class="remove-item"
                            data-action="remove"
                            data-index="${index}"
                        >
                            Remove
                        </button>

                    </div>

                </div>
            `;

            const image = cartItem.querySelector("img");

            image.addEventListener("error", () => {
                image.hidden = true;
            }, { once: true });

            cartItemsContainer.appendChild(cartItem);

        });

    }

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = formatPrice(total);

    checkoutButton.disabled = cart.length === 0;

}


/* 12. CHANGE QUANTITY OR REMOVE ITEMS */

cartItemsContainer.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);

    const action = button.dataset.action;

    const item = cart[index];

    if (!item) {
        return;
    }

    if (action === "increase") {

        if (item.quantity < 99) {
            item.quantity++;
        } else {
            alert("The maximum quantity for this item is 99.");
        }

    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    if (action === "remove") {
        cart.splice(index, 1);
    }

    saveCart();

    updateCart();

});


/* 13. OPEN AND CLOSE CART */

function openCart() {

    cartSection.hidden = false;

    cartSection.setAttribute("aria-hidden", "false");

    document.body.classList.add("cart-open");

    closeCartButton.focus();

}


function closeCart() {

    cartSection.hidden = true;

    cartSection.setAttribute("aria-hidden", "true");

    document.body.classList.remove("cart-open");

    cartButton.focus();

}


cartButton.addEventListener("click", openCart);

closeCartButton.addEventListener("click", closeCart);

cartBackdrop.addEventListener("click", closeCart);

continueShoppingButton.addEventListener("click", closeCart);


/* 14. KEYBOARD SUPPORT */

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !cartSection.hidden) {
        closeCart();
    }

});


/* 15. WHATSAPP CHECKOUT */

function checkoutOnWhatsApp() {

    if (cart.length === 0) {
        return;
    }

    if (!/^\d{10,15}$/.test(businessWhatsAppNumber)) {
        alert("Please configure a valid business WhatsApp number before checkout.");
        return;
    }

    let message = "Hello Sole District! I would like to make an enquiry about the following items:\n\n";

    let total = 0;

    cart.forEach((item, index) => {

        const product = getProduct(item.productId);

        if (!product) {
            return;
        }

        const itemTotal = product.price * item.quantity;

        total += itemTotal;

        message += `${index + 1}. ${product.name}\n`;

        message += `Category: ${product.category}\n`;

        message += `Size: ${item.size}\n`;

        message += `Colour: ${product.colour}\n`;

        message += `Quantity: ${item.quantity}\n`;

        message += `Price: ${formatPrice(itemTotal)}\n\n`;

    });

    message += `Subtotal: ${formatPrice(total)}\n\n`;

    message += "Please confirm product availability and delivery details. Thank you!";

    const whatsappURL =
        `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

}


checkoutButton.addEventListener("click", checkoutOnWhatsApp);


/* 16. GENERAL WHATSAPP ENQUIRY */

function setupWhatsAppEnquiry() {

    if (!/^\d{10,15}$/.test(businessWhatsAppNumber)) {
        whatsappLink.addEventListener("click", event => {
            event.preventDefault();

            alert("Please configure your business WhatsApp number first.");
        });

        return;
    }

    const message = encodeURIComponent(
        "Hello Sole District! I would like to make an enquiry about your footwear collection."
    );

    whatsappLink.href =
        `https://wa.me/${businessWhatsAppNumber}?text=${message}`;

}


setupWhatsAppEnquiry();


/* 17. MOBILE NAVIGATION */

menuToggle.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


navbar.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});


/* 18. INITIALISE WEBSITE */

function initialiseWebsite() {

    displayProducts();

    updateCart();

    setupWhatsAppEnquiry();

}

initialiseWebsite();
