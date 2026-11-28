
/* =========================================
   SOLE DISTRICT
   COMPLETE RESPONSIVE E-COMMERCE JAVASCRIPT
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            color: "Beige",
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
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
            inStock: true,
            description: "A sleek Chelsea boot design with timeless appeal."
        }
    ];


    // =====================================
    // 2. ELEMENT SELECTORS
    // =====================================

    const $ = selector => document.querySelector(selector);
    const $$ = selector => document.querySelectorAll(selector);

    const productGrid = $("#productGrid");
    const emptyState = $("#emptyState");

    const productSearch = $("#productSearch");
    const categoryFilter = $("#categoryFilter");
    const sortSelect = $("#sortSelect");

    const priceFilter = $("#priceFilter");
    const priceLabel = $("#priceLabel");
    const sizeFilter = $("#sizeFilter");
    const colorFilter = $("#colorFilter");
    const stockFilter = $("#stockFilter");

    const filterToggle = $("#filterToggle");
    const filterPanel = $("#filterPanel");
    const clearFilters = $("#clearFilters");

    const cartCount = $("#cartCount");
    const drawerCount = $("#drawerCount");
    const cartItems = $("#cartItems");
    const cartSubtotal = $("#cartSubtotal");

    const cartEmpty = $(".cart-empty");
    const cartSummary = $(".cart-summary");

    const cartDrawer = $("#cartDrawer");
    const overlay = $("#overlay");

    const productModal = $("#productModal");
    const modalContent = $("#modalContent");

    const checkoutModal = $("#checkoutModal");
    const checkoutForm = $("#checkoutForm");

    const confirmationModal = $("#confirmationModal");

    const toast = $("#toast");


    // =====================================
    // 3. APPLICATION STATE
    // =====================================

    let cart = [];
    let selectedProduct = null;
    let currentOrderReference = "";
    let toastTimer = null;


    // =====================================
    // 4. SAFE HTML HELPER
    // =====================================

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }


    // =====================================
    // 5. CURRENCY FORMATTER
    // =====================================

    function formatPrice(price) {
        return "₦" + Number(price).toLocaleString("en-NG", {
            maximumFractionDigits: 0
        });
    }


    // =====================================
    // 6. LOAD SAVED CART
    // =====================================

    try {
        const savedCart = JSON.parse(
            localStorage.getItem("soleDistrictCart")
        );

        if (Array.isArray(savedCart)) {
            cart = savedCart.reduce((validItems, item) => {
                const product = products.find(
                    product => product.id === Number(item.id)
                );

                const quantity = Number(item.quantity);
                const size = Number(item.size);

                if (
                    product &&
                    Number.isInteger(quantity) &&
                    quantity > 0 &&
                    product.sizes.includes(size)
                ) {
                    const existing = validItems.find(entry =>
                        entry.id === product.id &&
                        entry.size === size
                    );

                    if (existing) {
                        existing.quantity += quantity;
                    } else {
                        validItems.push({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            size,
                            quantity
                        });
                    }
                }

                return validItems;
            }, []);
        }
    } catch (error) {
        cart = [];
    }


    // =====================================
    // 7. NOTIFICATIONS
    // =====================================

    function showToast(message) {
        if (!toast) {
            console.log(message);
            return;
        }

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }


    // =====================================
    // 8. CART STORAGE
    // =====================================

    function saveCart() {
        try {
            localStorage.setItem(
                "soleDistrictCart",
                JSON.stringify(cart)
            );
        } catch (error) {
            showToast("Your cart could not be saved on this device.");
        }

        updateCartCount();
    }


    // =====================================
    // 9. CART COUNTERS
    // =====================================

    function updateCartCount() {
        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        if (cartCount) {
            cartCount.textContent = totalItems;
        }

        if (drawerCount) {
            drawerCount.textContent = `(${totalItems})`;
        }
    }


    // =====================================
    // 10. DISPLAY PRODUCTS
    // =====================================

    function displayProducts(productList = products) {
        if (!productGrid) return;

        if (productList.length === 0) {
            productGrid.innerHTML = "";

            if (emptyState) {
                emptyState.hidden = false;
            }

            return;
        }

        if (emptyState) {
            emptyState.hidden = true;
        }

        productGrid.innerHTML = productList.map(product => `
            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >

                    <span class="product-category">
                        ${escapeHTML(product.category)}
                    </span>

                    <button
                        type="button"
                        class="quick-view-btn"
                        data-action="quick-view"
                        data-id="${product.id}"
                        aria-label="View ${escapeHTML(product.name)}"
                    >
                        Quick View
                    </button>

                </div>

                <div class="product-info">

                    <h3>${escapeHTML(product.name)}</h3>

                    <p class="product-description">
                        ${escapeHTML(product.description)}
                    </p>

                    <div class="product-prices">
                        <strong>${formatPrice(product.price)}</strong>
                        <del>${formatPrice(product.oldPrice)}</del>
                    </div>

                    <p class="product-sizes">
                        Available sizes: ${product.sizes.join(", ")}
                    </p>

                    <p class="product-color">
                        Colour: ${escapeHTML(product.color)}
                    </p>

                    <button
                        type="button"
                        class="add-to-cart-btn"
                        data-action="add-to-cart"
                        data-id="${product.id}"
                        ${product.inStock ? "" : "disabled"}
                    >
                        ${product.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>

                </div>

            </article>
        `).join("");
    }


    // =====================================
    // 11. SEARCH, FILTER AND SORT
    // =====================================

    function searchProducts() {
        const searchTerm = productSearch
            ? productSearch.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter?.value || "all";

        const maximumPrice = Number(priceFilter?.value || 65000);

        const selectedSize = sizeFilter?.value || "all";
        const selectedColor = colorFilter?.value || "all";

        const inStockOnly = stockFilter?.checked || false;

        if (priceLabel) {
            priceLabel.textContent = formatPrice(maximumPrice);
        }

        let filteredProducts = products.filter(product => {

            const searchableText = [
                product.name,
                product.category,
                product.color,
                product.description
            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(searchTerm);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            const matchesPrice =
                product.price <= maximumPrice;

            const matchesSize =
                selectedSize === "all" ||
                product.sizes.includes(Number(selectedSize));

            const matchesColor =
                selectedColor === "all" ||
                product.color.toLowerCase() === selectedColor.toLowerCase();

            const matchesStock =
                !inStockOnly || product.inStock === true;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesPrice &&
                matchesSize &&
                matchesColor &&
                matchesStock
            );
        });

        if (sortSelect) {
            switch (sortSelect.value) {

                case "newest":
                    filteredProducts.sort(
                        (a, b) => b.id - a.id
                    );
                    break;

                case "low":
                    filteredProducts.sort(
                        (a, b) => a.price - b.price
                    );
                    break;

                case "high":
                    filteredProducts.sort(
                        (a, b) => b.price - a.price
                    );
                    break;

                case "az":
                    filteredProducts.sort(
                        (a, b) => a.name.localeCompare(b.name)
                    );
                    break;

                case "featured":
                default:
                    filteredProducts.sort(
                        (a, b) => a.id - b.id
                    );
                    break;
            }
        }

        displayProducts(filteredProducts);
    }


    // =====================================
    // 12. ADD TO CART
    // =====================================

    function addToCart(productId, size = null) {
        const product = products.find(
            item => item.id === Number(productId)
        );

        if (!product || !product.inStock) {
            showToast("This product is currently unavailable.");
            return;
        }

        const selectedSize = Number(size || product.sizes[0]);

        if (!product.sizes.includes(selectedSize)) {
            showToast("Please select a valid size.");
            return;
        }

        const existingItem = cart.find(item =>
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

        showToast(`${product.name} added to your bag.`);
    }


    // =====================================
    // 13. REMOVE FROM CART
    // =====================================

    function removeFromCart(productId, size) {
        cart = cart.filter(item => !(
            item.id === Number(productId) &&
            item.size === Number(size)
        ));

        saveCart();
        renderCart();

        showToast("Item removed from your bag.");
    }


    // =====================================
    // 14. CHANGE QUANTITY
    // =====================================

    function changeQuantity(productId, size, change) {
        const item = cart.find(product =>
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
    // 15. CART SUBTOTAL
    // =====================================

    function getCartSubtotal() {
        return cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }


    // =====================================
    // 16. RENDER CART
    // =====================================

    function renderCart() {
        if (!cartItems) return;

        const isEmpty = cart.length === 0;

        if (cartEmpty) {
            cartEmpty.hidden = !isEmpty;
        }

        if (cartSummary) {
            cartSummary.hidden = isEmpty;
        }

        if (isEmpty) {
            cartItems.innerHTML = "";
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">

                    <img
                        src="${escapeHTML(item.image)}"
                        alt="${escapeHTML(item.name)}"
                    >

                    <div class="cart-item-details">

                        <h4>${escapeHTML(item.name)}</h4>

                        <p>Size: ${item.size}</p>

                        <strong>${formatPrice(item.price)}</strong>

                        <div class="quantity-controls">

                            <button
                                type="button"
                                class="quantity-btn"
                                data-action="decrease"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                aria-label="Decrease quantity"
                            >−</button>

                            <span>${item.quantity}</span>

                            <button
                                type="button"
                                class="quantity-btn"
                                data-action="increase"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                aria-label="Increase quantity"
                            >+</button>

                        </div>

                        <button
                            type="button"
                            class="remove-item-btn"
                            data-action="remove"
                            data-id="${item.id}"
                            data-size="${item.size}"
                        >
                            Remove
                        </button>

                    </div>

                </div>
            `).join("");
        }

        if (cartSubtotal) {
            cartSubtotal.textContent = formatPrice(getCartSubtotal());
        }

        updateCartCount();
    }


    // =====================================
    // 17. OVERLAY MANAGEMENT
    // =====================================

    function showOverlay() {
        overlay?.classList.add("active");
    }

    function hideOverlayIfNothingOpen() {
        const panels = [
            cartDrawer,
            productModal,
            checkoutModal,
            confirmationModal
        ];

        const somethingOpen = panels.some(panel =>
            panel?.classList.contains("active")
        );

        if (!somethingOpen) {
            overlay?.classList.remove("active");
        }
    }


    // =====================================
    // 18. QUICK VIEW
    // =====================================

    function openQuickView(productId) {
        const product = products.find(
            item => item.id === Number(productId)
        );

        if (!product || !productModal || !modalContent) return;

        selectedProduct = product;

        modalContent.innerHTML = `
            <div class="modal-product-layout">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                >

                <div class="modal-product-info">

                    <span>${escapeHTML(product.category)}</span>

                    <h2 id="modalTitle">
                        ${escapeHTML(product.name)}
                    </h2>

                    <p>${escapeHTML(product.description)}</p>

                    <h3>${formatPrice(product.price)}</h3>

                    <p>Colour: ${escapeHTML(product.color)}</p>

                    <label for="modalSize">Select Size</label>

                    <select id="modalSize">
                        ${product.sizes.map(size => `
                            <option value="${size}">${size}</option>
                        `).join("")}
                    </select>

                    <button
                        type="button"
                        class="modal-add-btn"
                        data-action="modal-add"
                        data-id="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>
        `;

        productModal.classList.add("active");
        productModal.setAttribute("aria-hidden", "false");

        showOverlay();
    }


    // =====================================
    // 19. CLOSE PRODUCT MODAL
    // =====================================

    function closeQuickView() {
        if (!productModal) return;

        productModal.classList.remove("active");
        productModal.setAttribute("aria-hidden", "true");

        selectedProduct = null;

        hideOverlayIfNothingOpen();
    }


    // =====================================
    // 20. OPEN CART
    // =====================================

    function openCart() {
        if (!cartDrawer) return;

        closeQuickView();

        cartDrawer.classList.add("active");
        cartDrawer.setAttribute("aria-hidden", "false");

        showOverlay();
    }


    // =====================================
    // 21. CLOSE CART
    // =====================================

    function closeCart() {
        if (!cartDrawer) return;

        cartDrawer.classList.remove("active");
        cartDrawer.setAttribute("aria-hidden", "true");

        hideOverlayIfNothingOpen();
    }


    // =====================================
    // 22. CLOSE ALL PANELS
    // =====================================

    function closeAllPanels() {
        [
            cartDrawer,
            productModal,
            checkoutModal,
            confirmationModal
        ].forEach(panel => {
            if (panel) {
                panel.classList.remove("active");
                panel.setAttribute("aria-hidden", "true");
            }
        });

        selectedProduct = null;

        hideOverlayIfNothingOpen();
    }


    // =====================================
    // 23. MOBILE NAVIGATION
    // =====================================

    const menuToggle = $("#menuToggle");
    const mainNav = $("#mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            });
        });

        document.addEventListener("click", event => {
            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            }
        });
    }


    // =====================================
    // 24. SEARCH BUTTON
    // =====================================

    const searchToggle = $("#searchToggle");

    if (searchToggle && productSearch) {
        searchToggle.addEventListener("click", () => {
            $("#shop")?.scrollIntoView({
                behavior: "smooth"
            });

            setTimeout(() => productSearch.focus(), 400);
        });
    }


    // =====================================
    // 25. CART BUTTON
    // =====================================

    $("#cartTrigger")?.addEventListener("click", openCart);


    // =====================================
    // 26. PRODUCT GRID EVENTS
    // =====================================

    productGrid?.addEventListener("click", event => {
        const button = event.target.closest("button");

        if (!button) return;

        const productId = button.dataset.id;
        const action = button.dataset.action;

        if (action === "quick-view") {
            openQuickView(productId);
        }

        if (action === "add-to-cart") {
            addToCart(productId);
        }
    });


    // =====================================
    // 27. CART EVENTS
    // =====================================

    cartItems?.addEventListener("click", event => {
        const button = event.target.closest("button");

        if (!button) return;

        const { action, id, size } = button.dataset;

        if (action === "increase") {
            changeQuantity(id, size, 1);
        }

        if (action === "decrease") {
            changeQuantity(id, size, -1);
        }

        if (action === "remove") {
            removeFromCart(id, size);
        }
    });


    // =====================================
    // 28. PRODUCT MODAL EVENTS
    // =====================================

    modalContent?.addEventListener("click", event => {
        const button = event.target.closest("button");

        if (!button) return;

        if (button.dataset.action === "modal-add") {
            const size = $("#modalSize")?.value;

            addToCart(button.dataset.id, size);

            closeQuickView();
            openCart();
        }
    });


    // =====================================
    // 29. FILTER PANEL
    // =====================================

    if (filterToggle && filterPanel) {
        filterToggle.setAttribute(
            "aria-expanded",
            String(!filterPanel.hidden)
        );

        filterToggle.addEventListener("click", () => {
            filterPanel.hidden = !filterPanel.hidden;

            filterToggle.setAttribute(
                "aria-expanded",
                String(!filterPanel.hidden)
            );

            const indicator = filterToggle.querySelector("span");

            if (indicator) {
                indicator.textContent = filterPanel.hidden ? "＋" : "−";
            }
        });
    }


    // =====================================
    // 30. FILTER EVENTS
    // =====================================

    [
        productSearch,
        categoryFilter,
        sortSelect,
        priceFilter,
        sizeFilter,
        colorFilter,
        stockFilter
    ].forEach(element => {
        if (!element) return;

        element.addEventListener(
            element === productSearch || element === priceFilter
                ? "input"
                : "change",
            searchProducts
        );
    });


    // =====================================
    // 31. CLEAR FILTERS
    // =====================================

    clearFilters?.addEventListener("click", () => {

        if (productSearch) {
            productSearch.value = "";
        }

        if (categoryFilter) {
            categoryFilter.value = "all";
        }

        if (sortSelect) {
            sortSelect.value = "featured";
        }

        if (priceFilter) {
            priceFilter.value = "65000";
        }

        if (sizeFilter) {
            sizeFilter.value = "all";
        }

        if (colorFilter) {
            colorFilter.value = "all";
        }

        if (stockFilter) {
            stockFilter.checked = false;
        }

        searchProducts();

        showToast("Filters cleared.");
    });


    // =====================================
    // 32. CATEGORY TILE LINKS
    // =====================================

    $$("[data-category-link]").forEach(tile => {

        tile.addEventListener("click", () => {

            const category = tile.dataset.categoryLink;

            if (categoryFilter) {
                categoryFilter.value = category;
            }

            if (productSearch) {
                productSearch.value = "";
            }

            searchProducts();
        });
    });


    // =====================================
    // 33. WHATSAPP ENQUIRY
    // =====================================

    // Replace this placeholder with your official number.
    // Use country code without + or spaces.

    const WHATSAPP_NUMBER = "2348000000000";

    function openWhatsApp(message) {

        if (
            !/^\d{10,15}$/.test(WHATSAPP_NUMBER) ||
            WHATSAPP_NUMBER === "2348000000000"
        ) {
            showToast("Please configure your WhatsApp number first.");
            return;
        }

        const url =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    }

    const contactWhatsapp = $("#contactWhatsapp");

    contactWhatsapp?.addEventListener("click", event => {
        event.preventDefault();

        openWhatsApp(
            "Hello Sole District! I would like to make an enquiry about your footwear collection."
        );
    });


    // =====================================
    // 34. CONTACT FORM
    // =====================================

    const contactForm = $("#contactForm");
    const contactFeedback = $("#contactFeedback");

    contactForm?.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);

        const name = formData.get("name") || "Customer";
        const email = formData.get("email") || "";
        const message = formData.get("message") || "";

        const whatsappMessage =
            `Hello Sole District!\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Enquiry: ${message}`;

        if (contactFeedback) {
            contactFeedback.textContent =
                "Preparing your enquiry...";
        }

        openWhatsApp(whatsappMessage);
    });


    // =====================================
    // 35. NEWSLETTER FORM
    // =====================================

    const newsletterForm = $("#newsletterForm");
    const newsletterFeedback = $("#newsletterFeedback");

    newsletterForm?.addEventListener("submit", event => {
        event.preventDefault();

        if (!newsletterForm.reportValidity()) return;

        if (newsletterFeedback) {
            newsletterFeedback.textContent =
                "Thank you for your interest! Connect an email service to receive newsletter subscriptions.";
        }

        newsletterForm.reset();
    });


    // =====================================
    // 36. DELIVERY FEES
    // =====================================

    function getDeliveryFee() {
        const deliveryZone = $("#deliveryZone");

        // The HTML option values are the actual delivery fees.
        return Number(deliveryZone?.value || 2500);
    }


    // =====================================
    // 37. CHECKOUT SUMMARY
    // =====================================

    function updateCheckoutSummary() {

        const checkoutItems = $("#checkoutItems");
        const checkoutSubtotal = $("#checkoutSubtotal");
        const checkoutDelivery = $("#checkoutDelivery");
        const checkoutTotal = $("#checkoutTotal");

        const subtotal = getCartSubtotal();
        const delivery = cart.length > 0 ? getDeliveryFee() : 0;
        const total = subtotal + delivery;

        if (checkoutItems) {
            checkoutItems.innerHTML = cart.map(item => `
                <div class="checkout-item">

                    <span>
                        ${escapeHTML(item.name)}
                        × ${item.quantity}
                        (Size ${item.size})
                    </span>

                    <strong>
                        ${formatPrice(item.price * item.quantity)}
                    </strong>

                </div>
            `).join("");
        }

        if (checkoutSubtotal) {
            checkoutSubtotal.textContent = formatPrice(subtotal);
        }

        if (checkoutDelivery) {
            checkoutDelivery.textContent = formatPrice(delivery);
        }

        if (checkoutTotal) {
            checkoutTotal.textContent = formatPrice(total);
        }
    }


    // =====================================
    // 38. OPEN CHECKOUT
    // =====================================

    const checkoutButton = $("#checkoutButton");

    checkoutButton?.addEventListener("click", () => {

        if (cart.length === 0) {
            showToast("Your bag is empty.");
            return;
        }

        closeCart();

        updateCheckoutSummary();

        if (checkoutModal) {
            checkoutModal.classList.add("active");
            checkoutModal.setAttribute("aria-hidden", "false");

            showOverlay();
        }
    });


    // =====================================
    // 39. DELIVERY ZONE EVENT
    // =====================================

    $("#deliveryZone")?.addEventListener(
        "change",
        updateCheckoutSummary
    );


    // =====================================
    // 40. ORDER REFERENCE
    // =====================================

    function generateOrderReference() {
        const random = Math.floor(
            100000 + Math.random() * 900000
        );

        return `SD-${Date.now().toString().slice(-6)}-${random}`;
    }


    // =====================================
    // 41. CHECKOUT FORM
    // =====================================

    checkoutForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!checkoutForm.reportValidity()) return;

        if (cart.length === 0) {
            showToast("Your bag is empty.");
            return;
        }

        const formData = new FormData(checkoutForm);

        // Correct field name: customer (not name).
        const customerName = formData.get("customer") || "";
        const customerEmail = formData.get("email") || "";
        const customerPhone = formData.get("phone") || "";
        const customerAddress = formData.get("address") || "";
        const customerNotes = formData.get("notes") || "";

        const selectedZone = $("#deliveryZone");

        const deliveryZoneName =
            selectedZone?.selectedOptions[0]?.textContent.trim() || "";

        const subtotal = getCartSubtotal();
        const delivery = getDeliveryFee();
        const total = subtotal + delivery;

        // Generate a demonstration reference.
        currentOrderReference = generateOrderReference();

        const orderSnapshot = cart.map(item => ({ ...item }));

        const demoOrder = {
            reference: currentOrderReference,
            customer: customerName,
            email: customerEmail,
            phone: customerPhone,
            address: customerAddress,
            deliveryZone: deliveryZoneName,
            notes: customerNotes,
            items: orderSnapshot,
            subtotal,
            delivery,
            total
        };

        const confirmationRef = $("#confirmationRef");

        if (confirmationRef) {
            confirmationRef.textContent = currentOrderReference;
        }

        checkoutModal?.classList.remove("active");
        checkoutModal?.setAttribute("aria-hidden", "true");

        if (confirmationModal) {
            confirmationModal.classList.add("active");
            confirmationModal.setAttribute("aria-hidden", "false");
            showOverlay();
        }

        // This is a local demonstration only.
        // It does not submit or store a real customer order.
        console.log("Sole District demonstration order:", demoOrder);

        checkoutForm.reset();

        updateCheckoutSummary();

        showToast("Your demonstration order reference is ready.");
    });


    // =====================================
    // 42. CLOSE BUTTONS
    // =====================================

    document.addEventListener("click", event => {

        const closeButton = event.target.closest("[data-close]");

        if (!closeButton) return;

        const target = closeButton.dataset.close;

        if (target === "product") {
            closeQuickView();
            return;
        }

        if (target === "cart") {
            closeCart();
            return;
        }

        // The checkout and confirmation buttons in the supplied
        // HTML have no data-close value. Close the active panel.
        closeAllPanels();
    });


    // =====================================
    // 43. OVERLAY CLICK
    // =====================================

    overlay?.addEventListener("click", closeAllPanels);


    // =====================================
    // 44. ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") return;

        closeAllPanels();

        mainNav?.classList.remove("active");

        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", "Open navigation");
    });


    // =====================================
    // 45. CONTINUE SHOPPING
    // =====================================

    $("#continueShopping")?.addEventListener("click", () => {

        closeCart();

        $("#shop")?.scrollIntoView({
            behavior: "smooth"
        });
    });


    // =====================================
    // 46. ORDER TRACKING DEMO
    // =====================================

    const trackingForm = $("#trackingForm");
    const trackingRef = $("#trackingRef");
    const trackingResult = $("#trackingResult");

    trackingForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!trackingForm.reportValidity()) return;

        const reference = trackingRef?.value.trim();

        if (!reference) return;

        if (trackingResult) {
            trackingResult.textContent =
                `Reference entered: ${reference}. This is a demonstration tracking system. Live tracking requires an order-management backend.`;
        }

        showToast("Demonstration tracking information displayed.");
    });


    // =====================================
    // 47. FEEDBACK ACCESSIBILITY
    // =====================================

    if (newsletterFeedback) {
        newsletterFeedback.setAttribute("role", "status");
    }

    if (contactFeedback) {
        contactFeedback.setAttribute("role", "status");
    }


    // =====================================
    // 48. FOOTER YEAR
    // =====================================

    const yearElement = $("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 49. INITIALISE WEBSITE
    // =====================================

    displayProducts();
    renderCart();
    updateCartCount();
    searchProducts();

    console.log("Sole District website initialised successfully.");

});
