// ── STATE ──
let products = CONFIG.products;
let cart = [];
let activeFilter = 'all';
let searchQuery = '';

// ── INIT ──
function init() {
  applyConfig();
  renderProducts();
  setupScrollNav();
}

// ── APPLY CONFIG ──
function applyConfig() {
  const c = CONFIG;

  // Apply accent color
  document.documentElement.style.setProperty('--accent', c.accentColor);
  document.documentElement.style.setProperty('--accent2', adjustColor(c.accentColor, -20));

  // Brand
  document.getElementById('pageTitle').textContent = c.storeName;
  document.getElementById('navLogo').innerHTML = c.storeName.replace('Store', '<span>Store</span>');
  document.getElementById('footerLogo').textContent = c.storeName;
  document.getElementById('footerCopy').textContent = `© 2024 ${c.storeName} · Tous droits réservés`;

  // Hero
  document.getElementById('heroSub').textContent = c.heroSub;

  // Stats
  if (c.stats) {
    c.stats.forEach((s, i) => {
      const el = document.getElementById('s' + (i+1) + 'v');
      const ll = document.getElementById('s' + (i+1) + 'l');
      if (el) el.textContent = s.value;
      if (ll) ll.textContent = s.label;
    });
  }

  // Contact
  document.getElementById('waCard').href = 'https://wa.me/' + c.whatsapp;
  document.getElementById('igCard').href = c.instagram;
  document.getElementById('igHandleText').textContent = c.instagramHandle;
  document.getElementById('telCard').href = 'tel:' + c.phone.replace(/\s/g, '');
  document.getElementById('telText').textContent = c.phone;
  document.getElementById('footerIG').href = c.instagram;
  document.getElementById('footerIG').textContent = '📸 ' + c.instagramHandle;
  document.getElementById('footerWA').href = 'https://wa.me/' + c.whatsapp;

  // About badge
  const statBadge = c.stats && c.stats[0] ? c.stats[0].value : '500+';
  document.getElementById('aboutBadgeNum').textContent = statBadge;

  // Brand filters
  const brands = [...new Set(products.map(p => p.brand))];
  const filterBar = document.getElementById('filterBar');
  filterBar.innerHTML = `
    <button class="filter-pill active" data-filter="all">Tout</button>
    <button class="filter-pill" data-filter="homme">Homme</button>
    <button class="filter-pill" data-filter="femme">Femme</button>
    <button class="filter-pill" data-filter="promo">🔥 Promo</button>
    ${brands.map(b => `<button class="filter-pill" data-filter="${b.toLowerCase()}">${b}</button>`).join('')}
  `;
  filterBar.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      filterBar.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });
}

