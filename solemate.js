  /* REPLACE THE OLD products ARRAY WITH THIS NEW ONE */
        const products = [
            // --- SHOES (20 Items) ---
            { id: 101, name: "Urban Runner Pro", category: "Shoes", price: 2499, img: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
            { id: 102, name: "Street Lite Air", category: "Shoes", price: 1999, img: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
            { id: 103, name: "Trail Master X", category: "Shoes", price: 3499, img: "https://images.pexels.com/photos/167706/pexels-photo-167706.jpeg" },
            { id: 104, name: "Concrete Surfer", category: "Shoes", price: 2899, img: "https://images.pexels.com/photos/1464627/pexels-photo-1464627.jpeg" },
            { id: 105, name: "White Soul Low", category: "Shoes", price: 1599, img: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg" },
            { id: 106, name: "Marathon Elite", category: "Shoes", price: 4200, img: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
            { id: 107, name: "Canvas High Top", category: "Shoes", price: 1299, img: "https://images.pexels.com/photos/2759783/pexels-photo-2759783.jpeg" },
            { id: 108, name: "Night Jogger", category: "Shoes", price: 3100, img: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
            { id: 109, name: "Retro Kicks 90s", category: "Shoes", price: 2650, img: "https://images.pexels.com/photos/167706/pexels-photo-167706.jpeg" },
            { id: 110, name: "Future Step V1", category: "Shoes", price: 5999, img: "https://images.pexels.com/photos/1464627/pexels-photo-1464627.jpeg" },
            { id: 111, name: "Classic Oxford", category: "Shoes", price: 3999, img: "https://images.pexels.com/photos/293405/pexels-photo-293405.jpeg" },
            { id: 112, name: "Sport Mode Red", category: "Shoes", price: 2799, img: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg" },
            { id: 113, name: "Velvet Loafer", category: "Shoes", price: 4500, img: "https://images.pexels.com/photos/293405/pexels-photo-293405.jpeg" },
            { id: 114, name: "Skate Park Pro", category: "Shoes", price: 1899, img: "https://images.pexels.com/photos/2759783/pexels-photo-2759783.jpeg" },
            { id: 115, name: "Hiking Peak", category: "Shoes", price: 3600, img: "https://images.pexels.com/photos/167706/pexels-photo-167706.jpeg" },
            { id: 116, name: "Daily Driver", category: "Shoes", price: 1450, img: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
            { id: 117, name: "Flash Knit", category: "Shoes", price: 2999, img: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
            { id: 118, name: "Court King", category: "Shoes", price: 2100, img: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg" },
            { id: 119, name: "Stealth Ops", category: "Shoes", price: 4100, img: "https://images.pexels.com/photos/1464627/pexels-photo-1464627.jpeg" },
            { id: 120, name: "Monochrome Low", category: "Shoes", price: 1950, img: "https://images.pexels.com/photos/2759783/pexels-photo-2759783.jpeg" },

            // --- WATCHES (15 Items) ---
            { id: 201, name: "Stealth Chrono", category: "Watch", price: 5999, img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg" },
            { id: 202, name: "Royal Silver", category: "Watch", price: 3299, img: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg" },
            { id: 203, name: "Midnight Leather", category: "Watch", price: 4499, img: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg" },
            { id: 204, name: "Vintage Gold", category: "Watch", price: 6500, img: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg" },
            { id: 205, name: "Diver Deep Blue", category: "Watch", price: 8999, img: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg" },
            { id: 206, name: "Minimalist White", category: "Watch", price: 2500, img: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg" },
            { id: 207, name: "Pilot Auto", category: "Watch", price: 7200, img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg" },
            { id: 208, name: "Field Ops Green", category: "Watch", price: 1899, img: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg" },
            { id: 209, name: "Luxury Steel", category: "Watch", price: 12000, img: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg" },
            { id: 210, name: "Sport Digital", category: "Watch", price: 1499, img: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg" },
            { id: 211, name: "Rose Gold Era", category: "Watch", price: 5600, img: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg" },
            { id: 212, name: "Tactical Black", category: "Watch", price: 3400, img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg" },
            { id: 213, name: "Classic Tan", category: "Watch", price: 2800, img: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg" },
            { id: 214, name: "Executive Metal", category: "Watch", price: 9500, img: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg" },
            { id: 215, name: "Ocean Master", category: "Watch", price: 7800, img: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg" },

            // --- SUNGLASSES (15 Items) ---
            { id: 301, name: "Aviator Dark", category: "Glass", price: 1599, img: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg" },
            { id: 302, name: "Retro Square", category: "Glass", price: 1299, img: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg" },
            { id: 303, name: "Ocean Mirror", category: "Glass", price: 1899, img: "https://images.pexels.com/photos/1362558/pexels-photo-1362558.jpeg" },
            { id: 304, name: "Cat Eye Chic", category: "Glass", price: 2100, img: "https://images.pexels.com/photos/947885/pexels-photo-947885.jpeg" },
            { id: 305, name: "Wayfarer Classic", category: "Glass", price: 1400, img: "https://images.pexels.com/photos/2811087/pexels-photo-2811087.jpeg" },
            { id: 306, name: "Top Gun Metal", category: "Glass", price: 2499, img: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg" },
            { id: 307, name: "Festival Round", category: "Glass", price: 999, img: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg" },
            { id: 308, name: "Sport Polarized", category: "Glass", price: 2999, img: "https://images.pexels.com/photos/1362558/pexels-photo-1362558.jpeg" },
            { id: 309, name: "Luxury Oversize", category: "Glass", price: 3500, img: "https://images.pexels.com/photos/947885/pexels-photo-947885.jpeg" },
            { id: 310, name: "Clubmaster", category: "Glass", price: 1750, img: "https://images.pexels.com/photos/2811087/pexels-photo-2811087.jpeg" },
            { id: 311, name: "Blue Blocker", category: "Glass", price: 899, img: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg" },
            { id: 312, name: "Vintage Hex", category: "Glass", price: 1650, img: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg" },
            { id: 313, name: "Sunset Fade", category: "Glass", price: 1999, img: "https://images.pexels.com/photos/1362558/pexels-photo-1362558.jpeg" },
            { id: 314, name: "Tortoise Shell", category: "Glass", price: 2200, img: "https://images.pexels.com/photos/947885/pexels-photo-947885.jpeg" },
            { id: 315, name: "Rimless Tech", category: "Glass", price: 3100, img: "https://images.pexels.com/photos/2811087/pexels-photo-2811087.jpeg" },

            // --- BAGS (15 Items - NEW CATEGORY) ---
            { id: 401, name: "Weekender Duffle", category: "Bag", price: 3499, img: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg" },
            { id: 402, name: "Urban Backpack", category: "Bag", price: 2299, img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg" },
            { id: 403, name: "Canvas Tote", category: "Bag", price: 899, img: "https://images.pexels.com/photos/1936848/pexels-photo-1936848.jpeg" },
            { id: 404, name: "Leather Messenger", category: "Bag", price: 5500, img: "https://images.pexels.com/photos/1030900/pexels-photo-1030900.jpeg" },
            { id: 405, name: "Gym Sack", category: "Bag", price: 1299, img: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg" },
            { id: 406, name: "Travel Trolley", category: "Bag", price: 8999, img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg" },
            { id: 407, name: "Laptop Sleeve", category: "Bag", price: 1500, img: "https://images.pexels.com/photos/1030900/pexels-photo-1030900.jpeg" },
            { id: 408, name: "Hiking Rucksack", category: "Bag", price: 4200, img: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg" },
            { id: 409, name: "Mini Crossbody", category: "Bag", price: 1800, img: "https://images.pexels.com/photos/1936848/pexels-photo-1936848.jpeg" },
            { id: 410, name: "Tech Organizer", category: "Bag", price: 999, img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg" },
            { id: 411, name: "Vintage Satchel", category: "Bag", price: 3800, img: "https://images.pexels.com/photos/1030900/pexels-photo-1030900.jpeg" },
            { id: 412, name: "Blackout Backpack", category: "Bag", price: 2600, img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg" },
            { id: 413, name: "Beach Tote", category: "Bag", price: 1100, img: "https://images.pexels.com/photos/1936848/pexels-photo-1936848.jpeg" },
            { id: 414, name: "Camera Sling", category: "Bag", price: 4500, img: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg" },
            { id: 415, name: "Premium Briefcase", category: "Bag", price: 7200, img: "https://images.pexels.com/photos/1030900/pexels-photo-1030900.jpeg" },

            // --- CHAINS & ACCESSORIES (10 Items) ---
            { id: 501, name: "Cuban Link Silver", category: "Chain", price: 2199, img: "https://images.pexels.com/photos/10972410/pexels-photo-10972410.jpeg" },
            { id: 502, name: "Minimal Pendant", category: "Chain", price: 1499, img: "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg" },
            { id: 503, name: "Titanium Cuff", category: "Chain", price: 1799, img: "https://images.pexels.com/photos/11103550/pexels-photo-11103550.jpeg" },
            { id: 504, name: "Rose Gold Chain", category: "Chain", price: 3500, img: "https://images.pexels.com/photos/10972410/pexels-photo-10972410.jpeg" },
            { id: 505, name: "Black Ring Set", category: "Chain", price: 899, img: "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg" },
            { id: 506, name: "Pearl Strand", category: "Chain", price: 2800, img: "https://images.pexels.com/photos/11103550/pexels-photo-11103550.jpeg" },
            { id: 507, name: "Heavy Duty Link", category: "Chain", price: 4200, img: "https://images.pexels.com/photos/10972410/pexels-photo-10972410.jpeg" },
            { id: 508, name: "Dog Tag ID", category: "Chain", price: 1200, img: "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg" },
            { id: 509, name: "Leather Wristband", category: "Chain", price: 999, img: "https://images.pexels.com/photos/11103550/pexels-photo-11103550.jpeg" },
            { id: 510, name: "Signet Ring Gold", category: "Chain", price: 3100, img: "https://images.pexels.com/photos/10972410/pexels-photo-10972410.jpeg" },
        ];
        let cart = JSON.parse(localStorage.getItem('solemates_cart')) || [];

        document.addEventListener('DOMContentLoaded', () => {
            const productGrid = document.getElementById('product-grid');
            const cartItemsContainer = document.getElementById('cart-items-container');
            const cartTotal = document.getElementById('cart-total');
            const cartCount = document.getElementById('cart-count');
            const toast = document.getElementById('toast');

            function showPage(id) {
                document.querySelectorAll('.page-content').forEach(p => p.classList.add('hidden'));
                document.getElementById(id).classList.remove('hidden');
                document.getElementById(id).classList.add('animate-fade-in');
                window.scrollTo(0, 0);
            }

            function renderProducts(filter = 'all') {
                productGrid.innerHTML = '';
                const items = filter === 'all' ? products : products.filter(p => p.category === filter);
                items.forEach((p, idx) => {
                    const card = document.createElement('div');
                    card.className = "animate-fast-up group";
                    card.style.animationDelay = `${idx * 0.04}s`;
                    card.innerHTML = `
                        <div class="product-card-img-container">
                            <img src="${p.img}" alt="${p.name}">
                            <button class="buy-trigger" data-id="${p.id}">Add to Bag</button>
                        </div>
                        <h3 class="product-title">${p.name}</h3>
                        <p class="product-cat">${p.category}</p>
                        <p class="product-price">₹${p.price.toLocaleString('en-IN')}</p>
                    `;
                    productGrid.appendChild(card);
                });
                document.querySelectorAll('.buy-trigger').forEach(b => b.onclick = () => addToBag(b.dataset.id));
            }

            function updateCartUI() {
                cartItemsContainer.innerHTML = '';
                let total = 0;
                cart.forEach((item, index) => {
                    total += item.price;
                    const el = document.createElement('div');
                    el.className = "cart-item animate-fade-in";
                    el.innerHTML = `
                        <img src="${item.img}">
                        <div class="cart-item-info"><h5>${item.name}</h5><p>₹${item.price}</p></div>
                        <button class="remove-btn" style="color: #d4d4d4;" data-index="${index}"><svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg></button>
                    `;
                    cartItemsContainer.appendChild(el);
                });
                cartTotal.innerText = '₹' + total.toLocaleString('en-IN');
                cartCount.innerText = cart.length;
                cartCount.classList.toggle('scale-0', cart.length === 0);
                cartCount.classList.toggle('scale-100', cart.length > 0);
                localStorage.setItem('solemates_cart', JSON.stringify(cart));
            }

            function addToBag(id) {
                const p = products.find(x => x.id === parseInt(id));
                cart.push(p);
                updateCartUI();
                toast.classList.remove('translate-x-full', 'opacity-0');
                setTimeout(() => toast.classList.add('translate-x-full', 'opacity-0'), 2000);
            }

            function toggleCart() {
                const s = document.getElementById('cart-sidebar');
                const b = document.getElementById('cart-backdrop');
                const isOpen = !s.classList.contains('translate-x-full');
                if (isOpen) {
                    s.classList.add('translate-x-full');
                    b.classList.add('opacity-0');
                    setTimeout(() => b.classList.add('hidden'), 300);
                } else {
                    s.classList.remove('translate-x-full');
                    b.classList.remove('hidden');
                    setTimeout(() => b.classList.remove('opacity-0'), 10);
                }
            }

            // Events
            document.getElementById('cart-btn').onclick = toggleCart;
            document.getElementById('close-cart').onclick = toggleCart;
            document.getElementById('cart-backdrop').onclick = toggleCart;
            document.getElementById('checkout-btn').onclick = () => {
                if (cart.length) {
                    const search = encodeURIComponent(`${cart[0].name} ${cart[0].category}`);
                    window.open(`https://www.amazon.in/s?k=${search}`, '_blank');
                }
            };

            document.querySelectorAll('.nav-link, .cta-button').forEach(l => {
                l.onclick = (e) => {
                    e.preventDefault();
                    if (l.dataset.page) {
                        showPage('page-' + l.dataset.page);
                        document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
                        if (!l.classList.contains('cta-button')) l.classList.add('active');
                    }
                }
            });

            document.getElementById('theme-toggle').onclick = () => {
                document.body.classList.toggle('dark');
                document.getElementById('sun-icon').classList.toggle('hidden');
                document.getElementById('moon-icon').classList.toggle('hidden');
            };

            document.querySelectorAll('.filter-btn').forEach(fb => {
                fb.onclick = () => {
                    document.querySelectorAll('.filter-btn').forEach(btn => {
                        btn.className = "filter-btn";
                    });
                    fb.className = "filter-btn active";
                    renderProducts(fb.dataset.filter);
                };
            });

            cartItemsContainer.onclick = (e) => {
                if (e.target.closest('.remove-btn')) {
                    cart.splice(e.target.closest('.remove-btn').dataset.index, 1);
                    updateCartUI();
                }
            }

            updateCartUI();
            renderProducts();
        });