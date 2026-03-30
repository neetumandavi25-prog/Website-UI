// Product Data with Real Images
const products = [
    { id: 1, name: "Fresh Apples", weight: "1 kg", price: 180, originalPrice: 220, category: "fruits", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop" },
    { id: 2, name: "Organic Bananas", weight: "1 dozen", price: 60, originalPrice: 75, category: "fruits", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop" },
    { id: 3, name: "Fresh Oranges", weight: "1 kg", price: 120, originalPrice: 150, category: "fruits", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=300&fit=crop" },
    { id: 4, name: "Grapes", weight: "500 g", price: 150, originalPrice: 180, category: "fruits", image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300&h=300&fit=crop" },
    { id: 5, name: "Strawberries", weight: "250 g", price: 200, originalPrice: 250, category: "fruits", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=300&fit=crop" },
    { id: 6, name: "Mangoes", weight: "1 kg", price: 250, originalPrice: 300, category: "fruits", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&h=300&fit=crop" },
    { id: 7, name: "Pineapple", weight: "1 pc", price: 80, originalPrice: 100, category: "fruits", image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=300&h=300&fit=crop" },
    { id: 8, name: "Watermelon", weight: "1 pc", price: 120, originalPrice: 150, category: "fruits", image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=300&h=300&fit=crop" },
    { id: 9, name: "Fresh Tomatoes", weight: "1 kg", price: 40, originalPrice: 50, category: "vegetables", image: "https://images.unsplash.com/photo-1546470427-227c7369a9b8?w=300&h=300&fit=crop" },
    { id: 10, name: "Onions", weight: "1 kg", price: 35, originalPrice: 45, category: "vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82ber7a1?w=300&h=300&fit=crop" },
    { id: 11, name: "Potatoes", weight: "1 kg", price: 30, originalPrice: 40, category: "vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82ber7a1?w=300&h=300&fit=crop" },
    { id: 12, name: "Fresh Carrots", weight: "500 g", price: 45, originalPrice: 60, category: "vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop" },
    { id: 13, name: "Broccoli", weight: "250 g", price: 80, originalPrice: 100, category: "vegetables", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&h=300&fit=crop" },
    { id: 14, name: "Cauliflower", weight: "1 pc", price: 40, originalPrice: 50, category: "vegetables", image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=300&h=300&fit=crop" },
    { id: 15, name: "Spinach", weight: "250 g", price: 30, originalPrice: 40, category: "vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop" },
    { id: 16, name: "Cucumber", weight: "500 g", price: 25, originalPrice: 35, category: "vegetables", image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=300&h=300&fit=crop" },
    { id: 17, name: "Fresh Milk", weight: "1 L", price: 60, originalPrice: 70, category: "dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop" },
    { id: 18, name: "Greek Yogurt", weight: "400 g", price: 120, originalPrice: 150, category: "dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop" },
    { id: 19, name: "Cheese Slices", weight: "200 g", price: 180, originalPrice: 220, category: "dairy", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop" },
    { id: 20, name: "Butter", weight: "100 g", price: 55, originalPrice: 65, category: "dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop" },
    { id: 21, name: "Eggs", weight: "12 pcs", price: 90, originalPrice: 110, category: "dairy", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop" },
    { id: 22, name: "Paneer", weight: "200 g", price: 150, originalPrice: 180, category: "dairy", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop" },
    { id: 23, name: "Curd", weight: "400 g", price: 50, originalPrice: 60, category: "dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop" },
    { id: 24, name: "Potato Chips", weight: "150 g", price: 50, originalPrice: 60, category: "snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop" },
    { id: 25, name: "Chocolate Cookies", weight: "200 g", price: 120, originalPrice: 150, category: "snacks", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=300&fit=crop" },
    { id: 26, name: "Popcorn", weight: "100 g", price: 80, originalPrice: 100, category: "snacks", image: "https://images.unsplash.com/photo-1585238341710-4d3ff484184d?w=300&h=300&fit=crop" },
    { id: 27, name: "Nachos", weight: "150 g", price: 90, originalPrice: 110, category: "snacks", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop" },
    { id: 28, name: "Ice Cream", weight: "500 ml", price: 180, originalPrice: 220, category: "snacks", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300&h=300&fit=crop" },
    { id: 29, name: "Chocolate Bar", weight: "100 g", price: 100, originalPrice: 120, category: "snacks", image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=300&h=300&fit=crop" },
    { id: 30, name: "Biscuits", weight: "200 g", price: 60, originalPrice: 75, category: "snacks", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop" },
    { id: 31, name: "Orange Juice", weight: "1 L", price: 120, originalPrice: 150, category: "beverages", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=300&fit=crop" },
    { id: 32, name: "Apple Juice", weight: "1 L", price: 130, originalPrice: 160, category: "beverages", image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=300&h=300&fit=crop" },
    { id: 33, name: "Green Tea", weight: "25 bags", price: 150, originalPrice: 180, category: "beverages", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop" },
    { id: 34, name: "Coffee", weight: "200 g", price: 250, originalPrice: 300, category: "beverages", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop" },
    { id: 35, name: "Bread", weight: "400 g", price: 45, originalPrice: 55, category: "bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop" },
    { id: 36, name: "Croissant", weight: "4 pcs", price: 120, originalPrice: 150, category: "bakery", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop" },
    { id: 37, name: "Muffins", weight: "6 pcs", price: 150, originalPrice: 180, category: "bakery", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300&h=300&fit=crop" },
    { id: 38, name: "Shampoo", weight: "200 ml", price: 180, originalPrice: 220, category: "personal-care", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=300&h=300&fit=crop" },
    { id: 39, name: "Soap", weight: "100 g", price: 40, originalPrice: 50, category: "personal-care", image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=300&h=300&fit=crop" },
    { id: 40, name: "Toothpaste", weight: "100 g", price: 60, originalPrice: 75, category: "personal-care", image: "https://images.unsplash.com/photo-1559674398-e31d0f3f7e0a?w=300&h=300&fit=crop" }
];

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryNavItems = document.querySelectorAll('.category-nav-item');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

// Render Products
function renderProducts(productsToRender) {
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #666;">No products found</p>';
        return;
    }

    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-weight">${product.weight}</div>
                <div class="product-price">
                    ₹${product.price}
                    <span class="original-price">₹${product.originalPrice}</span>
                </div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');

    // Add event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.dataset.productId);
            addToCart(productId);
        });
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart sidebar toggle
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const category = e.target.dataset.category;
            filterProducts(category);
        });
    });

    // Category navigation items
    categoryNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            categoryNavItems.forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');
            const category = e.currentTarget.dataset.category;
            filterProducts(category);
            
            // Also update filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            const matchingBtn = document.querySelector(`.filter-btn[data-category="${category}"]`);
            if (matchingBtn) {
                matchingBtn.classList.add('active');
            }
        });
    });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    });

    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert(`Thank you for your order! Total: ₹${calculateTotal()}`);
        cart = [];
        updateCart();
        closeCartSidebar();
    });

    // Login button
    document.querySelector('.login-btn').addEventListener('click', () => {
        alert('Login functionality would be implemented here!');
    });

    // Shop Now button
    document.querySelector('.shop-now-btn').addEventListener('click', () => {
        document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Promo banners click
    document.querySelectorAll('.promo-banner').forEach(banner => {
        banner.addEventListener('click', () => {
            document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Filter Products
function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filteredProducts = products.filter(product => product.category === category);
        renderProducts(filteredProducts);
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showAddedFeedback(productId);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update Cart UI
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart total
    const total = calculateTotal();
    cartTotal.textContent = `₹${total}`;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 40px; color: #666;">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-weight">${item.weight}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
}

// Calculate Total
function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Show Added Feedback
function showAddedFeedback(productId) {
    const btn = document.querySelector(`.add-to-cart-btn[data-product-id="${productId}"]`);
    if (btn) {
        btn.classList.add('added');
        btn.innerHTML = '<i class="fas fa-check"></i> Added';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
        }, 1500);
    }
}

// Open Cart
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart
function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}
