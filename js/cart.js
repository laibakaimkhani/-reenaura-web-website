document.addEventListener('DOMContentLoaded', () => {
    // Cart State
    let cart = JSON.parse(localStorage.getItem('reenaura_cart')) || [];

    // DOM Elements
    const cartToggle = document.getElementById('cart-toggle');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Checkout Elements
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutItemsContainer = document.getElementById('checkout-items');
    const checkoutTotalPrice = document.getElementById('checkout-total-price');
    const successModal = document.getElementById('success-modal');
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');

    // Initial Render
    updateCartUI();

    // --- Cart Sidebar Toggle ---
    function openCart() {
        if(cartOverlay) cartOverlay.classList.add('active');
        if(cartSidebar) cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        if(cartOverlay) cartOverlay.classList.remove('active');
        if(cartSidebar) cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }

    if(cartToggle) cartToggle.addEventListener('click', openCart);
    if(closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if(cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // --- Cart Functions ---
    window.addToCart = function(productId, quantity = 1, size = null) {
        // Find product
        const product = products.find(p => p.id === productId);
        if (!product) return;

        // Default size for rings if added from shop page (where size isn't selected)
        if (!size && product.category === 'rings') {
            size = '7'; // Default size
        }

        // Unique ID for cart item based on product + size
        const cartItemId = size ? `${productId}-${size}` : `${productId}`;
        const existingItem = cart.find(item => item.cartItemId === cartItemId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                ...product,
                quantity: quantity,
                size: size,
                cartItemId: cartItemId
            });
        }

        saveCart();
        updateCartUI();
        openCart(); // Show cart when item added
    };

    window.removeFromCart = function(cartItemId) {
        cart = cart.filter(item => item.cartItemId !== cartItemId);
        saveCart();
        updateCartUI();
    };

    function saveCart() {
        localStorage.setItem('reenaura_cart', JSON.stringify(cart));
    }

    function updateCartUI() {
        if (!cartCount || !cartItemsContainer || !cartTotalPrice) return;

        // Update Count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;

        // Render Items
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty.</div>';
            if(checkoutBtn) {
                checkoutBtn.disabled = true;
                checkoutBtn.style.opacity = '0.5';
                checkoutBtn.style.cursor = 'not-allowed';
            }
        } else {
            if(checkoutBtn) {
                checkoutBtn.disabled = false;
                checkoutBtn.style.opacity = '1';
                checkoutBtn.style.cursor = 'pointer';
            }

            cart.forEach(item => {
                total += item.price * item.quantity;
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                
                let sizeDisplay = item.size ? `<div style="font-size: 0.8rem; color: var(--color-text-light); margin-bottom: 5px;">Size: ${item.size}</div>` : '';

                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        ${sizeDisplay}
                        <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                        <button class="remove-item" onclick="removeFromCart('${item.cartItemId}')">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
        }

        // Update Total
        cartTotalPrice.textContent = `$${total.toFixed(2)}`;
        
        // Re-init lucide icons if any new ones were added
        if(window.lucide) lucide.createIcons();
    }

    // --- Checkout Flow ---
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            
            closeCart();
            renderCheckoutSummary();
            if(checkoutModal) {
                checkoutModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    function renderCheckoutSummary() {
        if(!checkoutItemsContainer || !checkoutTotalPrice) return;
        checkoutItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            const row = document.createElement('div');
            row.style.display = 'flex';
            row.style.justifyContent = 'space-between';
            row.style.marginBottom = '10px';
            row.style.fontSize = '0.9rem';
            
            let nameDisplay = item.size ? `${item.name} (Size: ${item.size})` : item.name;
            
            row.innerHTML = `
                <span>${item.quantity}x ${nameDisplay}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            `;
            checkoutItemsContainer.appendChild(row);
        });

        checkoutTotalPrice.textContent = `$${total.toFixed(2)}`;
    }

    // Toggle Card Details
    if (paymentRadios) {
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if(!cardDetails) return;
                if (e.target.value === 'card') {
                    cardDetails.classList.remove('hidden');
                    // Add required attributes
                    cardDetails.querySelectorAll('input').forEach(input => input.required = true);
                } else {
                    cardDetails.classList.add('hidden');
                    // Remove required attributes
                    cardDetails.querySelectorAll('input').forEach(input => input.required = false);
                }
            });
        });
    }

    // Handle form submission
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulate processing
            const btn = checkoutForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                // Clear cart
                cart = [];
                saveCart();
                updateCartUI();
                
                // Close checkout, open success
                if(checkoutModal) checkoutModal.classList.remove('active');
                if(successModal) successModal.classList.add('active');
                
                // Reset form
                checkoutForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                if(cardDetails) cardDetails.classList.add('hidden');
                
            }, 1500);
        });
    }

    // Close success modal
    const closeSuccessBtn = document.querySelector('.close-success');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            if(successModal) successModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});
