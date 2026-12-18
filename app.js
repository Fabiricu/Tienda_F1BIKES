  // ─── DATA ───
  const products = [
    {
      id: 1, name: 'Climber SL 9', category: 'road', type: 'Carretera',
      price: 7299, oldPrice: 8500, badge: 'Más vendida', badgeClass: 'gold',
      color1: '#e63025', color2: '#f0ede8'
    },
    {
      id: 2, name: 'Aero Race 7', category: 'road', type: 'Carretera',
      price: 5499, oldPrice: null, badge: null, badgeClass: '',
      color1: '#f0ede8', color2: '#8a8a8a'
    },
    {
      id: 3, name: 'TT Chrono X', category: 'tt', type: 'Contrarreloj',
      price: 8900, oldPrice: null, badge: 'Nuevo', badgeClass: 'new',
      color1: '#e63025', color2: '#f5c400'
    },
    {
      id: 4, name: 'Track Sprint Elite', category: 'track', type: 'Pista',
      price: 3799, oldPrice: 4200, badge: '-10%', badgeClass: '',
      color1: '#f0ede8', color2: '#e63025'
    },
    {
      id: 5, name: 'Endurance Pro Carbon', category: 'road', type: 'Carretera',
      price: 4299, oldPrice: null, badge: null, badgeClass: '',
      color1: '#2a2a2a', color2: '#e63025'
    },
    {
      id: 6, name: 'Pista Purist 60', category: 'track', type: 'Pista',
      price: 2499, oldPrice: null, badge: null, badgeClass: '',
      color1: '#f5c400', color2: '#0a0a0a'
    }
  ];

  function bikeSVG(c1, c2) {
    return `<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="195" r="75" fill="none" stroke="#2a2a2a" stroke-width="12"/>
      <circle cx="110" cy="195" r="7" fill="${c1}"/>
      <g stroke="#1e1e1e" stroke-width="1.2" opacity="0.5">
        <line x1="110" y1="120" x2="110" y2="188"/><line x1="110" y1="202" x2="110" y2="270"/>
        <line x1="35" y1="195" x2="103" y2="195"/><line x1="117" y1="195" x2="185" y2="195"/>
        <line x1="57" y1="142" x2="104" y2="189"/><line x1="116" y1="201" x2="163" y2="248"/>
        <line x1="163" y1="142" x2="116" y2="189"/><line x1="104" y1="201" x2="57" y2="248"/>
      </g>
      <circle cx="290" cy="195" r="75" fill="none" stroke="#2a2a2a" stroke-width="12"/>
      <circle cx="290" cy="195" r="7" fill="${c1}"/>
      <g stroke="#1e1e1e" stroke-width="1.2" opacity="0.5">
        <line x1="290" y1="120" x2="290" y2="188"/><line x1="290" y1="202" x2="290" y2="270"/>
        <line x1="215" y1="195" x2="283" y2="195"/><line x1="297" y1="195" x2="365" y2="195"/>
        <line x1="237" y1="142" x2="284" y2="189"/><line x1="296" y1="201" x2="343" y2="248"/>
        <line x1="343" y1="142" x2="296" y2="189"/><line x1="284" y1="201" x2="237" y2="248"/>
      </g>
      <line x1="190" y1="90" x2="110" y2="195" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>
      <line x1="192" y1="90" x2="240" y2="90" stroke="${c2}" stroke-width="6" stroke-linecap="round"/>
      <line x1="190" y1="90" x2="185" y2="195" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
      <line x1="110" y1="195" x2="185" y2="195" stroke="${c2}" stroke-width="6" stroke-linecap="round"/>
      <line x1="240" y1="90" x2="290" y2="195" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>
      <line x1="183" y1="72" x2="183" y2="90" stroke="#8a8a8a" stroke-width="5"/>
      <rect x="155" y="64" width="56" height="10" rx="5" fill="${c2}"/>
      <line x1="240" y1="90" x2="258" y2="70" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>
      <path d="M252 65 Q268 58 274 65 Q280 74 274 83" fill="none" stroke="${c2}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="185" cy="195" r="22" fill="none" stroke="${c1}" stroke-width="4"/>
      <circle cx="185" cy="195" r="6" fill="${c1}"/>
    </svg>`;
  }

  let cartItems = [];
  let currentFilter = 'all';

  function renderProducts(list) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = list.map(p => `
      <div class="product-card" data-cat="${p.category}">
        <div class="product-img">
          ${p.badge ? `<span class="product-badge ${p.badgeClass}">${p.badge}</span>` : ''}
          ${bikeSVG(p.color1, p.color2)}
          <div class="product-overlay">
            <button class="overlay-btn" onclick="addToCart({name:'${p.name}', price:${p.price}, category:'${p.type}'})">
              + Añadir al carrito
            </button>
          </div>
        </div>
        <div class="product-info">
          <p class="product-category">${p.type}</p>
          <p class="product-name">${p.name}</p>
          <div class="product-bottom">
            <div>
              <span class="product-price"><span class="currency">€</span>${p.price.toLocaleString('es-ES')}</span>
              ${p.oldPrice ? `<span class="price-old">€${p.oldPrice.toLocaleString('es-ES')}</span>` : ''}
            </div>
            <button class="add-btn" onclick="addToCart({name:'${p.name}', price:${p.price}, category:'${p.type}'})">+</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => {
      if (b.textContent === btn.textContent) b.classList.add('active');
    });
    // Only toggle the category buttons not sort
    const filterBtns = document.querySelectorAll('.section-header .filter-bar button, .section-header + .filter-bar button');
    currentFilter = cat;
    const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
    renderProducts(filtered);

    // re-add active to this btn
    document.querySelectorAll('.section-header').forEach(sh => {
      sh.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    });
    btn.classList.add('active');
  }

  function sortProducts(method, btn) {
    // Remove active from sibling filter buttons
    btn.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    let base = currentFilter === 'all' ? [...products] : products.filter(p => p.category === currentFilter);
    if (method === 'price-asc') base.sort((a,b) => a.price - b.price);
    if (method === 'price-desc') base.sort((a,b) => b.price - a.price);
    renderProducts(base);
  }

  // ─── CART ───
  function addToCart(product) {
    const existing = cartItems.find(i => i.name === product.name);
    if (existing) {
      existing.qty++;
    } else {
      cartItems.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast();
  }

  function updateCartUI() {
    const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
    const count = cartItems.reduce((s, i) => s + i.qty, 0);

    document.getElementById('cartBadge').textContent = count;
    document.getElementById('cartTotal').textContent = `€${total.toLocaleString('es-ES')}`;

    const container = document.getElementById('cartItems');
    if (cartItems.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:60px 0; color:var(--silver)">
        <div style="font-size:40px; margin-bottom:16px">🚲</div>
        <p style="font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:16px; letter-spacing:3px; text-transform:uppercase;">Tu carrito está vacío</p>
      </div>`;
    } else {
      container.innerHTML = cartItems.map((item, idx) => `
        <div class="cart-item">
          <div class="ci-img">${bikeSVG('#e63025','#f0ede8')}</div>
          <div class="ci-info">
            <div class="ci-name">${item.name}</div>
            <div style="font-size:11px; letter-spacing:2px; text-transform:uppercase; color:var(--silver); margin-bottom:4px">${item.category}</div>
            <div class="ci-price">€${item.price.toLocaleString('es-ES')}</div>
            <div class="ci-qty">
              <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  function changeQty(idx, delta) {
    cartItems[idx].qty += delta;
    if (cartItems[idx].qty <= 0) cartItems.splice(idx, 1);
    updateCartUI();
  }

  function openCart() {
    document.getElementById('cartOverlay').classList.add('open');
    document.getElementById('cartDrawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    document.getElementById('cartOverlay').classList.remove('open');
    document.getElementById('cartDrawer').classList.remove('open');
    document.body.style.overflow = '';
  }

  function showToast() {
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
  }

  // Init
  renderProducts(products);
  updateCartUI();

  // Smooth reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card, .testimonial, .cat-card, .spec-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
