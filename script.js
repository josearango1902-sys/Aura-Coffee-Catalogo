// Product Data
const products = [
    {
        id: 1,
        title: "Café en grano o molido 500g",
        description: "Nuestro café premium en presentación de 500g. Perfecto para disfrutar en casa.",
        price: "$40.000",
        image: "Fotos/cafe500_premium.png",
        category: "cafe",
        tag: "Premium"
    },
    {
        id: 2,
        title: "Café en grano o molido 250g",
        description: "El formato ideal de 250g para probar nuestra excelencia y frescura.",
        price: "$25.000",
        image: "Fotos/cafe_250g.png",
        category: "cafe",
        tag: "Clásico"
    },
    {
        id: 3,
        title: "Café en grano o molido 2.5 kg",
        description: "Presentación de 2.5 kg ideal para negocios, empresas o grandes consumidores.",
        price: "$150.000",
        image: "Fotos/cafe_2_5kg.png",
        category: "cafe",
        tag: "Empresas"
    },
    {
        id: 4,
        title: "Galletas con Café",
        description: "Exquisita caja de galletas artesanales horneadas con notas de nuestro mejor café.",
        price: "$12.000",
        image: "Fotos/galletas_cafe.png",
        category: "dulces",
        tag: "Artesanal"
    },
    {
        id: 5,
        title: "Alfajores de Café (x6)",
        description: "Caja por 6 unidades de alfajores tradicionales o de café. ($3.000 la unidad).",
        price: "$18.000",
        image: "Fotos/alfajores_cafe.png",
        category: "dulces",
        tag: "Gourmet"
    },
    {
        id: 6,
        title: "Chocolates con Café",
        description: "Delicioso frasco de chocolates artesanales rellenos con reducción de café.",
        price: "$12.000",
        image: "Fotos/chocolates_cafe.png",
        category: "chocolates",
        tag: "Premium"
    },
    {
        id: 7,
        title: "Chocolates con Uchuva",
        description: "Frasco de chocolates oscuros rellenos con exquisitas uchuvas seleccionadas.",
        price: "$12.000",
        image: "Fotos/chocolates_uchuva.png",
        category: "chocolates",
        tag: "Exótico"
    }
];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');

// State
let cartItems = 0;

// Render Products
function renderProducts(category = 'all') {
    productGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
        
    filteredProducts.forEach((product, index) => {
        const delay = index * 0.1; // Staggered animation delay
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${delay}s`;
        
        card.innerHTML = `
            <div class="img-container">
                <span class="category-tag">${product.tag}</span>
                <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <button class="add-to-cart" onclick="addToCart(this)" aria-label="Añadir ${product.title} al carrito">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        productGrid.appendChild(card);
    });
}

// Add to Cart Interaction
window.addToCart = function(btn) {
    if(btn.classList.contains('added')) return;
    
    // Update Cart Count
    cartItems++;
    cartCount.textContent = cartItems;
    
    // Button Animation
    btn.classList.add('added');
    btn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;
    
    // Show Toast
    showToast();
    
    // Reset Button after delay
    setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
        `;
    }, 2000);
}

// Toast Notification
let toastTimeout;
function showToast() {
    clearTimeout(toastTimeout);
    toast.classList.add('show');
    
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');
        
        // Filter products
        const category = btn.getAttribute('data-category');
        
        // Add exit animation to current cards
        const currentCards = document.querySelectorAll('.product-card');
        currentCards.forEach(card => {
            card.style.animation = 'none';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
        });
        
        // Render new products after short delay
        setTimeout(() => {
            renderProducts(category);
        }, 300);
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
