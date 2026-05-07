const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Split index into parts
const headNavEnd = indexHtml.indexOf('    <!-- Hero Section -->');
const headNav = indexHtml.substring(0, headNavEnd);

const footerStart = indexHtml.indexOf('    <!-- Footer -->');
const footerAndModals = indexHtml.substring(footerStart);

const shopContent = `
    <!-- Shop Section -->
    <section class="shop" id="shop" style="padding-top: 120px; min-height: 80vh;">
        <div class="container">
            <div class="section-header">
                <h2>Shop The Look</h2>
            </div>
            <div class="shop-controls">
                <div class="filters" id="filters">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="rings">Rings</button>
                    <button class="filter-btn" data-filter="earrings">Earrings</button>
                    <button class="filter-btn" data-filter="necklaces">Necklaces</button>
                    <button class="filter-btn" data-filter="bracelets">Bracelets</button>
                </div>
                <div class="sort">
                    <select id="sort-select">
                        <option value="default">Sort by</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>
                </div>
            </div>
            <div class="product-grid" id="product-grid">
                <!-- Products injected via JS -->
            </div>
        </div>
    </section>
`;

const collectionContent = `
    <!-- Collections Section -->
    <section class="collections" id="collections" style="padding-top: 120px; min-height: 80vh;">
        <div class="container">
            <div class="section-header">
                <h2>Our Collections</h2>
                <p>Curated pieces to match your every mood.</p>
            </div>
            <div class="collections-grid">
                <div class="collection-card" data-category="rings">
                    <img src="https://images.unsplash.com/photo-1605100804763-247f66126e28?auto=format&fit=crop&w=600&q=80" alt="Rings">
                    <div class="collection-info">
                        <h3>Rings</h3>
                    </div>
                </div>
                <div class="collection-card" data-category="earrings">
                    <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80" alt="Earrings">
                    <div class="collection-info">
                        <h3>Earrings</h3>
                    </div>
                </div>
                <div class="collection-card" data-category="necklaces">
                    <img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80" alt="Necklaces">
                    <div class="collection-info">
                        <h3>Necklaces</h3>
                    </div>
                </div>
                <div class="collection-card" data-category="bracelets">
                    <img src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=600&q=80" alt="Bracelets">
                    <div class="collection-info">
                        <h3>Bracelets</h3>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;

const contactContent = `
    <section class="contact" style="padding-top: 120px; min-height: 80vh;">
        <div class="container">
            <div class="section-header">
                <h2>Contact Us</h2>
                <p>We'd love to hear from you.</p>
            </div>
            <div style="max-width: 600px; margin: 0 auto; background: var(--color-white); padding: 30px; border-radius: var(--radius-md); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);">
                <form id="contact-form">
                    <div class="form-group">
                        <label>Name</label>
                        <input type="text" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" required>
                    </div>
                    <div class="form-group">
                        <label>Message</label>
                        <textarea rows="5" style="width: 100%; padding: 10px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-family: var(--font-body); outline: none;" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Send Message</button>
                </form>
            </div>
        </div>
    </section>
`;

const productContent = `
    <section class="product-page" style="padding-top: 120px; min-height: 80vh;">
        <div class="container" id="single-product-container">
            <p>Loading product...</p>
        </div>
    </section>
`;

fs.writeFileSync('shop.html', headNav + shopContent + footerAndModals);
fs.writeFileSync('collection.html', headNav + collectionContent + footerAndModals);
fs.writeFileSync('contact.html', headNav + contactContent + footerAndModals);
fs.writeFileSync('product.html', headNav + productContent + footerAndModals);

console.log("Generated HTML files.");
