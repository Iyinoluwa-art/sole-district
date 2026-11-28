
/* =========================================
   SOLE DISTRICT
   COMPLETE MAIN JAVASCRIPT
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

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    const productGrid = $("#productGrid");
    const productSearch = $("#productSearch");
    const categoryFilter = $("#categoryFilter");
    const sortSelect = $("#sortSelect");

    const cartCount = $("#cartCount");
    const drawerCount = $("#drawerCount");
    const cartItems = $("#cartItems");
    const cartSubtotal = $("#cartSubtotal");
    const cartEmpty = $("#cartEmpty");
    const cartSummary = $("#cartSummary");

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

    try {
        const savedCart = JSON.parse(
            localStorage.getItem("soleDistrictCart")
        );

        if (Array.isArray(savedCart)) {
            cart = savedCart.filter(item =>
                products.some(product => product.id === Number(item.id)) &&
                Number.isInteger(Number(item.quantity)) &&
                Number(item.quantity) > 0 &&
                Number.isFinite(Number(item.price))
            ).map(item => ({
                ...item,
                id: Number(item.id),
                price: Number(item.price),
                quantity: Number(item.quantity),
                size: Number(item.size)
            }));
        }
    } catch (error) {
        cart = [];
    }

    let selectedProduct = null;
    let currentOrderReference = "";
    let toastTimer = null;

    // =====================================
    // 4. CURRENCY FORMATTER
    // =====================================

    function formatPrice(price) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }).format(price);
    }

    // =====================================
    // 5. NOTIFICATION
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
    // 6. OVERLAY MANAGEMENT
    // =====================================

    function showOverlay() {
        if (overlay) {
            overlay.classList.add("active");
        }
    }

    function hideOverlayIfNothingOpen() {
        const somethingOpen = [
            cartDrawer,
            productModal,
            checkoutModal,
            confirmationModal
        ].some(element =>
            element && element.classList.contains("active")
        );

        if (!somethingOpen && overlay) {
            overlay.classList.remove("active");
        }
    }

    // =====================================
    // 7. SAVE CART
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
    // 8. UPDATE CART COUNTERS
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
            drawerCount.textContent = totalItems;
        }
    }

    // =====================================
    // 9. DISPLAY PRODUCTS
    // =====================================

    function displayProducts(productList = products) {
        if (!productGrid) return;

        if (productList.length === 0) {
            productGrid.innerHTML = "";

            const emptyState = $("#emptyState");

            if (emptyState) {
                emptyState.hidden = false;
            } else {
                productGrid.innerHTML = `
                    <div class="empty-products">
                        <h3>No products found</h3>
                        <p>Try another search or adjust your filters.</p>
                    </div>
                `;
            }

            return;
        }

        const emptyState = $("#emptyState");

        if (emptyState) {
            emptyState.hidden = true;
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
                        type="button"
                        class="quick-view-btn"
                        data-action="quick-view"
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
                        Available sizes: ${product.sizes.join(", ")}
                    </p>

                    <p class="product-color">
                        Colour: ${product.color}
                    </p>

                    <button
                        type="button"
                        class="add-to-cart-btn"
                        data-action="add-to-cart"
                        data-id="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>
            </article>
        `).join("");
    }

    // =====================================
    // 10. FILTER AND SORT PRODUCTS
    // =====================================

    function searchProducts() {
        const searchTerm = productSearch
            ? productSearch.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        let filteredProducts = products.filter(product => {

            const matchesSearch = [
                product.name,
                product.category,
                product.color,
                product.description
            ].some(value =>
                value.toLowerCase().includes(searchTerm)
            );

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            const priceFilter = $("#priceFilter");
            const sizeFilter = $("#sizeFilter");
            const colorFilter = $("#colorFilter");
            const stockFilter = $("#stockFilter");

            const selectedPrice = priceFilter?.value || "all";
            const selectedSize = sizeFilter?.value || "all";
            const selectedColor = colorFilter?.value || "all";
            const selectedStock = stockFilter?.value || "all";

            let matchesPrice = true;

            if (selectedPrice === "under-30000") {
                matchesPrice = product.price < 30000;
            } else if (selectedPrice === "30000-50000") {
                matchesPrice =
                    product.price >= 30000 &&
                    product.price <= 50000;
            } else if (selectedPrice === "above-50000") {
                matchesPrice = product.price > 50000;
            }

            const matchesSize =
                selectedSize === "all" ||
                product.sizes.includes(Number(selectedSize));

            const matchesColor =
                selectedColor === "all" ||
                product.color.toLowerCase() === selectedColor.toLowerCase();

            // This is a catalogue demo; no live inventory data exists.
            const matchesStock =
                selectedStock === "all" ||
                selectedStock === "available";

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
                case "price-low":
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;

                case "price-high":
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;

                case "name":
                    filteredProducts.sort((a, b) =>
                        a.name.localeCompare(b.name)
                    );
                    break;

                default:
                    break;
            }
        }

        displayProducts(filteredProducts);
    }

    // =====================================
    // 11. ADD PRODUCT TO CART
    // =====================================

    function addToCart(productId, size = null) {
        const product = products.find(
            item => item.id === Number(productId)
        );

        if (!product) return;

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

        showToast(`${product.name} added to your cart.`);
    }

    // =====================================
    // 12. REMOVE PRODUCT FROM CART
    // =====================================

    function removeFromCart(productId, size) {
        cart = cart.filter(item =>
            !(
                item.id === Number(productId) &&
                item.size === Number(size)
            )
        );

        saveCart();
        renderCart();

        showToast("Item removed from your cart.");
    }

    // =====================================
    // 13. CHANGE PRODUCT QUANTITY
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
    // 14. RENDER CART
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
                        src="${item.image}"
                        alt="${item.name}"
                    >

                    <div class="cart-item-details">

                        <h4>${item.name}</h4>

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

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        if (cartSubtotal) {
            cartSubtotal.textContent = formatPrice(total);
        }

        updateCartCount();
    }

    // =====================================
    // 15. OPEN PRODUCT QUICK VIEW
    // =====================================

    function openQuickView(productId) {
        const product = products.find(
            item => item.id === Number(productId)
        );

        if (!product || !productModal || !modalContent) return;

        selectedProduct = product;

        modalContent.innerHTML = `
            <button
                type="button"
                class="close-modal"
                data-close="product"
                aria-label="Close product details"
            >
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

                <p>Colour: ${product.color}</p>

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
        `;

        productModal.classList.add("active");
        productModal.setAttribute("aria-hidden", "false");

        showOverlay();
    }

    // =====================================
    // 16. CLOSE PRODUCT MODAL
    // =====================================

    function closeQuickView() {
        if (!productModal) return;

        productModal.classList.remove("active");
        productModal.setAttribute("aria-hidden", "true");

        selectedProduct = null;

        hideOverlayIfNothingOpen();
    }

    // =====================================
    // 17. OPEN CART DRAWER
    // =====================================

    function openCart() {
        if (!cartDrawer) return;

        closeQuickView();

        cartDrawer.classList.add("active");
        cartDrawer.setAttribute("aria-hidden", "false");

        showOverlay();
    }

    // =====================================
    // 18. CLOSE CART DRAWER
    // =====================================

    function closeCart() {
        if (!cartDrawer) return;

        cartDrawer.classList.remove("active");
        cartDrawer.setAttribute("aria-hidden", "true");

        hideOverlayIfNothingOpen();
    }

    // =====================================
    // 19. CLOSE ALL PANELS
    // =====================================

    function closeAllPanels() {
        closeCart();
        closeQuickView();

        if (checkoutModal) {
            checkoutModal.classList.remove("active");
            checkoutModal.setAttribute("aria-hidden", "true");
        }

        if (confirmationModal) {
            confirmationModal.classList.remove("active");
            confirmationModal.setAttribute("aria-hidden", "true");
        }

        hideOverlayIfNothingOpen();
    }

    // =====================================
    // 20. MOBILE NAVIGATION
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
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });

        document.addEventListener("click", event => {
            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // =====================================
    // 21. SEARCH TOGGLE
    // =====================================

    const searchToggle = $("#searchToggle");

    if (searchToggle && productSearch) {
        searchToggle.addEventListener("click", () => {
            document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth"
            });

            setTimeout(() => productSearch.focus(), 400);
        });
    }

    // =====================================
    // 22. CART BUTTON
    // =====================================

    const cartTrigger = $("#cartTrigger");

    if (cartTrigger) {
        cartTrigger.addEventListener("click", openCart);
    }

    // =====================================
    // 23. PRODUCT GRID EVENTS
    // =====================================

    if (productGrid) {
        productGrid.addEventListener("click", event => {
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
    }

    // =====================================
    // 24. CART EVENTS
    // =====================================

    if (cartItems) {
        cartItems.addEventListener("click", event => {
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
    }

    // =====================================
    // 25. PRODUCT MODAL EVENTS
    // =====================================

    if (modalContent) {
        modalContent.addEventListener("click", event => {
            const button = event.target.closest("button");

            if (!button) return;

            if (button.dataset.close === "product") {
                closeQuickView();
            }

            if (button.dataset.action === "modal-add") {
                const sizeSelect = $("#modalSize");

                const size = sizeSelect
                    ? Number(sizeSelect.value)
                    : null;

                addToCart(button.dataset.id, size);
                closeQuickView();
                openCart();
            }
        });
    }

    // =====================================
    // 26. FILTER PANEL
    // =====================================

    const filterToggle = $("#filterToggle");
    const filterPanel = $("#filterPanel");

    if (filterToggle && filterPanel) {
        filterToggle.addEventListener("click", () => {
            filterPanel.hidden = !filterPanel.hidden;

            filterToggle.setAttribute(
                "aria-expanded",
                String(!filterPanel.hidden)
            );
        });
    }

    // =====================================
    // 27. FILTER EVENTS
    // =====================================

    [
        productSearch,
        categoryFilter,
        sortSelect,
        $("#priceFilter"),
        $("#sizeFilter"),
        $("#colorFilter"),
        $("#stockFilter")
    ].forEach(element => {
        if (!element) return;

        element.addEventListener(
            element.tagName === "INPUT" ? "input" : "change",
            searchProducts
        );
    });

    // =====================================
    // 28. CLEAR FILTERS
    // =====================================

    const clearFilters = $("#clearFilters");

    if (clearFilters) {
        clearFilters.addEventListener("click", () => {
            [
                productSearch,
                categoryFilter,
                sortSelect,
                $("#priceFilter"),
                $("#sizeFilter"),
                $("#colorFilter"),
                $("#stockFilter")
            ].forEach(element => {
                if (element) {
                    element.value = element === productSearch ? "" : "all";
                }
            });

            searchProducts();
            showToast("Filters cleared.");
        });
    }

    // =====================================
    // 29. CATEGORY TILE LINKS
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

            document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    // =====================================
    // 30. WHATSAPP ENQUIRY
    // =====================================

    // Replace this placeholder with your real WhatsApp number.
    // Include country code, without + or spaces.
    const WHATSAPP_NUMBER = "2348000000000";

    function openWhatsApp(message) {
        if (WHATSAPP_NUMBER === "2348000000000") {
            showToast("Please configure your WhatsApp number first.");
            return;
        }

        const url =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    }

    const contactWhatsapp = $("#contactWhatsapp");

    if (contactWhatsapp) {
        contactWhatsapp.addEventListener("click", event => {
            event.preventDefault();

            openWhatsApp(
                "Hello Sole District! I would like to make an enquiry about your footwear collection."
            );
        });
    }

    // =====================================
    // 31. CONTACT FORM
    // =====================================

    const contactForm = $("#contactForm");
    const contactFeedback = $("#contactFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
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
                    "Opening WhatsApp to send your enquiry...";
            }

            openWhatsApp(whatsappMessage);
        });
    }

    // =====================================
    // 32. NEWSLETTER FORM
    // =====================================

    const newsletterForm = $("#newsletterForm");
    const newsletterEmail = $("#newsletterEmail");
    const newsletterFeedback = $("#newsletterFeedback");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!newsletterForm.reportValidity()) return;

            if (newsletterFeedback) {
                newsletterFeedback.textContent =
                    "Thank you for your interest! Newsletter registration requires a connected email service.";
            }

            newsletterForm.reset();
        });
    }

    // =====================================
    // 33. CHECKOUT SUMMARY
    // =====================================

    function getCartSubtotal() {
        return cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }

    function getDeliveryFee(zone) {
        const fees = {
            ibadan: 2500,
            lagos: 4000,
            other: 6000
        };

        return fees[zone] ?? 6000;
    }

    function updateCheckoutSummary() {
        const checkoutItems = $("#checkoutItems");
        const checkoutSubtotal = $("#checkoutSubtotal");
        const checkoutDelivery = $("#checkoutDelivery");
        const checkoutTotal = $("#checkoutTotal");
        const deliveryZone = $("#deliveryZone");

        const zone = deliveryZone?.value || "other";

        const subtotal = getCartSubtotal();
        const delivery = cart.length ? getDeliveryFee(zone) : 0;
        const total = subtotal + delivery;

        if (checkoutItems) {
            checkoutItems.innerHTML = cart.map(item => `
                <div class="checkout-item">
                    <span>${item.name} × ${item.quantity} (Size ${item.size})</span>
                    <strong>${formatPrice(item.price * item.quantity)}</strong>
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
    // 34. OPEN CHECKOUT
    // =====================================

    const checkoutButton = $("#checkoutButton");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", () => {
            if (cart.length === 0) {
                showToast("Your cart is empty.");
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
    }

    const deliveryZone = $("#deliveryZone");

    if (deliveryZone) {
        deliveryZone.addEventListener(
            "change",
            updateCheckoutSummary
        );
    }

    // =====================================
    // 35. ORDER REFERENCE
    // =====================================

    function generateOrderReference() {
        const random = Math.floor(100000 + Math.random() * 900000);

        return `SD-${Date.now().toString().slice(-6)}-${random}`;
    }

    // =====================================
    // 36. CHECKOUT FORM
    // =====================================

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!checkoutForm.reportValidity()) return;

            if (cart.length === 0) {
                showToast("Your cart is empty.");
                return;
            }

            const formData = new FormData(checkoutForm);

            const customerName = formData.get("name") || "";
            const customerPhone = formData.get("phone") || "";
            const customerEmail = formData.get("email") || "";
            const customerAddress = formData.get("address") || "";
            const zone = deliveryZone?.value || "other";

            const subtotal = getCartSubtotal();
            const delivery = getDeliveryFee(zone);
            const total = subtotal + delivery;

            currentOrderReference = generateOrderReference();

            const orderMessage = [
                "Hello Sole District! I would like to place an order.",
                "",
                `Order Reference: ${currentOrderReference}`,
                `Name: ${customerName}`,
                `Phone: ${customerPhone}`,
                `Email: ${customerEmail}`,
                `Delivery Address: ${customerAddress}`,
                `Delivery Zone: ${zone}`,
                "",
                "ORDER DETAILS:",
                ...cart.map(item =>
                    `${item.name} | Size: ${item.size} | Quantity: ${item.quantity} | ${formatPrice(item.price * item.quantity)}`
                ),
                "",
                `Subtotal: ${formatPrice(subtotal)}`,
                `Delivery: ${formatPrice(delivery)}`,
                `Total: ${formatPrice(total)}`,
                "",
                "Please confirm availability and payment arrangements."
            ].join("\n");

            const orderSnapshot = [...cart];

            // This is a demonstration order reference.
            // No payment is processed and no order is stored on a server.

            if ($("#confirmationRef")) {
                $("#confirmationRef").textContent =
                    currentOrderReference;
            }

            if (confirmationModal) {
                confirmationModal.classList.add("active");
                confirmationModal.setAttribute("aria-hidden", "false");
                showOverlay();
            }

            checkoutModal?.classList.remove("active");
            checkoutModal?.setAttribute("aria-hidden", "true");

            // Preserve cart until customer has copied/sent the enquiry.
            showToast("Your order summary is ready.");

            const confirmationButton =
                confirmationModal?.querySelector("[data-send-order]");

            if (confirmationButton) {
                confirmationButton.onclick = () => {
                    openWhatsApp(orderMessage);

                    if (WHATSAPP_NUMBER !== "2348000000000") {
                        cart = [];
                        saveCart();
                        renderCart();
                    }
                };
            }

            const copyButton =
                confirmationModal?.querySelector("[data-copy-order]");

            if (copyButton) {
                copyButton.onclick = () => {
                    const text = orderMessage;

                    if (navigator.clipboard?.writeText) {
                        navigator.clipboard.writeText(text)
                            .then(() => showToast("Order summary copied."))
                            .catch(() => showToast("Could not copy the order summary."));
                    } else {
                        showToast("Copying is not supported in this browser.");
                    }
                };
            }

            // Keep a reference to the order details for this demo.
            console.log("Sole District demo order:", {
                reference: currentOrderReference,
                customerName,
                customerPhone,
                customerEmail,
                customerAddress,
                items: orderSnapshot,
                subtotal,
                delivery,
                total
            });

            checkoutForm.reset();
            updateCheckoutSummary();
        });
    }

    // =====================================
    // 37. CLOSE CHECKOUT / CONFIRMATION
    // =====================================

    $$("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            const target = button.dataset.close;

            if (target === "product") {
                closeQuickView();
            }

            if (target === "cart") {
                closeCart();
            }

            if (target === "checkout" && checkoutModal) {
                checkoutModal.classList.remove("active");
                checkoutModal.setAttribute("aria-hidden", "true");
                hideOverlayIfNothingOpen();
            }

            if (target === "confirmation" && confirmationModal) {
                confirmationModal.classList.remove("active");
                confirmationModal.setAttribute("aria-hidden", "true");
                hideOverlayIfNothingOpen();
            }
        });
    });

    // =====================================
    // 38. OVERLAY CLICK
    // =====================================

    if (overlay) {
        overlay.addEventListener("click", closeAllPanels);
    }

    // =====================================
    // 39. ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeAllPanels();

            if (mainNav) {
                mainNav.classList.remove("active");
            }

            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "false");
            }
        }
    });

    // =====================================
    // 40. CONTINUE SHOPPING
    // =====================================

    const continueShopping = $("#continueShopping");

    if (continueShopping) {
        continueShopping.addEventListener("click", () => {
            closeCart();

            document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    // =====================================
    // 41. ORDER TRACKING DEMO
    // =====================================

    const trackingForm = $("#trackingForm");
    const trackingRef = $("#trackingRef");
    const trackingResult = $("#trackingResult");

    if (trackingForm) {
        trackingForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!trackingForm.reportValidity()) return;

            const reference = trackingRef?.value.trim();

            if (!reference) return;

            if (trackingResult) {
                trackingResult.textContent =
                    "This is a demonstration tracking system. Live order tracking becomes available when Sole District is connected to an order-management backend.";
            }

            showToast("Tracking demo information displayed.");
        });
    }

    // =====================================
    // 42. NEWSLETTER / CONTACT FEEDBACK
    // =====================================

    if (newsletterFeedback) {
        newsletterFeedback.setAttribute("role", "status");
    }

    if (contactFeedback) {
        contactFeedback.setAttribute("role", "status");
    }

    // =====================================
    // 43. FOOTER YEAR
    // =====================================

    const yearElement = $("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =====================================
    // 44. INITIALISE WEBSITE
    // =====================================

    displayProducts();
    renderCart();
    updateCartCount();

    console.log("Sole District website initialised successfully.");

});
