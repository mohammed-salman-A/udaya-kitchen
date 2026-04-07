(function() {
    // Mobile only: build and toggle the dropdown nav when the hamburger button is clicked
    const nav = document.querySelector('nav.navbar-glass');
    const desktopNav = nav && nav.querySelector('div.hidden.md\\:flex');
    const mobileToggle = nav && nav.querySelector('button.md\\:hidden');

    if (desktopNav && mobileToggle) {
        const existingMenu = nav.querySelector('.mobile-nav-panel');
        let mobileNavPanel = existingMenu;

        if (!mobileNavPanel) {
            mobileNavPanel = document.createElement('div');
            mobileNavPanel.className = 'mobile-nav-panel md:hidden bg-white border-b border-gray-200 shadow-sm';
            mobileNavPanel.style.display = 'none';
            mobileNavPanel.style.transition = 'max-height 0.25s ease-in-out';

            const navLinks = Array.from(desktopNav.querySelectorAll('a')).map(a => {
                const link = document.createElement('a');
                link.className = 'block px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-primary';
                link.href = a.getAttribute('href');
                link.textContent = a.textContent.trim();
                link.addEventListener('click', () => {
                    mobileNavPanel.style.display = 'none';
                });
                return link;
            });

            const container = document.createElement('div');
            container.className = 'space-y-1';
            navLinks.forEach(link => container.appendChild(link));
            mobileNavPanel.appendChild(container);
            nav.appendChild(mobileNavPanel);
        }

        mobileToggle.addEventListener('click', () => {
            if (mobileNavPanel.style.display === 'none' || !mobileNavPanel.style.display) {
                mobileNavPanel.style.display = 'block';
            } else {
                mobileNavPanel.style.display = 'none';
            }
        });

        document.addEventListener('click', (event) => {
            if (!nav.contains(event.target) && mobileNavPanel.style.display === 'block') {
                mobileNavPanel.style.display = 'none';
            }
        });
    }
})();

