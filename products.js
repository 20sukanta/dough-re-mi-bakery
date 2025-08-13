document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const productGrid = document.querySelector('.product-grid');
    const cartIcon = document.querySelector('.cart-icon');
    const cartCountElement = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModalBtn = cartModal.querySelector('.close-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const profileIcon = document.getElementById('profile-icon');
    const profileModal = document.getElementById('profile-modal');
    const closeProfileModalBtn = profileModal.querySelector('.profile-close-btn');
    const logoutBtn = document.getElementById('logout-btn');

    // --- State ---
    let cart = []; // Will now store { id, name, price, quantity }
    let loggedInUser = null;

    // --- Functions ---
    const setupUserProfile = () => {
        // Retrieve the user's object from localStorage
        const userJSON = localStorage.getItem('loggedInUser');
        if (userJSON) {
            loggedInUser = JSON.parse(userJSON);
            // Get the first letter and display it
            const initial = loggedInUser.name.charAt(0).toUpperCase();
            profileIcon.textContent = initial;
        } else {
            // If no user is logged in, redirect to login page to protect this page
            window.location.href = 'login.html';
        }
    };

    const populateProfileModal = () => {
        if (loggedInUser) {
            document.getElementById('profile-name').textContent = loggedInUser.name;
            document.getElementById('profile-email').textContent = loggedInUser.email;
            document.getElementById('profile-mobile').textContent = loggedInUser.mobile;
            document.getElementById('profile-address').textContent = loggedInUser.address;
        }
    };

    const toggleProfileModal = () => {
        if (profileModal.style.display === 'flex') {
            profileModal.style.display = 'none';
        } else {
            populateProfileModal();
            profileModal.style.display = 'flex';
        }
    };

    const logout = () => {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'login.html';
    };

    const updateCart = () => {
        // Update cart count (total quantity of items)
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;

        // Render cart items in modal
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-details">
                        <p><strong>${item.name}</strong></p>
                        <p>₹${item.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" data-action="increase">+</button>
                        <button class="remove-item-btn" data-action="remove">&times;</button>
                    </div>
                </div>
            `).join('');
        }

        // Update total price
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.textContent = total.toFixed(2);

        // Enable or disable checkout button
        checkoutBtn.disabled = cart.length === 0;
    };

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
    };

    const handleCartActions = (e) => {
        const target = e.target;
        if (!target.matches('.quantity-btn, .remove-item-btn')) return;

        const cartItemElement = target.closest('.cart-item');
        const productId = cartItemElement.dataset.id;
        const action = target.dataset.action;

        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex === -1) return;

        if (action === 'increase') {
            cart[itemIndex].quantity++;
        } else if (action === 'decrease') {
            cart[itemIndex].quantity--;
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1); // Remove if quantity is 0 or less
            }
        } else if (action === 'remove') {
            cart.splice(itemIndex, 1);
        }
        
        updateCart();
    };

    const toggleCartModal = () => {
        cartModal.style.display = cartModal.style.display === 'flex' ? 'none' : 'flex';
    };

    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-buy-now')) {
            const card = e.target.closest('.product-card');
            const product = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: parseFloat(card.dataset.price)
            };
            addToCart(product);
            e.target.textContent = 'Added ✓';
            setTimeout(() => { e.target.textContent = 'Buy Now'; }, 1500);
        }
    });

    cartItemsContainer.addEventListener('click', handleCartActions);

    cartIcon.addEventListener('click', toggleCartModal);
    closeCartModalBtn.addEventListener('click', toggleCartModal);

    profileIcon.addEventListener('click', toggleProfileModal);
    closeProfileModalBtn.addEventListener('click', toggleProfileModal);
    logoutBtn.addEventListener('click', logout);

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) toggleCartModal();
        if (e.target === profileModal) toggleProfileModal();
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            // Save cart and total to localStorage before redirecting
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            localStorage.setItem('cart', JSON.stringify(cart));
            localStorage.setItem('cartTotal', total);

            window.location.href = 'page3.html';
        }
    });

    // Initialize the user profile icon on page load
    setupUserProfile();
});