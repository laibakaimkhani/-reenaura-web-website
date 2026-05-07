document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    if(window.lucide) lucide.createIcons();

    // DOM Elements
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileLinks = document.getElementById('mobile-links');

    // --- Navigation & Scroll ---
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileLinks.classList.toggle('active');
        });
    }

    // --- Shop Page Logic ---
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const sortSelect = document.getElementById('sort-select');
        
        // Check URL for category
        const urlParams = new URLSearchParams(window.location.search);
        let currentCategory = urlParams.get('category') || 'all';

        // Set initial active button
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === currentCategory) {
                btn.classList.add('active');
            }
        });

        // Initial render
        filterProducts(currentCategory, sortSelect ? sortSelect.value : 'default');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentCategory = e.target.getAttribute('data-filter');
                filterProducts(currentCategory, sortSelect ? sortSelect.value : 'default');
            });
        });

        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                filterProducts(currentCategory, e.target.value);
            });
        }

        function filterProducts(category, sortType) {
            let filtered = category === 'all' 
                ? [...products] 
                : products.filter(p => p.category === category);

            if (sortType === 'price-low') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortType === 'price-high') {
                filtered.sort((a, b) => b.price - a.price);
            }

            renderProducts(filtered);
        }

        function renderProducts(productsToRender) {
            productGrid.innerHTML = '';
            
            if (productsToRender.length === 0) {
                productGrid.innerHTML = '<p>No products found.</p>';
                return;
            }

            productsToRender.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="product-image" onclick="window.location.href='product.html?id=${product.id}'">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <div class="product-details">
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <button class="btn add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                `;
                productGrid.appendChild(card);
            });
        }
    }

    // --- Collections Page / Section Logic ---
    const collectionCards = document.querySelectorAll('.collection-card');
    collectionCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            window.location.href = `shop.html?category=${category}`;
        });
    });

    // --- Single Product Page Logic ---
    const singleProductContainer = document.getElementById('single-product-container');
    if (singleProductContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        
        const product = products.find(p => p.id === productId);

        if (!product) {
            singleProductContainer.innerHTML = '<h2>Product not found</h2><a href="shop.html" class="btn btn-primary" style="margin-top:20px;">Back to Shop</a>';
        } else {
            let sizeHtml = '';
            if (product.category === 'rings') {
                sizeHtml = `
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label for="product-size" style="display:block; margin-bottom: 5px; font-weight: 500;">Select Ring Size</label>
                        <select id="product-size" style="padding: 10px; width: 100%; max-width: 200px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-family: var(--font-body); outline: none;">
                            <option value="5">Size 5</option>
                            <option value="6">Size 6</option>
                            <option value="7" selected>Size 7</option>
                            <option value="8">Size 8</option>
                            <option value="9">Size 9</option>
                        </select>
                    </div>
                `;
            }

            singleProductContainer.innerHTML = `
                <div class="modal-grid" style="align-items: start; max-width: 900px; margin: 0 auto; background: var(--color-white); padding: 40px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm);">
                    <div class="modal-image">
                        <img src="${product.image}" alt="${product.name}" style="border-radius: var(--radius-md); box-shadow: var(--shadow-sm); width: 100%;">
                    </div>
                    <div class="modal-info">
                        <h1 style="font-size: 2.5rem; margin-bottom: 10px;">${product.name}</h1>
                        <div class="modal-price" style="font-size: 1.5rem; margin-bottom: 20px; color: var(--color-primary); font-weight: 600;">$${product.price.toFixed(2)}</div>
                        <p class="modal-desc" style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 30px; color: var(--color-text-light);">${product.description}</p>
                        
                        ${sizeHtml}

                        <div class="quantity-control" style="margin-top: 20px; margin-bottom: 30px;">
                            <button class="qty-btn" onclick="updateProductPageQty(-1)">-</button>
                            <input type="number" id="product-page-qty" class="qty-input" value="1" min="1" readonly>
                            <button class="qty-btn" onclick="updateProductPageQty(1)">+</button>
                        </div>
                        <button class="btn btn-primary btn-block" style="font-size: 1.1rem; padding: 15px;" onclick="addFromProductPage(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `;
        }
    }

    window.updateProductPageQty = function(change) {
        const input = document.getElementById('product-page-qty');
        if(!input) return;
        let val = parseInt(input.value) + change;
        if (val < 1) val = 1;
        input.value = val;
    };

    window.addFromProductPage = function(id) {
        const qty = parseInt(document.getElementById('product-page-qty').value);
        let size = null;
        const sizeSelect = document.getElementById('product-size');
        if (sizeSelect) {
            size = sizeSelect.value;
        }
        addToCart(id, qty, size);
    };

    // --- Contact Form ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // --- Newsletter Form ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thanks for subscribing!');
            newsletterForm.reset();
        });
    }
});
