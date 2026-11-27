
/* =========================================
   SOLE DISTRICT
   MAIN JAVASCRIPT FILE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    // =====================================
    // 1. PRODUCT DATABASE
    // =====================================

    const products = [
        {
            id: 1,
            name: "Urban Classic Sneakers",
            category: "Sneakers",
            price: 35000,
            oldPrice: 42000,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
            sizes: [38, 39, 40, 41, 42, 43],
            color: "Red",
            description: "A bold everyday sneaker designed for comfort and effortless street style."
        },
        {
            id: 2,
            name: "Cloud Walk Sneakers",
            category: "Sneakers",
            price: 42000,
            oldPrice: 48000,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
            sizes: [38, 39, 40, 41, 42, 43],
            color: "White",
            description: "Lightweight sneakers that bring comfort and style together."
        },
        {
            id: 3,
            name: "Executive Leather Shoes",
            category: "Formal Shoes",
            price: 55000,
            oldPrice: 65000,
            image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700",
            sizes: [40, 41, 42, 43, 44],
            color: "Black",
            description: "Sophisticated formal footwear for professional and special occasions."
        },
        {
            id: 4,
            name: "Oxford Prestige",
            category: "Formal Shoes",
            price: 60000,
            oldPrice: 68000,
            image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700",
            sizes: [40, 41, 42, 43, 44],
            color: "Brown",
            description: "A timeless Oxford design that completes a polished appearance."
        },
        {
            id: 5,
            name: "Royal Elegance Heels",
            category: "Heels",
            price: 45000,
            oldPrice: 52000,
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700",
            sizes: [36, 37, 38, 39, 40],
            color: "Black",
            description: "Elegant heels designed to complement memorable outfits."
        },
        {
            id: 6,
            name: "Evening Glow Heels",
            category: "Heels",
            price: 50000,
            oldPrice: 58000,
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700",
            sizes: [36, 37, 38, 39, 40],
            color: "Nude",
            description: "A graceful pair for celebrations and special occasions."
        },
        {
            id: 7,
            name: "Summer Breeze Sandals",
            category: "Sandals",
            price: 22000,
            oldPrice: 28000,
            image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=700",
            sizes: [36, 37, 38, 39, 40, 41],
            color: "Brown",
            description: "Relaxed sandals for everyday outings and sunny days."
        },
        {
            id: 8,
            name: "Minimalist Comfort Sandals",
            category: "Sandals",
            price: 18000,
            oldPrice: 23000,
            image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=700",
            sizes: [36, 37, 38, 39, 40, 41],
            color: "Black",
            description: "Simple, versatile sandals for easy everyday styling."
        },
        {
            id: 9,
            name: "Urban Leather Loafers",
            category: "Loafers",
            price: 38000,
            oldPrice: 45000,
            image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=700",
            sizes: [39, 40, 41, 42, 43],
            color: "Brown",
            description: "Smart casual loafers that add refinement to your wardrobe."
        },
        {
            id: 10,
            name: "Signature Classic Loafers",
            category: "Loafers",
            price: 42000,
            oldPrice: 49000,
            image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=700",
            sizes: [39, 40, 41, 42, 43],
            color: "Black",
            description: "Classic loafers for a clean and confident look."
        },
        {
            id: 11,
            name: "Adventure Leather Boots",
            category: "Boots",
            price: 58000,
            oldPrice: 65000,
            image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=700",
            sizes: [39, 40, 41, 42, 43, 44],
            color: "Brown",
            description: "Durable boots with a bold design for everyday adventures."
        },
        {
            id: 12,
            name: "Midnight Chelsea Boots",
            category: "Boots",
            price: 65000,
            oldPrice: 72000,
            image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=700",
            sizes: [39, 40, 41, 42, 43, 44],
            color: "Black",
            description: "A sleek Chelsea boot design with timeless appeal."
        }
    ];

    // =====================================
    // 2. ELEMENT SELECTORS
    // =====================================

    const productGrid = document.getElementById("productGrid");
    const cartCount = document.getElementById("cartCount");
    const cartItemsContainer = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");

    // =====================================
    // 3. APPLICATION STATE
    // =====================================

    let cart = JSON.parse(localStorage.getItem("soleDistrictCart")) || [];

    let selectedProduct = null;

    // =====================================
    // 4. CURRENCY FORMATTER
    // =====================================

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    };

    // =====================================
    // 5. SAVE CART
    // =====================================

    function saveCart() {
        localStorage.setItem("soleDistrictCart", JSON.stringify(cart));
        updateCartCount();
    }

    // =====================================
    // 6. UPDATE CART COUNTER
    // =====================================

    function updateCartCount() {
        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        if (cartCount) {
            cartCount.textContent = totalItems;
        }
    }

    // =====================================
    // 7. DISPLAY PRODUCTS
    // =====================================

    function displayProducts(productList = products) {
        if (!productGrid) return;

        if (productList.length === 0) {
            productGrid.innerHTML = `
                <div class="empty-products">
                    <h3>No products found</h3>
                    <p>Try another search or category.</p>
                </div>
            `;
            return;
        }

        productGrid.innerHTML = productList.map(product => `
            <article class="product-card">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <button
                        class="quick-view-btn"
                        data-id="${product.id}"
                        aria-label="View ${product.name}"
                    >
                        Quick View
                    </button>
                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-prices">
                        <strong>${formatPrice(product.price)}</strong>
                        <del>${formatPrice(product.oldPrice)}</del>
                    </div>

                    <p class="product-sizes">
                        Available sizes:
                        ${product.sizes.join(", ")}
                    </p>

                    <button
                        class="add-to-cart-btn"
                        data-id="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>
            </article>
        `).join("");
    }

    // =====================================
    // 8. SEARCH PRODUCTS
    // =====================================

    function searchProducts() {
        const searchTerm = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        let filteredProducts = products.filter(product => {

            const matchesSearch =
                product.name.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm) ||
                product.color.toLowerCase().includes(searchTerm);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        // =================================
        // SORT PRODUCTS
        // =================================

        if (sortFilter) {
            switch (sortFilter.value) {

                case "price-low":
                    filteredProducts.sort(
                        (a, b) => a.price - b.price
                    );
                    break;

                case "price-high":
                    filteredProducts.sort(
                        (a, b) => b.price - a.price
                    );
                    break;

                case "name":
                    filteredProducts.sort(
                        (a, b) => a.name.localeCompare(b.name)
                    );
                    break;
            }
        }

        displayProducts(filteredProducts);
    }

    // =====================================
    // 9. ADD PRODUCT TO CART
    // =====================================

    function addToCart(productId, size = null) {
        const product = products.find(
            item => item.id === Number(productId)
        );

        if (!product) return;

        const selectedSize = size || product.sizes[0];

        const existingItem = cart.find(
            item =>
                item.id === product.id &&
                item.size === selectedSize
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: selectedSize,
                quantity: 1
            });
        }

        saveCart();
        renderCart();

        showNotification(`${product.name} added to your cart.`);
    }

    // =====================================
    // 10. REMOVE PRODUCT FROM CART
    // =====================================

    function removeFromCart(productId, size) {
        cart = cart.filter(
            item =>
                !(item.id === Number(productId) &&
                item.size === Number(size))
        );

        saveCart();
        renderCart();
    }

    // =====================================
    // 11. CHANGE PRODUCT QUANTITY
    // =====================================

    function changeQuantity(productId, size, change) {
        const item = cart.find(
            product =>
                product.id === Number(productId) &&
                product.size === Number(size)
        );

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(productId, size);
            return;
        }

        saveCart();
        renderCart();
    }

    // =====================================
    // 12. DISPLAY CART
    // =====================================

    function renderCart() {
        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <h3>Your cart is empty</h3>
                    <p>Discover something you'll love.</p>
                </div>
            `;

            if (cartTotal) {
                cartTotal.textContent = formatPrice(0);
            }

            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="cart-item-details">

                    <h4>${item.name}</h4>

                    <p>Size: ${item.size}</p>

                    <strong>${formatPrice(item.price)}</strong>

                    <div class="quantity-controls">

                        <button
                            class="quantity-btn"
                            data-action="decrease"
                            data-id="${item.id}"
                            data-size="${item.size}"
                        >
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            class="quantity-btn"
                            data-action="increase"
                            data-id="${item.id}"
                            data-size="${item.size}"
                        >
                            +
                        </button>

                    </div>

                    <button
                        class="remove-item-btn"
                        data-id="${item.id}"
                        data-size="${item.size}"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `).join("");

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        if (cartTotal) {
            cartTotal.textContent = formatPrice(total);
        }
    }

    // =====================================
    // 13. QUICK VIEW
    // =====================================

    function openQuickView(productId) {
        const product = products.find(
            item => item.id === Number(productId)
        );

        if (!product) return;

        selectedProduct = product;

        const modal = document.getElementById("productModal");

        if (!modal) return;

        const modalContent = modal.querySelector(".modal-content");

        if (!modalContent) return;

        modalContent.innerHTML = `
            <button class="close-modal" aria-label="Close">
                &times;
            </button>

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="modal-product-info">

                <span>${product.category}</span>

                <h2>${product.name}</h2>

                <p>${product.description}</p>

                <h3>${formatPrice(product.price)}</h3>

                <label for="modalSize">Select Size</label>

                <select id="modalSize">
                    ${product.sizes.map(size => `
                        <option value="${size}">
                            ${size}
                        </option>
                    `).join("")}
                </select>

                <button
                    class="modal-add-btn"
                    data-id="${product.id}"
                >
                    Add to Cart
                </button>

            </div>
        `;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
    }

    // =====================================
    // 14. CLOSE MODAL
    // =====================================

    function closeQuickView() {
        const modal = document.getElementById("productModal");

        if (!modal) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        selectedProduct = null;
    }

    // =====================================
    // 15. CART PANEL
    // =====================================

    function openCart() {
        const cartPanel = document.getElementById("cartPanel");

        if (cartPanel) {
            cartPanel.classList.add("active");
        }
    }

    function closeCart() {
        const cartPanel = document.getElementById("cartPanel");

        if (cartPanel) {
            cartPanel.classList.remove("active");
        }
    }

    // =====================================
    // 16. NOTIFICATION
    // =====================================

    function showNotification(message) {
        let notification = document.getElementById("notification");

        if (!notification) {
            notification = document.createElement("div");
            notification.id = "notification";
            notification.className = "notification";
            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.classList.add("show");

        window.clearTimeout(notification.timer);

        notification.timer = window.setTimeout(() => {
            notification.classList.remove("show");
        }, 2500);
    }

    // =====================================
    // 17. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // =====================================
    // 18. WHATSAPP CONTACT
    // =====================================

    const whatsappButtons = document.querySelectorAll(".whatsapp-btn");

    whatsappButtons.forEach(button => {
        button.addEventListener("click", event => {
            event.preventDefault();

            const phoneNumber = "2348000000000";

            const message = encodeURIComponent(
                "Hello Sole District! I would like to make an enquiry about your footwear collection."
            );

            window.open(
                `https://wa.me/${phoneNumber}?text=${message}`,
                "_blank",
                "noopener,noreferrer"
            );
        });
    });

    // =====================================
    // 19. NEWSLETTER FORM
    // =====================================

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", event => {
            event.preventDefault();

            const emailInput = newsletterForm.querySelector(
                'input[type="email"]'
            );

            if (!emailInput || !emailInput.value.trim()) return;

            showNotification(
                "Thank you for your interest in Sole District!"
            );

            newsletterForm.reset();
        });
    }

    // =====================================
    // 20. CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            showNotification(
                "Thank you! Your message has been received in this demo."
            );

            contactForm.reset();
        });
    }

    // =====================================
    // 21. CHECKOUT
    // =====================================

    const checkoutButton = document.getElementById("checkoutBtn");
    const checkoutModal = document.getElementById("checkoutModal");
    const checkoutForm = document.getElementById("checkoutForm");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", () => {
            if (cart.length === 0) {
                showNotification("Your cart is empty.");
                return;
            }

            if (checkoutModal) {
                checkoutModal.classList.add("active");
                checkoutModal.setAttribute("aria-hidden", "false");
            }
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", event => {
            event.preventDefault();

            const formData = new FormData(checkoutForm);

            const customerName = formData.get("name");
            const customerPhone = formData.get("phone");
            const customerAddress = formData.get("address");

            const orderDetails = cart.map(item => {
                return `${item.name} | Size: ${item.size} | Quantity: ${item.quantity} | ${formatPrice(item.price * item.quantity)}`;
            }).join("\n");

            const total = cart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );

            const message = `
Hello Sole District!

I would like to place an order.

Name: ${customerName}
Phone: ${customerPhone}
Address: ${customerAddress}

ORDER DETAILS:
${orderDetails}

Total: ${formatPrice(total)}

Thank you!
            `;

            const whatsappNumber = "2348000000000";

            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

            showNotification("Your order enquiry is ready for WhatsApp.");

            cart = [];
            saveCart();
            renderCart();

            checkoutForm.reset();

            if (checkoutModal) {
                checkoutModal.classList.remove("active");
                checkoutModal.setAttribute("aria-hidden", "true");
            }

            closeCart();
        });
    }

    // =====================================
    // 22. PRODUCT EVENT LISTENERS
    // =====================================

    if (productGrid) {
        productGrid.addEventListener("click", event => {

            const addButton = event.target.closest(".add-to-cart-btn");

            const quickViewButton = event.target.closest(".quick-view-btn");

            if (addButton) {
                addToCart(addButton.dataset.id);
            }

            if (quickViewButton) {
                openQuickView(quickViewButton.dataset.id);
            }
        });
    }

    // =====================================
    // 23. CART EVENT LISTENERS
    // =====================================

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", event => {

            const quantityButton = event.target.closest(".quantity-btn");

            const removeButton = event.target.closest(".remove-item-btn");

            if (quantityButton) {
                const action = quantityButton.dataset.action;

                const change = action === "increase" ? 1 : -1;

                changeQuantity(
                    quantityButton.dataset.id,
                    quantityButton.dataset.size,
                    change
                );
            }

            if (removeButton) {
                removeFromCart(
                    removeButton.dataset.id,
                    removeButton.dataset.size
                );
            }
        });
    }

    // =====================================
    // 24. MODAL EVENT LISTENERS
    // =========================================

    document.addEventListener("click", event => {

        if (event.target.closest(".close-modal")) {
            closeQuickView();
        }

        if (event.target.closest(".modal-add-btn")) {
            const productId = event.target.closest(".modal-add-btn").dataset.id;

            const sizeSelect = document.getElementById("modalSize");

            const selectedSize = sizeSelect
                ? Number(sizeSelect.value)
                : null;

            addToCart(productId, selectedSize);

            closeQuickView();
        }

        if (event.target.id === "productModal") {
            closeQuickView();
        }

        if (event.target.id === "closeCart") {
            closeCart();
        }

        if (event.target.id === "cartOverlay") {
            closeCart();
        }

        if (event.target.closest(".cart-trigger")) {
            openCart();
        }

        if (event.target.closest(".close-checkout")) {
            if (checkoutModal) {
                checkoutModal.classList.remove("active");
                checkoutModal.setAttribute("aria-hidden", "true");
            }
        }
    });

    // =====================================
    // 25. SEARCH AND FILTER LISTENERS
    // =====================================

    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", searchProducts);
    }

    if (sortFilter) {
        sortFilter.addEventListener("change", searchProducts);
    }

    // =====================================
    // 26. CATEGORY BUTTONS
    // =====================================

    document.querySelectorAll("[data-category]").forEach(button => {
        button.addEventListener("click", () => {

            const category = button.dataset.category;

            if (categoryFilter) {
                categoryFilter.value = category;
            }

            searchProducts();

            document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    // =====================================
    // 27. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", event => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // =====================================
    // 28. BACK TO TOP
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // =====================================
    // 29. ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeQuickView();
            closeCart();

            if (checkoutModal) {
                checkoutModal.classList.remove("active");
                checkoutModal.setAttribute("aria-hidden", "true");
            }

            if (navMenu) {
                navMenu.classList.remove("active");
            }

            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "false");
            }
        }
    });

    // =====================================
    // 30. INITIALIZE WEBSITE
    // =====================================

    displayProducts();
    renderCart();
    updateCartCount();

    console.log("Sole District website initialized successfully.");

});
