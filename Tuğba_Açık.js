
(function() {
    
    // If not on homepage, give a console message which says "wrong page" 
    if (window.location.pathname !== '/') {
        console.log('wrong page');
        return;
    }
    
    //Configuration of the script
    const CONFIG = {
        API_URL: 'https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json',
        STORAGE_KEY: 'ebebek_products',
        FAVORITES_KEY: 'ebebek_favorites',
        TITLE: 'Beğenebileceğinizi düşündüklerimiz'
    };
    
    // Local Storage settings
    const storage = {
        get: (key) => {
            try {
                return JSON.parse(localStorage.getItem(key));
            } catch (e) {
                return null;
            }
        },
        set: (key, value) => {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (e) {
                console.error('Storage error:', e);
            }
        }
    };
    
    // Favorites 
    const favorites = {
        get: () => storage.get(CONFIG.FAVORITES_KEY) || [],
        toggle: (id) => {
            const favs = favorites.get();
            const index = favs.indexOf(id);
            if (index > -1) {
                favs.splice(index, 1);
            } else {
                favs.push(id);
            }
            storage.set(CONFIG.FAVORITES_KEY, favs);
            return favs;
        },
        has: (id) => favorites.get().includes(id)
    };
    
    // Data fetching
    async function getProducts() {
        const cached = storage.get(CONFIG.STORAGE_KEY);
        if (cached) {
            console.log('Products loaded from localStorage');
            return cached;
        }
        
        try {
            const response = await fetch(CONFIG.API_URL);
            const data = await response.json();
            storage.set(CONFIG.STORAGE_KEY, data);
            console.log('Products fetched from API');
            return data;
        } catch (error) {
            console.error('Error fetching products:', error);
            return [];
        }
    }
    
    // CSS Styles
    function injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .ebebek-carousel {
                container-type: inline-size;
                width: 100%;
                max-width: 1200px;
                margin: 20px auto;
                padding: 0 20px;
                font-family: Arial, sans-serif;
                box-sizing: border-box;
            }
            
            .ebebek-carousel * {
                box-sizing: border-box;
            }
            
            .ebebek-carousel-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                gap: 12px;
            }
            
            .ebebek-carousel-title {
                color: #333;
                padding: 12px 24px;
                font-size: 22px;
                font-weight: bold;
                border-radius: 4px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                flex: 1;
                min-width: 0;
            }
            
            .ebebek-carousel-nav {
                display: flex;
                gap: 10px;
                flex-shrink: 0;
            }
            
            .ebebek-nav-btn {
                background: white;
                border: 2px solid #E6522C;
                border-radius: 50%;
                width: 44px;
                height: 44px;
                min-width: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.3s;
                color: #E6522C;
                font-size: 24px;
                font-weight: bold;
            }
            
            .ebebek-nav-btn:hover {
                background: #E6522C;
                color: white;
                transform: scale(1.05);
            }
            
            .ebebek-carousel-wrapper {
                position: relative;
                overflow: hidden;
            }
            
            .ebebek-carousel-container {
                display: flex;
                gap: 16px;
                overflow-x: auto;
                scroll-behavior: smooth;
                scrollbar-width: none;
                -ms-overflow-style: none;
                padding: 10px 0 20px 0;
            }
            
            .ebebek-carousel-container::-webkit-scrollbar {
                display: none;
            }
            
            .ebebek-product-card {
                min-width: 220px;
                max-width: 220px;
                flex: 0 0 auto;
                background: white;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                padding: 16px;
                cursor: pointer;
                transition: all 0.3s;
                position: relative;
            }
            
            .ebebek-product-card:hover {
                box-shadow: 0 6px 16px rgba(0,0,0,0.12);
                transform: translateY(-4px);
            }
            
            .ebebek-product-image-wrapper {
                position: relative;
                width: 100%;
                height: 200px;
                margin-bottom: 12px;
            }
            
            .ebebek-product-image {
                width: 100%;
                height: 100%;
                object-fit: contain;
            }
            
            .ebebek-discount-badge {
                position: absolute;
                top: 8px;
                left: 8px;
                background: #E6522C;
                color: white;
                padding: 6px 10px;
                border-radius: 4px;
                font-size: 13px;
                font-weight: bold;
                z-index: 2;
            }
            
            .ebebek-favorite-btn {
                position: absolute;
                top: 8px;
                right: 8px;
                background: white;
                border: 2px solid #ddd;
                border-radius: 50%;
                width: 36px;
                height: 36px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s;
                z-index: 2;
            }
            
            .ebebek-favorite-btn:hover {
                transform: scale(1.15);
                border-color: #FF6B35;
            }
            
            .ebebek-favorite-btn svg {
                width: 20px;
                height: 20px;
            }
            
            .ebebek-favorite-btn.active {
                background: #FFF5F3;
                border-color: #FF6B35;
            }
            
            .ebebek-product-brand {
                font-size: 12px;
                color: #999;
                margin-bottom: 4px;
                text-transform: uppercase;
            }
            
            .ebebek-product-name {
                font-size: 14px;
                color: #333;
                margin-bottom: 12px;
                height: 42px;
                overflow: hidden;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                line-height: 1.5;
            }
            
            .ebebek-product-prices {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
            }
            
            .ebebek-price {
                font-size: 20px;
                font-weight: bold;
                color: #E6522C;
            }
            
            .ebebek-original-price {
                font-size: 14px;
                color: #999;
                text-decoration: line-through;
            }
            
            @container (max-width: 1100px) {
                .ebebek-carousel-title {
                    font-size: 17px;
                    padding: 11px 22px;
                }
                .ebebek-nav-btn {
                    width: 42px;
                    height: 42px;
                    min-width: 42px;
                    font-size: 23px;
                }
                .ebebek-product-card {
                    min-width: 200px;
                    max-width: 200px;
                }
                .ebebek-product-image-wrapper {
                    height: 190px;
                }
            }
            
            @container (max-width: 1000px) {
                .ebebek-carousel {
                    padding: 0 18px;
                }
                .ebebek-carousel-title {
                    font-size: 16px;
                    padding: 10px 20px;
                }
                .ebebek-nav-btn {
                    width: 40px;
                    height: 40px;
                    min-width: 40px;
                    font-size: 22px;
                }
                .ebebek-product-card {
                    min-width: 190px;
                    max-width: 190px;
                }
                .ebebek-product-image-wrapper {
                    height: 180px;
                }
            }
            
            @container (max-width: 900px) {
                .ebebek-carousel {
                    padding: 0 16px;
                }
                .ebebek-carousel-title {
                    font-size: 15px;
                    padding: 9px 18px;
                }
                .ebebek-product-card {
                    min-width: 180px;
                    max-width: 180px;
                }
                .ebebek-product-image-wrapper {
                    height: 170px;
                }
            }
            
            @container (max-width: 800px) {
                .ebebek-carousel {
                    padding: 0 14px;
                }
                .ebebek-carousel-title {
                    font-size: 14px;
                    padding: 8px 16px;
                }
                .ebebek-nav-btn {
                    width: 38px;
                    height: 38px;
                    min-width: 38px;
                    font-size: 21px;
                }
                .ebebek-product-card {
                    min-width: 170px;
                    max-width: 170px;
                    padding: 14px;
                }
                .ebebek-product-image-wrapper {
                    height: 160px;
                }
            }
            
            @container (max-width: 700px) {
                .ebebek-carousel {
                    padding: 0 12px;
                }
                .ebebek-carousel-title {
                    font-size: 13px;
                    padding: 7px 14px;
                }
                .ebebek-nav-btn {
                    width: 36px;
                    height: 36px;
                    min-width: 36px;
                    font-size: 20px;
                }
                .ebebek-carousel-nav {
                    gap: 8px;
                }
                .ebebek-product-card {
                    min-width: 160px;
                    max-width: 160px;
                    padding: 12px;
                }
                .ebebek-product-image-wrapper {
                    height: 150px;
                }
                .ebebek-carousel-container {
                    gap: 14px;
                }
            }
            
            @container (max-width: 600px) {
                .ebebek-carousel {
                    padding: 0 10px;
                }
                .ebebek-carousel-title {
                    font-size: 12px;
                    padding: 6px 12px;
                }
                .ebebek-nav-btn {
                    width: 34px;
                    height: 34px;
                    min-width: 34px;
                    font-size: 19px;
                }
                .ebebek-product-card {
                    min-width: 150px;
                    max-width: 150px;
                    padding: 10px;
                }
                .ebebek-product-image-wrapper {
                    height: 140px;
                }
                .ebebek-product-name {
                    font-size: 13px;
                    height: 39px;
                }
                .ebebek-price {
                    font-size: 18px;
                }
                .ebebek-carousel-container {
                    gap: 12px;
                }
            }
            
            @container (max-width: 500px) {
                .ebebek-carousel {
                    padding: 0 8px;
                }
                .ebebek-carousel-title {
                    font-size: 11px;
                    padding: 5px 10px;
                }
                .ebebek-nav-btn {
                    width: 32px;
                    height: 32px;
                    min-width: 32px;
                    font-size: 18px;
                }
                .ebebek-carousel-nav {
                    gap: 6px;
                }
                .ebebek-product-card {
                    min-width: 140px;
                    max-width: 140px;
                }
                .ebebek-product-image-wrapper {
                    height: 130px;
                }
                .ebebek-carousel-container {
                    gap: 10px;
                }
            }
            
            @container (max-width: 400px) {
                .ebebek-carousel-title {
                    font-size: 10px;
                    padding: 5px 8px;
                }
                .ebebek-nav-btn {
                    width: 30px;
                    height: 30px;
                    min-width: 30px;
                    font-size: 17px;
                }
                .ebebek-product-card {
                    min-width: 130px;
                    max-width: 130px;
                }
                .ebebek-product-image-wrapper {
                    height: 120px;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
  
    function createProductCard(product) {
        const isFav = favorites.has(product.id);
        const hasDiscount = product.price < product.original_price;
        const discount = hasDiscount ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0;
        
        const card = document.createElement('div');
        card.className = 'ebebek-product-card';
        
        card.innerHTML = `
            <div class="ebebek-product-image-wrapper">
                ${hasDiscount ? `<div class="ebebek-discount-badge">%${discount}</div>` : ''}
                <button class="ebebek-favorite-btn ${isFav ? 'active' : ''}" data-id="${product.id}">
                    <svg viewBox="0 0 24 24" ${isFav ? 'fill="#FF6B35"' : 'fill="none"'} stroke="${isFav ? '#FF6B35' : '#999'}" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
                <img src="${product.img}" alt="${product.name}" class="ebebek-product-image">
            </div>
            <div class="ebebek-product-brand">${product.brand}</div>
            <div class="ebebek-product-name">${product.name}</div>
            <div class="ebebek-product-prices">
                <span class="ebebek-price">${product.price.toFixed(2)} TL</span>
                ${hasDiscount ? `<span class="ebebek-original-price">${product.original_price.toFixed(2)} TL</span>` : ''}
            </div>
        `;
        
        // Favorite button 
        const favBtn = card.querySelector('.ebebek-favorite-btn');
        favBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const svg = favBtn.querySelector('svg');
            const isActive = favBtn.classList.toggle('active');
            
            svg.setAttribute('fill', isActive ? '#FF6B35' : 'none');
            svg.setAttribute('stroke', '#FF6B35');
            
            favorites.toggle(product.id);
        });
        
       
        card.addEventListener('click', () => {
            window.open(product.url, '_blank');
        });
        
        return card;
    }
    
    
    async function createCarousel() {
        const products = await getProducts();
        
        if (!products || products.length === 0) {
            console.error('No products available');
            return;
        }
        
        const carousel = document.createElement('div');
        carousel.className = 'ebebek-carousel';
        
        carousel.innerHTML = `
            <div class="ebebek-carousel-header">
                <div class="ebebek-carousel-title">${CONFIG.TITLE}</div>
                <div class="ebebek-carousel-nav">
                    <button class="ebebek-nav-btn prev">‹</button>
                    <button class="ebebek-nav-btn next">›</button>
                </div>
            </div>
            <div class="ebebek-carousel-wrapper">
                <div class="ebebek-carousel-container"></div>
            </div>
        `;
        
        const container = carousel.querySelector('.ebebek-carousel-container');
        products.forEach(product => {
            container.appendChild(createProductCard(product));
        });
        
        // Navigation handlers
        const scrollAmount = 250;
        carousel.querySelector('.prev').addEventListener('click', () => {
            container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        carousel.querySelector('.next').addEventListener('click', () => {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
        
        // Carousel is inserting after the hero section
        const targetElement = document.querySelector('.hero-banner, .main-banner, [class*="banner"]') 
            || document.querySelector('main')
            || document.body;
        
        if (targetElement.tagName === 'MAIN' || targetElement.tagName === 'BODY') {
            targetElement.insertBefore(carousel, targetElement.firstChild);
        } else {
            targetElement.parentNode.insertBefore(carousel, targetElement.nextSibling);
        }
    }
    
    
    injectStyles();
    createCarousel();
    
    // If the page changes, remove the carousel
    let currentPath = window.location.pathname;
    setInterval(() => {
        if (window.location.pathname !== currentPath) {
            const carousel = document.querySelector('.ebebek-carousel');
            if (carousel) carousel.remove();
        }
    }, 500);
})();