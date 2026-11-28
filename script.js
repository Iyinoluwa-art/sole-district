
/* =========================================
   SOLE DISTRICT
   COMPLETE MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // =====================================
    // 1. BUSINESS CONFIGURATION
    // =====================================

    const BUSINESS = {
        name: "Sole District",

        // Replace with the official WhatsApp number.
        // Use international format without + or spaces.
        whatsappNumber: "2340000000000",

        currency: "NGN",
        storageKey: "sole_district_cart_v1"
    };

    // =====================================
    // 2. PRODUCT DATABASE
    // =====================================

    /*
      HOW TO ADD A PRODUCT:

      {
          id: 9,
          name: "Product Name",
          category: "Sneakers",
          price: 45000,
          oldPrice: null,
          badge: "NEW",
          description: "Product description.",
          image: "IMAGE_URL",
          colours: ["Black", "White"],
          sizes: [39, 40, 41, 42],
          featured: true,
          tier: "Everyday"
      }

      Available categories:
      Sneakers, Heels, Formal, Casual, Sandals

      Available tiers:
      Everyday, Premium
    */

    const products = [
        {
            id: 1,
            name: "Urban Classic Sneakers",
            category: "Sneakers",
            price: 35000,
            oldPrice: 42000,
            badge: "BESTSELLER",
            description: "A versatile everyday sneaker with a clean silhouette, comfortable feel and easy styling.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
            colours: ["Red", "White"],
            sizes: [39, 40, 41, 42, 43, 44],
            featured: true,
            tier: "Everyday"
        },
        {
            id: 2,
            name: "Minimal White Trainers",
            category: "Sneakers",
            price: 42000,
            oldPrice: null,
            badge: "POPULAR",
            description: "A simple, versatile white trainer designed to complement casual and smart-casual outfits.",
            image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=85",
            colours: ["White"],
            sizes: [38, 39, 40, 41, 42, 43],
            featured: true,
            tier: "Everyday"
        },
        {
            id: 3,
            name: "Street Form Runners",
            category: "Sneakers",
            price: 58000,
            oldPrice: null,
            badge: "NEW ARRIVAL",
            description: "A contemporary runner with a bold profile for relaxed days and expressive streetwear.",
            image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
            colours: ["Black", "White"],
            sizes: [40, 41, 42, 43, 44, 45],
            featured: true,
            tier: "Everyday"
        },
        {
            id: 4,
            name: "Classic Leather Loafers",
            category: "Formal",
            price: 65000,
            oldPrice: null,
            badge: "",
            description: "A refined loafer style suited to formal outfits, office wear and polished occasions.",
            image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=900&q=85",
            colours: ["Black", "Brown"],
            sizes: [40, 41, 42, 43, 44],
            featured: true,
            tier: "Premium"
        },
        {
            id: 5,
            name: "Elegant Evening Heels",
            category: "Heels",
            price: 48000,
            oldPrice: 55000,
            badge: "SPECIAL PICK",
            description: "An elegant heel designed to bring a polished finish to celebrations and special occasions.",
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",
            colours: ["Black", "Beige"],
            sizes: [36, 37, 38, 39, 40, 41],
            featured: true,
            tier: "Everyday"
        },
        {
            id: 6,
            name: "Everyday Comfort Slides",
            category: "Sandals",
            price: 18000,
            oldPrice: null,
            badge: "AFFORDABLE PICK",
            description: "An easygoing slide for relaxed everyday wear and simple casual styling.",
            image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85",
            colours: ["Black", "Brown"],
            sizes: [37, 38, 39, 40, 41, 42],
            featured: true,
            tier: "Everyday"
        },
        {
            id: 7,
            name: "Heritage Oxford Shoes",
            category: "Formal",
            price: 95000,
            oldPrice: null,
            badge: "PREMIUM",
            description: "A classic formal shoe with a timeless appearance for important occasions and refined dressing.",
            image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=85",
            colours: ["Black", "Brown"],
            sizes: [40, 41, 42, 43, 44, 45],
            featured: true,
            tier: "Premium"
        },
        {
            id: 8,
            name: "Signature Luxury Sneakers",
            category: "Sneakers",
            price: 185000,
            oldPrice: null,
            badge: "LUXURY EDIT",
            description: "A statement sneaker for customers who appreciate distinctive design and a premium look.",
            image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=85",
            colours: ["White", "Black"],
            sizes: [39, 40, 41, 42, 43, 44],
            featured: true,
            tier: "Premium"
        },
        {
            id: 9,
            name: "Soft-Tone Casual Flats",
            category: "Casual",
            price: 26000,
            oldPrice: null,
            badge: "",
            description: "An easy-to-style casual flat for simple, comfortable everyday outfits.",
            image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=85",
            colours: ["Beige", "Black"],
            sizes: [36, 37, 38, 39, 40],
            featured: false,
            tier: "Everyday"
        },
        {
            id: 10,
            name: "Premium Statement Heels",
            category: "Heels",
            price: 125000,
            oldPrice: null,
            badge: "PREMIUM",
            description: "A striking heel for customers who want an elevated look for memorable occasions.",
            image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=85",
            colours: ["Black", "Red"],
            sizes: [36, 37, 38, 39, 40, 41],
            featured: true,
            tier: "Premium"
        },
        {
            id: 11,
            name: "District Everyday Loafers",
            category: "Casual",
            price: 39000,
            oldPrice: null,
            badge: "EVERYDAY PICK",
            description: "A relaxed loafer-inspired design that works well with a range of everyday outfits.",
            image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
            colours: ["Brown", "Black"],
            sizes: [39, 40, 41, 42, 43, 44],
            featured: false,
            tier: "Everyday"
        },
        {
            id: 12,
            name: "Premium Leather Sandals",
            category: "Sandals",
            price: 78000,
            oldPrice: null,
            badge: "PREMIUM",
            description: "A refined sandal design for relaxed occasions with a more elevated finish.",
            image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=85",
            colours: ["Brown", "Black"],
            sizes: [39, 40, 41, 42, 43],
            featured: false,
            tier: "Premium"
        }
    ];

    // =====================================
    // 3. SELECT ELEMENTS
    // =====================================

    const $ = selector => document.querySelector(selector);
    const $$ = selector => document.querySelectorAll(selector);

    const productGrid = $("#productGrid");
    const productCount = $("#productCount");
    const emptyProducts = $("#emptyProducts");

    const categoryFilters = $("#categoryFilters");
    const sortProducts = $("#sortProducts");
    const priceFilter = $("#priceFilter");
    const sizeFilter = $("#sizeFilter");
    const colourFilter = $("#colourFilter");

    const advancedFilters = $("#advancedFilters");
    const filterToggle = $("#filterToggle");
    const resetFilters = $("#resetFilters");
    const emptyReset = $("#emptyReset");

    const searchToggle = $("#searchToggle");
    const searchPanel = $("#searchPanel");
    const siteSearch = $("#siteSearch");
    const clearSearch = $("#clearSearch");

    const menuToggle = $("#menuToggle");
    const mainNav = $("#mainNav");

    const cartToggle = $("#cartToggle");
    const cartDrawer = $("#cartDrawer");
    const cartOverlay = $("#cartOverlay");
    const closeCart = $("#closeCart");
    const continueShopping = $("#continueShopping");
    const keepShopping = $("#keepShopping");

    const cartItemsElement = $("#cartItems");
    const cartEmpty = $("#cartEmpty");
    const cartFooter = $("#cartFooter");
    const cartCount = $("#cartCount");
    const cartSubtotal = $("#cartSubtotal");
    const checkoutButton = $("#checkoutButton");

    const modalBackdrop = $("#productModalBackdrop");
    const closeProductModal = $("#closeProductModal");
    const modalProductImage = $("#modalProductImage");
    const modalProductCategory = $("#modalProductCategory");
    const modalProductName = $("#modalProductName");
    const modalProductPrice = $("#modalProductPrice");
    const modalProductDescription = $("#modalProductDescription");
    const modalSize = $("#modalSize");
    const modalColour = $("#modalColour");
    const modalAddToCart = $("#modalAddToCart");
    const modalWhatsApp = $("#modalWhatsApp");
    const modalStockNote = $("#modalStockNote");

    const mainWhatsApp = $("#mainWhatsApp");
    const footerWhatsApp = $("#footerWhatsApp");

    const toast = $("#toast");
    const currentYear = $("#currentYear");

    // =====================================
    // 4. APPLICATION STATE
    // =====================================

    let activeCategory = "All";
    let activeProduct = null;
    let toastTimer = null;
    let cart = loadCart();

    // =====================================
    // 5. GENERAL HELPERS
    // =====================================

    function formatMoney(amount) {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: BUSINESS.currency,
            maximumFractionDigits: 0
        }).format(amount);
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }

    function createWhatsAppLink(message) {
        const phone = BUSINESS.whatsappNumber.replace(/\D/g, "");

        if (!phone || phone === "2340000000000") {
            showToast("Add your official WhatsApp number in script.js first.");
            return null;
        }

        return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }

    function openWhatsApp(message) {
        const link = createWhatsAppLink(message);

        if (link) {
            window.open(link, "_blank", "noopener,noreferrer");
        }
    }

    function getProduct(productId) {
        return products.find(product => product.id === Number(productId));
    }

    function getCartKey(productId, size, colour) {
        return `${productId}-${size}-${colour}`;
    }

    // =====================================
    // 6. CART STORAGE
    // =====================================

    function loadCart() {
        try {
            const savedCart = localStorage.getItem(BUSINESS.storageKey);

            if (!savedCart) return [];

            const parsedCart = JSON.parse(savedCart);

            if (!Array.isArray(parsedCart)) return [];

            return parsedCart.filter(item => {
                const product = products.find(
                    product => product.id === Number(item.productId)
                );

                return (
                    product &&
                    product.sizes.includes(Number(item.size)) &&
                    product.colours.includes(item.colour) &&
                    Number.isInteger(Number(item.quantity)) &&
                    Number(item.quantity) > 0
                );
            }).map(item => ({
                productId: Number(item.productId),
                size: Number(item.size),
                colour: item.colour,
                quantity: Number(item.quantity)
            }));

        } catch (error) {
            console.warn("Could not load the saved cart:", error);
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(
                BUSINESS.storageKey,
                JSON.stringify(cart)
            );
        } catch (error) {
            console.warn("Could not save the cart:", error);
            showToast("Your browser could not save the cart.");
        }
    }

    // =====================================
    // 7. PRODUCT COLOUR DISPLAY
    // =====================================

    const colourCodes = {
        Black: "#171717",
        White: "#ffffff",
        Brown: "#79543b",
        Red: "#c43b36",
        Beige: "#d9c5a4",
        Blue: "#315d91"
    };

    function renderColourDots(colours) {
        return colours.map(colour => {
            const colourCode = colourCodes[colour] || "#cccccc";

            return `
                <span
                    class="colour-dot"
                    style="background-color:${colourCode}"
                    title="${escapeHTML(colour)}"
                    aria-label="${escapeHTML(colour)}"
                ></span>
            `;
        }).join("");
    }

    // =====================================
    // 8. PRODUCT CARD
    // =====================================

    function createProductCard(product) {
        const badgeClass = product.tier === "Premium" ? "premium" : "";

        return `
            <article class="product-card" data-product-id="${product.id}">

                <div class="product-image-wrap">

                    <img
                        class="product-image"
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >

                    ${
                        product.badge
                            ? `<span class="product-badge ${badgeClass}">
                                ${escapeHTML(product.badge)}
                               </span>`
                            : ""
                    }

                    <div class="product-actions">
                        <button
                            class="product-action-button"
                            data-action="view"
                            data-id="${product.id}"
                            aria-label="View ${escapeHTML(product.name)}"
                            title="Quick view"
                        >↗</button>

                        <button
                            class="product-action-button"
                            data-action="enquire"
                            data-id="${product.id}"
                            aria-label="Enquire about ${escapeHTML(product.name)}"
                            title="Ask about this product"
                        >☏</button>
                    </div>

                </div>

                <div class="product-details">
                    <span class="product-category">
                        ${escapeHTML(product.category)}
                    </span>

                    <h3 class="product-name">
                        ${escapeHTML(product.name)}
                    </h3>

                    <div class="product-price-row">
                        <span class="product-price">
                            ${formatMoney(product.price)}
                        </span>

                        ${
                            product.oldPrice
                                ? `<span class="product-old-price">
                                    ${formatMoney(product.oldPrice)}
                                   </span>`
                                : ""
                        }
                    </div>

                    <div class="product-meta">
                        <span>Sizes ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}</span>
                        <span class="product-colours">
                            ${renderColourDots(product.colours)}
                        </span>
                    </div>

                    <div class="product-card-mobile-actions">
                        <button data-action="view" data-id="${product.id}">
                            View Details
                        </button>
                        <button data-action="view" data-id="${product.id}">
                            Select Size
                        </button>
                    </div>
                </div>

            </article>
        `;
    }

    // =====================================
    // 9. PRODUCT FILTERING
    // =====================================

    function getFilteredProducts() {
        let filtered = [...products];

        // Category
        if (activeCategory !== "All") {
            filtered = filtered.filter(
                product => product.category === activeCategory
            );
        }

        // Search
        const searchTerm = siteSearch.value.trim().toLowerCase();

        if (searchTerm) {
            filtered = filtered.filter(product => {
                const searchableText = [
                    product.name,
                    product.category,
                    product.description,
                    product.tier,
                    ...product.colours
                ].join(" ").toLowerCase();

                return searchableText.includes(searchTerm);
            });
        }

        // Maximum price
        const maximumPrice = priceFilter.value;

        if (maximumPrice !== "all") {
            filtered = filtered.filter(
                product => product.price <= Number(maximumPrice)
            );
        }

        // Size
        const selectedSize = sizeFilter.value;

        if (selectedSize !== "all") {
            filtered = filtered.filter(
                product => product.sizes.includes(Number(selectedSize))
            );
        }

        // Colour
        const selectedColour = colourFilter.value;

        if (selectedColour !== "all") {
            filtered = filtered.filter(
                product => product.colours.includes(selectedColour)
            );
        }

        // Sorting
        switch (sortProducts.value) {
            case "price-low":
                filtered.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                filtered.sort((a, b) => b.price - a.price);
                break;

            case "name":
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;

            default:
                filtered.sort((a, b) => {
                    if (a.featured !== b.featured) {
                        return Number(b.featured) - Number(a.featured);
                    }

                    return a.id - b.id;
                });
        }

        return filtered;
    }

    // =====================================
    // 10. RENDER PRODUCTS
    // =====================================

    function renderProducts() {
        const filteredProducts = getFilteredProducts();

        productGrid.innerHTML = filteredProducts
            .map(createProductCard)
            .join("");

        productCount.textContent =
            `Showing ${filteredProducts.length} of ${products.length} products`;

        emptyProducts.hidden = filteredProducts.length !== 0;
        productGrid.hidden = filteredProducts.length === 0;
    }

    // =====================================
    // 11. CATEGORY FILTERS
    // =====================================

    function setCategory(category) {
        activeCategory = category;

        $$("#categoryFilters .filter-button").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === category
            );
        });

        renderProducts();
    }

    categoryFilters.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");

        if (!button) return;

        setCategory(button.dataset.category);
    });

    // Collection links
    $$("[data-category-link]").forEach(link => {
        link.addEventListener("click", () => {
            setCategory(link.dataset.categoryLink);
        });
    });

    // Footer category links
    $$("[data-footer-category]").forEach(link => {
        link.addEventListener("click", () => {
            setCategory(link.dataset.footerCategory);
        });
    });

    // =====================================
    // 12. SEARCH
    // =====================================

    searchToggle.addEventListener("click", () => {
        searchPanel.classList.toggle("open");

        if (searchPanel.classList.contains("open")) {
            setTimeout(() => siteSearch.focus(), 100);
        }
    });

    siteSearch.addEventListener("input", renderProducts);

    clearSearch.addEventListener("click", () => {
        siteSearch.value = "";
        renderProducts();
        siteSearch.focus();
    });

    // =====================================
    // 13. ADVANCED FILTERS
    // =====================================

    filterToggle.addEventListener("click", () => {
        advancedFilters.classList.toggle("open");
    });

    [priceFilter, sizeFilter, colourFilter, sortProducts].forEach(control => {
        control.addEventListener("change", renderProducts);
    });

    function resetAllFilters() {
        activeCategory = "All";

        siteSearch.value = "";
        priceFilter.value = "all";
        sizeFilter.value = "all";
        colourFilter.value = "all";
        sortProducts.value = "featured";

        setCategory("All");
        advancedFilters.classList.remove("open");
    }

    resetFilters.addEventListener("click", resetAllFilters);
    emptyReset.addEventListener("click", resetAllFilters);

    // =====================================
    // 14. PRODUCT MODAL
    // =====================================

    function openProductModal(productId) {
        const product = getProduct(productId);

        if (!product) return;

        activeProduct = product;

        modalProductImage.src = product.image;
        modalProductImage.alt = product.name;

        modalProductCategory.textContent = product.category;
        modalProductName.textContent = product.name;
        modalProductPrice.textContent = formatMoney(product.price);
        modalProductDescription.textContent = product.description;

        modalSize.innerHTML = `
            <option value="">Choose a size</option>
            ${product.sizes.map(size =>
                `<option value="${size}">${size}</option>`
            ).join("")}
        `;

        modalColour.innerHTML = `
            <option value="">Choose a colour</option>
            ${product.colours.map(colour =>
                `<option value="${escapeHTML(colour)}">${escapeHTML(colour)}</option>`
            ).join("")}
        `;

        modalStockNote.textContent =
            `Available sizes: ${product.sizes.join(", ")}`;

        modalBackdrop.classList.add("open");
        document.body.classList.add("no-scroll");

        modalSize.focus();
    }

    function closeProductModalWindow() {
        modalBackdrop.classList.remove("open");
        document.body.classList.remove("no-scroll");
        activeProduct = null;
    }

    closeProductModal.addEventListener("click", closeProductModalWindow);

    modalBackdrop.addEventListener("click", event => {
        if (event.target === modalBackdrop) {
            closeProductModalWindow();
        }
    });

    // Product action buttons
    productGrid.addEventListener("click", event => {
        const actionButton = event.target.closest("[data-action]");

        if (!actionButton) return;

        const product = getProduct(actionButton.dataset.id);

        if (!product) return;

        if (actionButton.dataset.action === "view") {
            openProductModal(product.id);
        }

        if (actionButton.dataset.action === "enquire") {
            enquireAboutProduct(product);
        }
    });

    // =====================================
    // 15. ADD TO CART
    // =====================================

    function addToCart(product, size, colour) {
        if (!product) return;

        const key = getCartKey(product.id, size, colour);

        const existingItem = cart.find(item => {
            return getCartKey(
                item.productId,
                item.size,
                item.colour
            ) === key;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                productId: product.id,
                size: Number(size),
                colour,
                quantity: 1
            });
        }

        saveCart();
        renderCart();

        showToast(`${product.name} added to your bag.`);
    }

    modalAddToCart.addEventListener("click", () => {
        if (!activeProduct) return;

        const selectedSize = modalSize.value;
        const selectedColour = modalColour.value;

        if (!selectedSize || !selectedColour) {
            showToast("Please select a size and colour.");
            return;
        }

        addToCart(activeProduct, selectedSize, selectedColour);
        closeProductModalWindow();
    });

    // =====================================
    // 16. CART TOTALS
    // =====================================

    function getCartSubtotal() {
        return cart.reduce((total, item) => {
            const product = getProduct(item.productId);

            if (!product) return total;

            return total + product.price * item.quantity;
        }, 0);
    }

    function getCartQuantity() {
        return cart.reduce((total, item) => {
            return total + item.quantity;
        }, 0);
    }

    // =====================================
    // 17. RENDER CART
    // =====================================

    function renderCart() {
        cartCount.textContent = getCartQuantity();

        const isEmpty = cart.length === 0;

        cartEmpty.hidden = !isEmpty;
        cartFooter.hidden = isEmpty;
        cartItemsElement.hidden = isEmpty;

        if (isEmpty) {
            cartItemsElement.innerHTML = "";
            cartSubtotal.textContent = formatMoney(0);
            return;
        }

        cartItemsElement.innerHTML = cart.map((item, index) => {
            const product = getProduct(item.productId);

            if (!product) return "";

            return `
                <div class="cart-item">

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                    >

                    <div class="cart-item-info">
                        <h3>${escapeHTML(product.name)}</h3>

                        <p>Size: ${item.size} · Colour: ${escapeHTML(item.colour)}</p>

                        <span class="cart-item-price">
                            ${formatMoney(product.price * item.quantity)}
                        </span>

                        <div class="cart-item-controls">
                            <button
                                class="quantity-button"
                                data-cart-action="decrease"
                                data-index="${index}"
                                aria-label="Decrease quantity"
                            >−</button>

                            <span class="quantity-number">${item.quantity}</span>

                            <button
                                class="quantity-button"
                                data-cart-action="increase"
                                data-index="${index}"
                                aria-label="Increase quantity"
                            >+</button>
                        </div>
                    </div>

                    <button
                        class="remove-item"
                        data-cart-action="remove"
                        data-index="${index}"
                        aria-label="Remove ${escapeHTML(product.name)}"
                        title="Remove item"
                    >×</button>

                </div>
            `;
        }).join("");

        cartSubtotal.textContent = formatMoney(getCartSubtotal());
    }

    // =====================================
    // 18. CART ITEM CONTROLS
    // =====================================

    cartItemsElement.addEventListener("click", event => {
        const button = event.target.closest("[data-cart-action]");

        if (!button) return;

        const index = Number(button.dataset.index);

        if (!cart[index]) return;

        const action = button.dataset.cartAction;

        if (action === "increase") {
            cart[index].quantity += 1;
        }

        if (action === "decrease") {
            cart[index].quantity -= 1;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        }

        if (action === "remove") {
            cart.splice(index, 1);
            showToast("Item removed from your bag.");
        }

        saveCart();
        renderCart();
    });

    // =====================================
    // 19. OPEN AND CLOSE CART
    // =====================================

    function openCart() {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");

        closeCart.focus();
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
    }

    cartToggle.addEventListener("click", openCart);
    closeCart.addEventListener("click", closeCartDrawer);
    cartOverlay.addEventListener("click", closeCartDrawer);

    continueShopping.addEventListener("click", closeCartDrawer);
    keepShopping.addEventListener("click", closeCartDrawer);

    // =====================================
    // 20. WHATSAPP PRODUCT ENQUIRY
    // =====================================

    function enquireAboutProduct(product) {
        const message = `
Hello ${BUSINESS.name},

I would like to make an enquiry about this product:

Product: ${product.name}
Category: ${product.category}
Price: ${formatMoney(product.price)}
Available sizes: ${product.sizes.join(", ")}
Available colours: ${product.colours.join(", ")}

Please confirm availability and provide further details.

Thank you.
        `.trim();

        openWhatsApp(message);
    }

    modalWhatsApp.addEventListener("click", () => {
        if (!activeProduct) return;

        const product = activeProduct;
        const selectedSize = modalSize.value || "Not selected";
        const selectedColour = modalColour.value || "Not selected";

        const message = `
Hello ${BUSINESS.name},

I am interested in this product:

Product: ${product.name}
Price: ${formatMoney(product.price)}
Size: ${selectedSize}
Colour: ${selectedColour}

Please confirm availability.

Thank you.
        `.trim();

        openWhatsApp(message);
    });

    // =====================================
    // 21. WHATSAPP CART CHECKOUT
    // =====================================

    function checkoutOnWhatsApp() {
        if (cart.length === 0) {
            showToast("Your shopping bag is empty.");
            return;
        }

        let orderMessage = `
Hello ${BUSINESS.name},

I would like to enquire about placing an order.

MY SELECTED ITEMS:
`;

        cart.forEach((item, index) => {
            const product = getProduct(item.productId);

            if (!product) return;

            orderMessage += `
${index + 1}. ${product.name}
   Size: ${item.size}
   Colour: ${item.colour}
   Quantity: ${item.quantity}
   Unit price: ${formatMoney(product.price)}
   Item total: ${formatMoney(product.price * item.quantity)}
`;
        });

        orderMessage += `
--------------------------------
ESTIMATED SUBTOTAL: ${formatMoney(getCartSubtotal())}

Please confirm product availability, delivery arrangements and the final payment details.

Thank you.
`;

        openWhatsApp(orderMessage.trim());
    }

    checkoutButton.addEventListener("click", checkoutOnWhatsApp);

    // =====================================
    // 22. MAIN WHATSAPP LINKS
    // =====================================

    const generalMessage = `
Hello ${BUSINESS.name},

I would like to make an enquiry about your footwear collection.

Please share more information about available products and ordering.

Thank you.
    `.trim();

    mainWhatsApp.addEventListener("click", event => {
        event.preventDefault();
        openWhatsApp(generalMessage);
    });

    footerWhatsApp.addEventListener("click", event => {
        event.preventDefault();
        openWhatsApp(generalMessage);
    });

    // =====================================
    // 23. MOBILE NAVIGATION
    // =====================================

    function closeMenu() {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });

    // =====================================
    // 24. NAVIGATION ACTIVE STATE
    // =====================================

    const pageSections = $$("main section[id]");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                $$(".nav-link").forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            });
        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        pageSections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // =====================================
    // 25. FOOTER YEAR
    // =====================================

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // =====================================
    // 26. KEYBOARD ACCESSIBILITY
    // =====================================

    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;

        closeCartDrawer();
        closeProductModalWindow();
        closeMenu();

        searchPanel.classList.remove("open");
    });

    // =====================================
    // 27. IMAGE FALLBACK
    // =====================================

    document.addEventListener("error", event => {
        if (event.target.tagName === "IMG") {
            event.target.style.backgroundColor = "#ebe5da";
            event.target.alt = "Product image currently unavailable";
        }
    }, true);

    // =====================================
    // 28. INITIALISE WEBSITE
    // =====================================

    renderProducts();
    renderCart();

    console.log("Sole District website initialised successfully.");

});
