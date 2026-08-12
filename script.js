(function() {
        const products = [
            { id: 1, name: "Cold Brew Blend", desc: "Smooth and refreshing, specially crafted for cold brewing.", price: 13.99,
                image: "https://images.unsplash.com/photo-1517701550927-3b5663d36f0b?w=400&h=300&fit=crop", category: "cold" },
            { id: 2, name: "Caramel Macchiato", desc: "Smooth espresso with steamed milk, vanilla, and caramel drizzle.",
                price: 4.50, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop",
                category: "hot" },
            { id: 3, name: "Mocha Latte", desc: "Rich chocolate and espresso, topped with whipped cream.", price: 5.00,
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
            category: "hot" },
            { id: 4, name: "Vanilla Cold Brew", desc: "Slow-steeped cold brew with a hint of vanilla.", price: 4.75,
                image: "https://images.unsplash.com/photo-1517701550927-3b5663d36f0b?w=400&h=300&fit=crop",
                category: "cold" },
            { id: 5, name: "Flat White", desc: "Silky microfoam with a double shot of espresso.", price: 4.25,
                image: "https://images.unsplash.com/photo-1534687941688-3ad0c5a6e8b8?w=400&h=300&fit=crop",
            category: "hot" },
            { id: 6, name: "Hazelnut Cappuccino", desc: "Hazelnut syrup, espresso, and frothy milk.", price: 5.20,
                image: "https://images.unsplash.com/photo-1534777367038-9404f45b869a?w=400&h=300&fit=crop",
                category: "hot" },
            { id: 7, name: "Iced Americano", desc: "Bold espresso over ice, crisp and revitalizing.", price: 3.90,
                image: "https://images.unsplash.com/photo-1517701550927-3b5663d36f0b?w=400&h=300&fit=crop",
            category: "cold" },
            { id: 8, name: "Vietnamese Iced Coffee", desc: "Traditional robusta with sweetened condensed milk.", price: 4.50,
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
                category: "cold" }
        ];

        let cart = [];
        let currentSlide = 0;
        let slideInterval;
        let currentCategory = 'all';

        const grid = document.getElementById('productGrid');
        const modal = document.getElementById('productModal');
        const modalImg = document.getElementById('modalImg');
        const modalTitle = document.getElementById('modalTitle');
        const modalDesc = document.getElementById('modalDesc');
        const modalPrice = document.getElementById('modalPrice');
        const modalAddBtn = document.getElementById('modalAddToCartBtn');
        const closeModalBtn = document.getElementById('closeModalBtn');

        const cartSummaryModal = document.getElementById('cartSummaryModal');
        const closeCartSummaryBtn = document.getElementById('closeCartSummaryBtn');
        const continueShoppingBtn = document.getElementById('continueShoppingBtn');
        const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');
        const cartItemsList = document.getElementById('cartItemsList');
        const cartSubtotal = document.getElementById('cartSubtotal');
        const cartShipping = document.getElementById('cartShipping');
        const cartTotal = document.getElementById('cartTotal');

        const cartFormModal = document.getElementById('cartFormModal');
        const closeCartFormBtn = document.getElementById('closeCartFormBtn');
        const orderForm = document.getElementById('orderForm');
        const cartBadge = document.getElementById('cartBadge');
        const cartIconBtn = document.getElementById('cartIconBtn');

        const SHIPPING_COST = 2.99;

        // Category tabs
        const categoryTabs = document.querySelectorAll('.category-tab');

        function filterProducts(category) {
            currentCategory = category;
            // Update active tab
            categoryTabs.forEach(tab => {
                const tabCategory = tab.dataset.category;
                if (tabCategory === category) {
                    tab.classList.remove('inactive');
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                    tab.classList.add('inactive');
                }
            });
            renderProducts();
        }

        categoryTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                filterProducts(tab.dataset.category);
            });
        });

        function renderProducts() {
            grid.innerHTML = '';
            const filtered = currentCategory === 'all' ?
                products :
                products.filter(p => p.category === currentCategory);

            if (filtered.length === 0) {
                grid.innerHTML =
                    `<div class="col-span-full text-center py-12 text-gray-400">No products in this category.</div>`;
                return;
            }

            filtered.forEach((p) => {
                const card = document.createElement('div');
                card.className = 'coffee-card';
                card.innerHTML = `
                        <img src="${p.image}" alt="${p.name}" loading="lazy" />
                        <div class="card-body">
                            <div class="product-name">${p.name}</div>
                            <div class="product-desc">${p.desc}</div>
                            <div class="flex items-center justify-between mt-3.5">
                                <span class="product-price">$${p.price.toFixed(2)}</span>
                                <div class="flex gap-2">
                                    <button data-id="${p.id}" class="view-detail-btn btn-detail"><i class="fas fa-eye mr-1.5"></i>View</button>
                                    <button data-id="${p.id}" class="add-cart-btn btn-add"><i class="fas fa-plus mr-1.5"></i>Add</button>
                                </div>
                            </div>
                        </div>
                    `;
                grid.appendChild(card);
            });

            document.querySelectorAll('.view-detail-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    const product = products.find(p => p.id === id);
                    if (product) openModal(product);
                });
            });
            document.querySelectorAll('.add-cart-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    const product = products.find(p => p.id === id);
                    if (product) addToCart(product);
                });
            });
        }

        function openModal(product) {
            modalImg.src = product.image;
            modalTitle.textContent = product.name;
            modalDesc.textContent = product.desc;
            modalPrice.textContent = `$${product.price.toFixed(2)}`;
            modal.dataset.productId = product.id;
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }

        function addToCart(product) {
            if (!cart.find(p => p.id === product.id)) {
                cart.push({ ...product });
                updateCartBadge();
                const toast = document.createElement('div');
                toast.className =
                    'fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#2d1b12] text-white px-6 py-3 rounded-xl shadow-xl text-sm font-medium z-50 transition-all duration-300';
                toast.textContent = `☕ ${product.name} added to cart`;
                document.body.appendChild(toast);
                setTimeout(() => { toast.remove(); }, 2000);
            } else {
                alert('Already in cart!');
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(p => p.id !== productId);
            updateCartBadge();
            updateCartSummary();
        }

        function updateCartBadge() {
            cartBadge.textContent = cart.length;
        }

        function updateCartSummary() {
            if (cart.length === 0) {
                cartItemsList.innerHTML = `<div class="text-gray-400 text-sm py-2">Your cart is empty.</div>`;
                cartSubtotal.textContent = '$0.00';
                cartTotal.textContent = `$${SHIPPING_COST.toFixed(2)}`;
                return;
            }
            let html = '';
            let subtotal = 0;
            cart.forEach(p => {
                subtotal += p.price;
                html += `
                        <div class="flex justify-between items-center border-b border-[#f0ebe6] pb-2.5 mb-2">
                            <span class="text-sm font-medium text-[#2d1b12]">${p.name}</span>
                            <div class="flex items-center gap-3">
                                <span class="text-sm font-semibold text-[#2d1b12]">$${p.price.toFixed(2)}</span>
                                <button data-id="${p.id}" class="remove-btn text-gray-400 hover:text-red-500 text-xs"><i class="fas fa-times"></i></button>
                            </div>
                        </div>
                    `;
            });
            cartItemsList.innerHTML = html;
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    removeFromCart(id);
                });
            });
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            cartTotal.textContent = `$${(subtotal + SHIPPING_COST).toFixed(2)}`;
        }

        function openCartSummary() {
            if (cart.length === 0) {
                alert('Your cart is empty. Add some coffee first!');
                return;
            }
            updateCartSummary();
            cartSummaryModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeCartSummary() {
            cartSummaryModal.classList.add('hidden');
            document.body.style.overflow = '';
        }

        function openCheckoutForm() {
            if (cart.length === 0) { alert('Cart is empty!'); return; }
            cartSummaryModal.classList.add('hidden');
            cartFormModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeCartForm() {
            cartFormModal.classList.add('hidden');
            document.body.style.overflow = '';
        }

        async function sendOrderToTelegram(name, phone, address) {
            const token = '8908273641:AAGH-C1Fd3_Nlj9wD9IvZaZUyJyFqTkrm94';
            const chatId = '5978217987';
            const productList = cart.map(p => `${p.name} ($${p.price.toFixed(2)})`).join('\n• ');
            const subtotal = cart.reduce((sum, p) => sum + p.price, 0);
            const total = subtotal + SHIPPING_COST;
            const message =
                `🧾 *New Order from GenZ Coffee*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n📍 Address: ${address}\n\n☕ *Items:*\n• ${productList}\n\nSubtotal: $${subtotal.toFixed(2)}\nShipping: $${SHIPPING_COST.toFixed(2)}\nTotal: $${total.toFixed(2)}`;

            try {
                const url = `https://api.telegram.org/bot${token}/sendMessage`;
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'Markdown' })
                });
                const data = await response.json();
                if (data.ok) {
                    alert('✅ Order sent to Telegram! Thank you.');
                } else {
                    alert('❌ Failed to send order. Please try again.');
                    console.error(data);
                }
            } catch (err) {
                alert('Network error. Check console.');
                console.error(err);
            }
        }

        const slidesData = [
            { bg: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=600&fit=crop")',
                title: 'Fresh Roast', sub: 'Daily brewed perfection' },
            { bg: 'url("https://images.unsplash.com/photo-1517701550927-3b5663d36f0b?w=1200&h=600&fit=crop")',
                title: 'Iced Bliss', sub: 'Chill & recharge' },
            { bg: 'url("https://images.unsplash.com/photo-1534687941688-3ad0c5a6e8b8?w=1200&h=600&fit=crop")',
                title: 'Artisan Latte', sub: 'Crafted with love' }
        ];

        function renderSlides() {
            const container = document.getElementById('slidesContainer');
            container.innerHTML = '';
            slidesData.forEach((slide, idx) => {
                const div = document.createElement('div');
                div.className =
                    `slide-item absolute inset-0 w-full h-full flex items-center justify-center text-white transition-opacity duration-700 ${idx === 0 ? 'opacity-100' : 'opacity-0'}`;
                div.style.backgroundImage = `${slide.bg}`;
                div.style.backgroundSize = 'cover';
                div.style.backgroundPosition = 'center';
                div.innerHTML = `
                        <div class="absolute inset-0 bg-gradient-to-t from-[#2d1b12]/60 to-transparent"></div>
                        <div class="relative z-10 text-center px-4">
                            <h2 class="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-xl">${slide.title}</h2>
                            <p class="text-lg md:text-xl mt-3 opacity-90 font-light">${slide.sub}</p>
                        </div>
                    `;
                container.appendChild(div);
            });
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));
        }

        function goToSlide(index) {
            const items = document.querySelectorAll('.slide-item');
            if (!items.length) return;
            items.forEach((el, i) => {
                el.classList.toggle('opacity-100', i === index);
                el.classList.toggle('opacity-0', i !== index);
            });
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('bg-white/80', i === index);
                dot.classList.toggle('bg-white/30', i !== index);
            });
            currentSlide = index;
            resetSlideInterval();
        }

        function nextSlide() { goToSlide((currentSlide + 1) % slidesData.length); }

        function resetSlideInterval() { if (slideInterval) clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000); }

        function init() {
            renderProducts();
            renderSlides();
            resetSlideInterval();

            closeModalBtn.addEventListener('click', closeModal);
            modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
            modalAddBtn.addEventListener('click', () => {
                const id = parseInt(modal.dataset.productId);
                const product = products.find(p => p.id === id);
                if (product) { addToCart(product);
                    closeModal(); }
            });

            cartIconBtn.addEventListener('click', openCartSummary);
            closeCartSummaryBtn.addEventListener('click', closeCartSummary);
            continueShoppingBtn.addEventListener('click', closeCartSummary);
            cartSummaryModal.addEventListener('click', (e) => { if (e.target === cartSummaryModal) closeCartSummary(); });
            proceedCheckoutBtn.addEventListener('click', openCheckoutForm);

            closeCartFormBtn.addEventListener('click', closeCartForm);
            cartFormModal.addEventListener('click', (e) => { if (e.target === cartFormModal) closeCartForm(); });

            orderForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = document.getElementById('fullName').value.trim();
                const phone = document.getElementById('phoneNumber').value.trim();
                const address = document.getElementById('address').value.trim();
                if (!name || !phone || !address) { alert('Please fill all fields.'); return; }
                if (cart.length === 0) { alert('Cart is empty!'); return; }
                await sendOrderToTelegram(name, phone, address);
                cart = [];
                updateCartBadge();
                closeCartForm();
                orderForm.reset();
                closeCartSummary();
            });

            document.getElementById('mobileMenuBtn').addEventListener('click', () => {
                document.getElementById('mobileMenu').classList.toggle('hidden');
            });
        }

        document.addEventListener('DOMContentLoaded', init);
    })();