// ── RENDER PRODUCTS ──
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  let filtered = products;

  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.brand.toLowerCase().includes(searchQuery)
    );
  } else if (activeFilter !== 'all') {
    if (activeFilter === 'promo') {
      filtered = filtered.filter(p => p.promo);
    } else if (activeFilter === 'homme' || activeFilter === 'femme') {
      filtered = filtered.filter(p => p.gender === activeFilter);
    } else {
      filtered = filtered.filter(p => p.brand.toLowerCase().includes(activeFilter));
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--muted);padding:60px;text-align:center;grid-column:1/-1">Aucun produit trouvé.</p>';
    return;
  }

  const discount = (p) => p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  grid.innerHTML = `<div class="products-grid-real">${filtered.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="card-img">
        ${p.image_url
          ? `<img src="${p.image_url}" alt="${p.name}" loading="lazy"/>`
          : `<div class="placeholder">⌚</div>`
        }
        <div class="badge-row">
          ${p.promo && p.oldPrice ? `<span class="badge badge-promo">-${discount(p)}%</span>` : ''}
          ${p.stock === 0 ? `<span class="badge badge-out">Épuisé</span>` : ''}
          ${p.isNew && p.stock > 0 ? `<span class="badge badge-new">Nouveau</span>` : ''}
        </div>
        <div class="quick-view">Voir détails</div>
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-bottom">
          <div class="price-wrap">
            <span class="card-price">${p.stock === 0 ? 'Épuisé' : Number(p.price).toLocaleString('fr-DZ') + ' DA'}</span>
            ${p.oldPrice && p.stock > 0 ? `<span class="card-old-price">${Number(p.oldPrice).toLocaleString('fr-DZ')} DA</span>` : ''}
          </div>
          <span class="card-gender">${p.gender === 'homme' ? 'Homme' : 'Femme'}</span>
        </div>
        <button class="add-btn" ${p.stock === 0 ? 'disabled' : ''} onclick="event.stopPropagation();addToCart(${p.id})">
          ${p.stock === 0 ? 'Épuisé' : '🛒 Ajouter au panier'}
        </button>
      </div>
    </div>
  `).join('')}</div>`;
}

// ── SEARCH ──
function searchProducts(q) {
  searchQuery = q.toLowerCase().trim();
  renderProducts();
}

function toggleSearch() {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    document.getElementById('searchInput').focus();
  } else {
    searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderProducts();
  }
}

// ── FILTER BY PROMO ──
function filterByPromo() {
  activeFilter = 'promo';
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  const promoBtn = document.querySelector('[data-filter="promo"]');
  if (promoBtn) promoBtn.classList.add('active');
  renderProducts();
}

// ── MODAL ──
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const inStock = p.stock > 0;
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-img">
      ${p.image_url ? `<img src="${p.image_url}" alt="${p.name}"/>` : '⌚'}
    </div>
    <div class="modal-info">
      <div class="modal-brand">${p.brand}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-gender">${p.gender === 'homme' ? 'Pour Homme' : 'Pour Femme'}</div>
      <div class="modal-prices">
        <span class="modal-price">${Number(p.price).toLocaleString('fr-DZ')} DA</span>
        ${p.oldPrice ? `<span class="modal-old">${Number(p.oldPrice).toLocaleString('fr-DZ')} DA</span>` : ''}
        ${discount > 0 ? `<span class="modal-discount">-${discount}%</span>` : ''}
      </div>
      <div class="modal-stock ${inStock ? 'in' : 'out'}">
        ${inStock ? `✅ En stock — ${p.stock} disponible${p.stock > 1 ? 's' : ''}` : '❌ Épuisé'}
      </div>
      <button class="modal-add-btn" ${!inStock ? 'disabled' : ''} onclick="addToCart(${p.id});closeModal()">
        🛒 ${inStock ? 'Ajouter au panier' : 'Épuisé'}
      </button>
      <button class="modal-wa-btn" onclick="orderViaWhatsApp('${p.name}', ${p.price})">
        💬 Commander sur WhatsApp
      </button>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ── CART ──
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || p.stock === 0) return;
  const existing = cart.find(x => x.id === id);
  if (existing) { existing.qty += 1; } else { cart.push({ ...p, qty: 1 }); }
  updateCartUI();
  showToast('✅ ' + p.name + ' ajouté au panier');
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);

  const itemsEl = document.getElementById('cartItems');
  const footEl = document.getElementById('cartFoot');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty"><p>🛒</p><p>Votre panier est vide</p></div>';
    footEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-img">
        ${item.image_url ? `<img src="${item.image_url}" alt="${item.name}"/>` : '⌚'}
      </div>
      <div class="ci-info">
        <div class="ci-brand">${item.brand}</div>
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">${Number(item.price).toLocaleString('fr-DZ')} DA × ${item.qty}</div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  footEl.innerHTML = `
    <div class="cart-total">
      <span>Total</span>
      <strong>${total.toLocaleString('fr-DZ')} DA</strong>
    </div>
    <button class="cart-wa-btn" onclick="orderCartViaWhatsApp()">
      💬 Commander sur WhatsApp
    </button>
  `;
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
  document.body.style.overflow = document.getElementById('cartSidebar').classList.contains('open') ? 'hidden' : '';
}

// ── WHATSAPP ORDER ──
function orderViaWhatsApp(productName, price) {
  const msg = encodeURIComponent(
    `Bonjour ! Je souhaite commander :\n\n` +
    `🕐 *${productName}*\n` +
    `💰 Prix : ${Number(price).toLocaleString('fr-DZ')} DA\n\n` +
    `Merci de me confirmer la disponibilité et le délai de livraison.`
  );
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, '_blank');
}

function orderCartViaWhatsApp() {
  if (cart.length === 0) return;
  const items = cart.map(i => `• ${i.name} × ${i.qty} = ${Number(i.price * i.qty).toLocaleString('fr-DZ')} DA`).join('\n');
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const msg = encodeURIComponent(
    `Bonjour ! Je souhaite passer la commande suivante :\n\n${items}\n\n` +
    `💰 *Total : ${total.toLocaleString('fr-DZ')} DA*\n\n` +
    `Merci de me confirmer la disponibilité.`
  );
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, '_blank');
}

// ── ORDER FORM ──
async function submitOrder() {
  const name = document.getElementById('orderName').value.trim();
  const phone = document.getElementById('orderPhone').value.trim();
  const wilaya = document.getElementById('orderWilaya').value.trim();
  const note = document.getElementById('orderNote').value.trim();

  if (!name || !phone || !wilaya) {
    showToast('⚠️ Veuillez remplir tous les champs');
    return;
  }

  const order = { name, phone, wilaya, note, timestamp: new Date().toISOString() };

  // Save to Firebase (if configured)
  await saveOrderToFirebase(order);

  // Also send via WhatsApp
  const msg = encodeURIComponent(
    `🛍️ *Nouvelle commande*\n\n` +
    `👤 Nom : ${name}\n` +
    `📞 Téléphone : ${phone}\n` +
    `📍 Wilaya : ${wilaya}\n` +
    `📝 Notes : ${note || 'Aucune'}`
  );
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, '_blank');
  showToast('✅ Commande envoyée !');

  document.getElementById('orderName').value = '';
  document.getElementById('orderPhone').value = '';
  document.getElementById('orderWilaya').value = '';
  document.getElementById('orderNote').value = '';
}

// ── SCROLL NAV ──
function setupScrollNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

// ── COLOR UTILITY ──
function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

// ── START ──
init();