(function() {
    const productSection = document.querySelector('.product-card');
    if (!productSection) return;

    const productGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3');
    const searchInput = document.querySelector('input[placeholder*="Search products"]');
    const categoryButtons = Array.from(document.querySelectorAll('.flex.flex-wrap.gap-3.justify-center button'));
    let productCards = Array.from(document.querySelectorAll('.product-card'));
    const countNode = document.querySelector('.mb-6.text-sm.text-gray-600 span');

    if (!productGrid || !searchInput || categoryButtons.length === 0 || productCards.length === 0 || !countNode) return;

    const state = {
        category: 'All',
        query: ''
    };

    function normalize(text) {
        return String(text || '').trim().toLowerCase();
    }

    const extraProducts = [
        {name: 'Chef Pro Cookware Set', category: 'Cookware', brand: 'Tefal', desc: '9-piece indestructible cookware set.', image: 'images/Chef_Pro_Cookware_Set.jpg'},
        {name: 'Premium Non-Stick Pan', category: 'Cookware', brand: 'Wonderchef', desc: 'Heavy gauge with silicone-safe surface.', image: 'images/Premium_Non-Stick_Pan.jpg'},
        {name: 'Granite Frying Pan', category: 'Cookware', brand: 'Hawkins', desc: 'Scratch-resistant granite coating.', image: 'images/Granite_Frying_Pan.jpg'},
        {name: 'Stainless Steel Dosa Tawa', category: 'Cookware', brand: 'Bajaj', desc: 'Large surface for dosa and roti.', image: 'images/Stainless_Steel_Dosa_Tawa.jpg'},
        {name: 'Versatile Pressure Cooker', category: 'Cookware', brand: 'Prestige', desc: 'Safe lid lock and quick heating.', image: 'images/Versatile_Pressure_Cooker.jpg'},
        {name: 'Classic Casserole Set', category: 'Cookware', brand: 'Cuisinart', desc: 'Oven-safe for stews and roasts.', image: 'images/Classic_Casserole_Set.jpg'},
        {name: 'Artisan Baking Tray', category: 'Bakeware', brand: 'Nordic Ware', desc: 'Non-stick with even browning.', image: 'images/Artisan_Baking_Tray.jpg'},
        {name: 'Pro Muffin Pan', category: 'Bakeware', brand: 'Wilton', desc: '12-cup heavy-duty steel baking tray.', image: 'images/Pro_Muffin_Pan.jpg'},
        {name: 'Ceramic Loaf Pan', category: 'Bakeware', brand: 'Le Creuset', desc: 'Elegant and easy to clean.', image: 'images/Ceramic_Loaf_Pan.jpg'},
        {name: 'Premium Sheet Pan', category: 'Bakeware', brand: 'USA Pan', desc: 'Rust-proof and warp-proof.', image: 'images/Premium_Sheet_Pan.jpg'},
        {name: 'Silicone Baking Mats', category: 'Bakeware', brand: 'Amazon Basics', desc: 'Reusable and non-stick.', image: 'images/Silicone_Baking_Mats.jpg'},
        {name: 'Premium Baking Dish', category: 'Bakeware', brand: 'Pyrex', desc: 'Tempered glass with lid.', image: 'images/Premium_Baking_Dish.jpg'},
    ];

    function createProductCard(product) {
        return `
            <div class="rounded-xl border bg-card text-card-foreground shadow product-card group">
                <div class="relative overflow-hidden rounded-t-lg aspect-square">
                    <img alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${product.image}">
                    <div class="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80 absolute top-3 left-3 badge-category">${product.category}</div>
                    <div class="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80 absolute top-3 right-3 badge-brand">${product.brand}</div>
                </div>
                <div class="p-5">
                    <h3 class="text-xl font-bold text-gray-900 mb-2">${product.name}</h3>
                    <p class="text-gray-600 text-sm mb-4">${product.desc}</p>
                    <button class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-white hover:bg-primary/90 h-9 px-4 py-2 w-full">Enquire on WhatsApp</button>
                </div>
            </div>
        `;
    }

    function appendExtraProducts() {
        if (!productGrid) return;
        const extraHTML = extraProducts.map(createProductCard).join('');
        productGrid.insertAdjacentHTML('beforeend', extraHTML);
        productCards = Array.from(document.querySelectorAll('.product-card'));
    }

    appendExtraProducts();

    function applyActiveButton() {
        categoryButtons.forEach(btn => {
            const category = btn.textContent.trim();
            if (category === state.category) {
                btn.classList.remove('bg-gray-100', 'text-gray-700', 'hover:bg-gray-200');
                btn.classList.add('bg-primary', 'text-white', 'shadow-lg', 'shadow-primary/30');
            } else {
                btn.classList.remove('bg-primary', 'text-white', 'shadow-lg', 'shadow-primary/30');
                btn.classList.add('bg-gray-100', 'text-gray-700', 'hover:bg-gray-200');
            }
        });
    }

    function updateCount(visibleCount) {
        if (!countNode) return;
        const labelNode = countNode.parentElement;
        if (!labelNode) return;

        const plural = visibleCount === 1 ? 'product' : 'products';
        labelNode.textContent = `Showing ${visibleCount} ${plural}`;
    }

    function filterProducts() {
        const q = normalize(state.query);
        let visibleCount = 0;

        productCards.forEach(card => {
            const categoryElem = card.querySelector('.badge-category');
            const brandElem = card.querySelector('.badge-brand');
            const titleElem = card.querySelector('h3');
            const descElem = card.querySelector('p');

            const categoryText = normalize(categoryElem?.textContent);
            const brandText = normalize(brandElem?.textContent);
            const titleText = normalize(titleElem?.textContent);
            const descText = normalize(descElem?.textContent);

            const categoryMatch = state.category === 'All' || (categoryText === normalize(state.category));

            let searchMatch = true;
            if (q) {
                searchMatch = [categoryText, brandText, titleText, descText].some(text => text.includes(q));
            }

            const visible = categoryMatch && searchMatch;
            card.style.display = visible ? '' : 'none';
            if (visible) visibleCount += 1;
        });

        updateCount(visibleCount);
    }

    categoryButtons.forEach(btn => {
        const text = btn.textContent.trim();
        btn.dataset.category = text;

        btn.addEventListener('click', function () {
            state.category = text;
            applyActiveButton();
            filterProducts();
        });
    });

    searchInput.addEventListener('input', function () {
        state.query = this.value;
        filterProducts();
    });

    applyActiveButton();
    filterProducts();

})();