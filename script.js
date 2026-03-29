// --- Mock Data (Indian Currency & Fast Commerce Pricing) ---
const MOCK_PRODUCTS = [
    { id: 1, name: "Fresh Robusta Bananas (500g)", price: 45, originalPrice: 60, category: "fruits", rating: 4.8, img: "https://images.unsplash.com/photo-1571501478200-84b8cb8510a7?auto=format&fit=crop&q=80&w=400", desc: "Sweet, perfectly ripe bananas. Great for smoothies or a quick snack." },
    { id: 2, name: "Avocado Hass - 1 pc", price: 120, originalPrice: 150, category: "vegetables", rating: 4.9, img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=400", desc: "Creamy, rich, and perfect for avocado toast or homemade guacamole." },
    { id: 3, name: "Amul Taaza Toned Milk 1L", price: 70, originalPrice: null, category: "dairy", rating: 4.7, img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=400", desc: "Fresh, pasteurized toned milk fortified with Vitamin A & D." },
    { id: 4, name: "Farm Fresh Brown Eggs (6 pcs)", price: 65, originalPrice: 80, category: "dairy", rating: 4.9, img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&q=80&w=400", desc: "Healthy brown eggs from free-roaming, pasture-raised hens." },
    { id: 5, name: "Britannia 100% Whole Wheat Bread", price: 50, originalPrice: null, category: "bakery", rating: 4.6, img: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=400", desc: "Soft and healthy whole wheat bread slice pack." },
    { id: 6, name: "Lay's Classic Salted Potato Chips", price: 20, originalPrice: null, category: "snacks", rating: 4.5, img: "https://images.unsplash.com/photo-1566478989037-e924e50cb792?auto=format&fit=crop&q=80&w=400", desc: "Crispy, salty, and perfectly fried potato chips." },
    { id: 7, name: "Coca-Cola Original Taste (750ml)", price: 40, originalPrice: 45, category: "beverages", rating: 4.7, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400", desc: "Refreshing classic cola. Serve chilled." },
    { id: 8, name: "Fresh Spinach (Palak) - 250g", price: 25, originalPrice: 35, category: "vegetables", rating: 4.8, img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=400", desc: "Fresh unwashed spinach leaves, sourced directly from local farms." },
    { id: 9, name: "Nescafe Classic Instant Coffee (50g)", price: 160, originalPrice: 170, category: "beverages", rating: 4.9, img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400", desc: "Rich and bold instant coffee for the perfect morning kick." },
    { id: 10, name: "Dettol Liquid Handwash (200ml)", price: 99, originalPrice: 115, category: "personal-care", rating: 4.6, img: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&q=80&w=400", desc: "10x better protection against everyday germs." },
    { id: 11, name: "Origami Kitchen Paper Towels (2 Rolls)", price: 120, originalPrice: 140, category: "household", rating: 4.8, img: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&q=80&w=400", desc: "Ultra-absorbent kitchen rolls. Tackles the toughest spills." },
    { id: 12, name: "Mahabaleshwar Strawberries (1 Box)", price: 180, originalPrice: 220, category: "fruits", rating: 4.9, img: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=400", desc: "Plump, juicy, and naturally sweet farm-fresh strawberries." }
];

const CATEGORIES = [
    { id: 'all', name: 'All Items', icon: '🛒' },
    { id: 'fruits', name: 'Fruits', icon: '🍎' },
    { id: 'vegetables', name: 'Vegetables', icon: '🥦' },
    { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛' },
    { id: 'bakery', name: 'Bakery', icon: '🍞' },
    { id: 'snacks', name: 'Snacks', icon: '🥨' },
    { id: 'beverages', name: 'Beverages', icon: '🥤' },
    { id: 'household', name: 'Household', icon: '🧻' },
    { id: 'personal-care', name: 'Personal Care', icon: '🧴' }
];

// --- App State ---
const state = {
    cart: JSON.parse(localStorage.getItem('freshflow_cart')) || [],
    currentCategory: 'all',
    searchQuery: '',
    discountPercent: 0
};

// --- Main App Logic ---
const app = {
    init() {
        this.detectLocation();
        this.renderCategories();
        this.renderProducts();
        this.updateCartUI();
        this.setupSearch();
    },

    // --- Geolocation ---
    detectLocation() {
        const locText = document.getElementById('location-text');
        locText.innerHTML = 'Detecting location... <span class="loader"></span>';

        const fallbackLocation = "Hyderabad, TS"; // Default fallback

        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                try {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    // OpenStreetMap Reverse Geocoding API (Free, no key needed)
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                    const data = await response.json();

                    const city = data.address.city || data.address.town || data.address.state_district || 'India';
                    const area = data.address.suburb || data.address.neighbourhood || '';

                    const locationString = area ? `${area}, ${city}` : city;
                    locText.innerHTML = `Delivering to <strong>${locationString}</strong>`;
                } catch (error) {
                    console.error("Geocoding failed, using fallback.");
                    locText.innerHTML = `Delivering to <strong>${fallbackLocation}</strong>`;
                }
            }, (error) => {
                console.warn("Location permission denied or unavailable.");
                locText.innerHTML = `Delivering to <strong>${fallbackLocation}</strong>`;
            });
        } else {
            locText.innerHTML = `Delivering to <strong>${fallbackLocation}</strong>`;
        }
    },

    // --- Navigation & Views ---
    switchView(viewId) {
        document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
        document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));

        const target = document.getElementById(`view-${viewId}`);
        target.classList.remove('hidden');
        setTimeout(() => target.classList.add('active'), 10);

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (viewId === 'checkout') this.renderCheckout();
    },

    // --- Rendering ---
    renderCategories() {
        const container = document.getElementById('category-list');
        container.innerHTML = CATEGORIES.map(cat => `
            <div class="category-chip ${state.currentCategory === cat.id ? 'active' : ''}" 
                 onclick="app.filterCategory('${cat.id}')">
                ${cat.icon} ${cat.name}
            </div>
        `).join('');
    },

    filterCategory(categoryId) {
        state.currentCategory = categoryId;
        this.renderCategories();

        const catName = CATEGORIES.find(c => c.id === categoryId).name;
        document.getElementById('current-category-title').textContent = state.searchQuery ? `Search Results` : catName;

        this.renderProducts();
    },

    setupSearch() {
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value.toLowerCase();
            this.renderProducts();
            document.getElementById('current-category-title').textContent = state.searchQuery ? `Search Results` : 'Bestsellers';
        });
    },

    renderProducts() {
        const container = document.getElementById('product-grid');
        let filtered = MOCK_PRODUCTS;

        if (state.currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === state.currentCategory);
        }

        if (state.searchQuery) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(state.searchQuery));
        }

        if (filtered.length === 0) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">No products found. Try adjusting your search.</div>`;
            return;
        }

        container.innerHTML = filtered.map(product => {
            const cartItem = state.cart.find(item => item.id === product.id);
            const qty = cartItem ? cartItem.qty : 0;
            const discountBadge = product.originalPrice ? `<span class="discount-badge">${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>` : '';

            return `
                <div class="product-card" onclick="app.openProductModal(${product.id}, event)">
                    ${discountBadge}
                    <img src="${product.img}" alt="${product.name}" class="product-image" loading="lazy">
                    <div class="product-meta">
                        <span class="rating">★ ${product.rating}</span>
                        <span>1 unit</span>
                    </div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-bottom">
                        <div class="price-box">
                            <span class="price">₹${product.price}</span>
                            ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                        </div>
                        <div class="action-area" onclick="event.stopPropagation()">
                            ${qty > 0
                    ? `<div class="qty-controls">
                                     <button class="qty-btn" onclick="app.updateQty(${product.id}, -1)">-</button>
                                     <span class="qty-val">${qty}</span>
                                     <button class="qty-btn" onclick="app.updateQty(${product.id}, 1)">+</button>
                                   </div>`
                    : `<button class="btn-primary" onclick="app.updateQty(${product.id}, 1)">Add</button>`
                }
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    // --- Modal Logic ---
    openProductModal(id, event) {
        if (event) event.stopPropagation();
        const product = MOCK_PRODUCTS.find(p => p.id === id);
        const cartItem = state.cart.find(item => item.id === product.id);
        const qty = cartItem ? cartItem.qty : 0;

        const modalContent = `
            <div class="modal-img-container">
                <img src="${product.img}" alt="${product.name}" class="modal-img">
            </div>
            <div class="modal-info">
                <button class="modal-close" onclick="app.closeProductModal(event)">✕</button>
                <div class="modal-category">${product.category.replace('-', ' ')}</div>
                <h2 class="modal-title">${product.name}</h2>
                <div class="rating" style="margin-bottom: 16px; font-size: 1.1rem;">★ ${product.rating} (124 reviews)</div>
                <p class="modal-desc">${product.desc}</p>
                <div class="modal-price-area">
                    <span class="modal-price">₹${product.price}</span>
                    ${product.originalPrice ? `<span class="modal-original">₹${product.originalPrice}</span>` : ''}
                </div>
                <div class="modal-actions" id="modal-actions-area">
                    ${qty > 0
                ? `<div class="qty-controls" style="flex:1; justify-content:space-between;">
                             <button class="qty-btn" onclick="app.updateQty(${product.id}, -1, true)">-</button>
                             <span class="qty-val">${qty} in Cart</span>
                             <button class="qty-btn" onclick="app.updateQty(${product.id}, 1, true)">+</button>
                           </div>`
                : `<button class="btn-primary btn-block btn-large" onclick="app.updateQty(${product.id}, 1, true)">Add to Cart</button>`
            }
                </div>
            </div>
        `;

        document.getElementById('product-modal').innerHTML = modalContent;
        document.getElementById('product-modal-overlay').classList.add('active');
    },

    closeProductModal(e) {
        if (e && e.target.id !== 'product-modal-overlay' && !e.target.classList.contains('modal-close')) return;
        document.getElementById('product-modal-overlay').classList.remove('active');
    },

    // --- Cart Logic ---
    updateQty(productId, change, fromModal = false) {
        const product = MOCK_PRODUCTS.find(p => p.id === productId);
        let cartItem = state.cart.find(item => item.id === productId);

        if (cartItem) {
            cartItem.qty += change;
            if (cartItem.qty <= 0) {
                state.cart = state.cart.filter(item => item.id !== productId);
            }
        } else if (change > 0) {
            state.cart.push({ ...product, qty: 1 });
        }

        this.saveCart();
        this.renderProducts();
        this.updateCartUI();
        if (fromModal) this.openProductModal(productId);

        const cartIcon = document.querySelector('.cart-btn');
        cartIcon.style.transform = 'scale(1.1)';
        setTimeout(() => cartIcon.style.transform = 'scale(1)', 200);
    },

    saveCart() {
        localStorage.setItem('freshflow_cart', JSON.stringify(state.cart));
    },

    toggleCart() {
        const overlay = document.getElementById('cart-overlay');
        const drawer = document.getElementById('cart-drawer');
        overlay.classList.toggle('active');
        drawer.classList.toggle('active');
    },

    applyCoupon() {
        const code = document.getElementById('coupon-input').value.trim().toUpperCase();
        if (code === 'FRESH10') {
            state.discountPercent = 10;
            alert('10% Discount Applied!');
        } else {
            state.discountPercent = 0;
            alert('Invalid or expired coupon.');
        }
        this.updateCartUI();
    },

    calculateTotals() {
        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const discount = subtotal * (state.discountPercent / 100);
        const delivery = subtotal > 0 && subtotal < 299 ? 35 : 0; // Free delivery over ₹299
        const handlingFee = subtotal > 0 ? 5 : 0; // Small standard handling fee typical in Indian quick commerce
        const total = subtotal - discount + delivery + handlingFee;

        return { subtotal, discount, delivery, handlingFee, total };
    },

    updateCartUI() {
        const totals = this.calculateTotals();
        const count = state.cart.reduce((sum, item) => sum + item.qty, 0);

        // Update Nav
        document.getElementById('cart-badge').textContent = count;
        document.getElementById('nav-cart-total').textContent = `₹${Math.round(totals.subtotal)}`;

        // Update Drawer Items
        const itemsContainer = document.getElementById('cart-items');
        if (state.cart.length === 0) {
            itemsContainer.innerHTML = `<div class="empty-cart">
                <div style="font-size: 3rem; margin-bottom: 16px;">🛒</div>
                <p>Your cart is empty.</p>
                <button class="btn-primary" style="margin-top:16px" onclick="app.toggleCart()">Start Shopping</button>
            </div>`;
        } else {
            itemsContainer.innerHTML = state.cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">₹${item.price * item.qty}</div>
                        <div class="qty-controls" style="display:inline-flex;">
                            <button class="qty-btn" onclick="app.updateQty(${item.id}, -1)">-</button>
                            <span class="qty-val">${item.qty}</span>
                            <button class="qty-btn" onclick="app.updateQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Update Summary
        const summaryHTML = `
            <div class="cart-summary-row"><span>Item Total</span><span>₹${Math.round(totals.subtotal)}</span></div>
            ${state.discountPercent > 0 ? `<div class="cart-summary-row" style="color:var(--success)"><span>Discount (${state.discountPercent}%)</span><span>-₹${Math.round(totals.discount)}</span></div>` : ''}
            <div class="cart-summary-row"><span>Delivery Fee</span><span>${totals.delivery === 0 ? '<span style="color:var(--success)">Free</span>' : `₹${totals.delivery}`}</span></div>
            <div class="cart-summary-row"><span>Handling Fee</span><span>₹${totals.handlingFee}</span></div>
            <div class="cart-summary-row total"><span>Grand Total</span><span>₹${Math.round(totals.total)}</span></div>
        `;

        document.getElementById('cart-summary').innerHTML = summaryHTML;

        // Disable checkout if empty
        const checkoutBtn = document.querySelector('.btn-checkout');
        if (checkoutBtn) {
            checkoutBtn.disabled = state.cart.length === 0;
            checkoutBtn.style.opacity = state.cart.length === 0 ? '0.5' : '1';
        }
    },

    // --- Checkout Logic ---
    goToCheckout() {
        if (state.cart.length === 0) return;
        this.toggleCart();
        this.switchView('checkout');
    },

    renderCheckout() {
        const itemsHTML = state.cart.map(item => `
            <div class="checkout-item">
                <span>${item.qty}x ${item.name}</span>
                <strong>₹${item.price * item.qty}</strong>
            </div>
        `).join('');

        document.getElementById('checkout-items-list').innerHTML = itemsHTML;
        document.querySelector('.checkout-summary-totals').innerHTML = document.getElementById('cart-summary').innerHTML;
    },

    placeOrder(e) {
        e.preventDefault();

        const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
        document.getElementById('order-id-display').textContent = orderId;

        // Clear Cart
        state.cart = [];
        state.discountPercent = 0;
        this.saveCart();
        this.updateCartUI();
        this.renderProducts();

        // Show success screen
        this.switchView('success');
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});