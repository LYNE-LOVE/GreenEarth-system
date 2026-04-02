/*GREENEARTH — com.js*/
'use strict';

/*PRODUCTS DATASET — images/ */
const products = [
  { id:1,  name:"Eco Stylish Pendant Light",           price:2500,  category:"Lighting",   image:"images/pendant.jpeg",     desc:"Sustainable  pendant light with warm LED glow. FSC-certified, handcrafted by local artisans.",         rating:4.8, tags:["bestseller","eco"],         featured:true,  sale:0  },
  { id:2,  name:"Rattan Coffee Table",       price:8500,  category:"Furniture",  image:"images/coffeetable.jpeg",    desc:"Handwoven rattan coffee table with natural finish. Sturdy, lightweight and sustainably sourced.",         rating:4.9, tags:["bestseller","furniture"],  featured:true,  sale:15 },
  { id:3,  name:"Organic Cotton Throw",      price:3200,  category:"Textiles",   image:"images/throw.jpeg",    desc:"GOTS-certified organic cotton throw. Super soft, naturally dyed in warm earth tones.",                   rating:4.7, tags:["eco"],                     featured:false, sale:0  },
  { id:4,  name:"Hemp Wall Art",             price:1800,  category:"Decor",      image:"images/art.jpeg",   desc:"Handcrafted macramé hemp wall hanging. Each piece is unique — adds natural boho charm.",                rating:4.6, tags:["easter","eco"],           featured:true,  sale:20 },
  { id:5,  name:"Recycled Glass Vase Set",   price:1200,  category:"Decor",      image:"images/vase.jpeg",      desc:"Set of 3 hand-blown recycled glass vases. Each piece unique, eco-friendly and beautifully minimal.",    rating:4.5, tags:["flash","eco"],            featured:false, sale:25 },
  { id:6,  name:"Teak Wood Floating Shelf",  price:4500,  category:"Furniture",  image:"images/shelf.jpeg",      desc:"Solid reclaimed teak floating shelf. Sanded smooth, oiled finish. Built to last generations.",           rating:4.9, tags:["bestseller","furniture"], featured:false, sale:0  },
  { id:7,  name:"Solar Fairy Lights",        price:2200,  category:"Lighting",   image:"images/solar.jpeg",    desc:"100% solar powered fairy lights. 5m warm-white LEDs on recycled copper wire. Weather resistant.",        rating:4.7, tags:["eco"],                    featured:true,  sale:0  },
  { id:8,  name:"Palm Leaf Basket Set",      price:1500,  category:"Storage",    image:"images/palm.jpeg",      desc:"Nesting set of  hand-woven palm leaf baskets. Biodegradable, great for blankets or laundry.",          rating:4.8, tags:["easter","eco"],           featured:false, sale:10 },
  { id:9,  name:"Lounge Chair — Rattan",     price:18500, category:"Furniture",  image:"images/longechair.jpeg",    desc:"Ergonomic rattan lounge chair with plush linen cushion. Sustainably sourced, handwoven frame.",          rating:4.8, tags:["bestseller","furniture"], featured:true,  sale:0  },
  { id:10, name:"Jute Floor Rug",            price:6500,  category:"Textiles",   image:"images/rug.jpeg",        desc:"Hand-loomed jute rug with natural earth-tone patterns. Biodegradable, durable and non-slip.",            rating:4.4, tags:["eco"],                    featured:false, sale:0  },
  { id:11, name:"Soy Wax Candle Set",        price:2200,  category:"Decor",      image:"images/candle.jpeg",      desc:"Set of 3 hand-poured soy candles with cotton wicks. Scents: cedarwood, bergamot, eucalyptus.",           rating:4.8, tags:["bestseller","easter","eco"], featured:true, sale:0 },
  { id:12, name:"Bamboo Dining Table",       price:32000, category:"Furniture",  image:"images/dinning.jpeg",    desc:"Solid bamboo dining table seats 6. FSC-certified, minimalist design for any eco-conscious home.",         rating:4.6, tags:["furniture","eco"],        featured:false, sale:0  },
  { id:13, name:"Linen Cushion Set",         price:4800,  category:"Textiles",   image:"images/pillow.jpeg",     desc:"Set of 4 natural linen cushion covers in earth tones. Machine washable, zip closure.",                   rating:4.3, tags:["eco"],                    featured:false, sale:10 },
  { id:14, name:"Terracotta Vase Set",       price:3600,  category:"Decor",      image:"images/plant.jpeg", desc:"Set of 3 hand-thrown terracotta vases in graduating sizes. Perfect for dried florals.",                 rating:4.5, tags:["bestseller","easter"],    featured:false, sale:0  },
  { id:15, name:"Seagrass Storage Baskets",  price:5600,  category:"Storage",    image:"images/seagrass.jpeg", desc:"Nesting set of 3 hand-woven seagrass baskets. Fully biodegradable, perfect for any room.",              rating:4.7, tags:["eco","bestseller"],       featured:false, sale:0  },
  { id:16, name:"Snake Plant in Pot",        price:2400,  category:"Plants",     image:"images/snakeplant.jpeg",     desc:"Hardy Sansevieria in a hand-painted terracotta pot. Excellent air purifier, very low maintenance.",      rating:4.8, tags:["bestseller","eco"],       featured:true,  sale:0  },
  { id:17, name:"Cork Storage Box Set",      price:4200,  category:"Storage",    image:"images/cork.jpeg",        desc:"Set of 3 stackable cork storage boxes with linen lids. Naturally antimicrobial and lightweight.",        rating:4.5, tags:["eco"],                    featured:false, sale:0  },
  { id:18, name:"Fiddle Leaf Fig Tree",      price:4500,  category:"Plants",     image:"images/figtree.jpeg",     desc:"Statement fiddle leaf fig in a woven seagrass planter. The ultimate eco-chic focal piece.",              rating:4.6, tags:["bestseller"],             featured:false, sale:20 },
  { id:19, name:"Hemp Rope Table Lamp",      price:7200,  category:"Lighting",   image:"images/lamp.jpeg",       desc:"Artisan table lamp with hemp rope base and linen shade. Warm ambient light for bedside or desk.",        rating:4.4, tags:["eco"],                    featured:false, sale:0  },
  { id:20, name:"Linen Storage Ottoman",     price:8900,  category:"Furniture",  image:"images/ottoman.jpeg",         desc:"Multi-function ottoman with hidden storage. Natural linen fabric, sustainably dyed. Doubles as table.",  rating:4.5, tags:["furniture","bestseller"], featured:false, sale:0  },
];

const CAT_ICONS = { Furniture:'🛋️', Textiles:'🧶', Decor:'🪴', Lighting:'💡', Storage:'🧺', Plants:'🌿' };

/* STATE */
let cart = [], wishlist = [], recentSearches = [];
let currentFilters = { search:'', category:'', minPrice:0, maxPrice:Infinity, sort:'name-asc' };
let currentView = 'home', previousView = 'home';
let selectedProduct = null, detailQty = 1, modalProduct = null;
let orders = [], filteredProducts = [];

/* INIT*/
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
  loadState();
  attachGlobalEvents();
  updateBadges();
  startCountdown();
  showView('home');
  setTimeout(() => {
    const deal = products.find(p => p.sale > 0);
    if (deal) showDealModal(deal.id);
  }, 3000);
}

/*  VIEWS */
function showView(viewId) {
  previousView = currentView;
  currentView  = viewId;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const el = document.getElementById('view-' + viewId);
  if (el) el.classList.add('active');
  document.querySelectorAll('.bnav-btn').forEach(b => b.classList.remove('active'));
  const bnavEl = document.getElementById('bnav-' + viewId);
  if (bnavEl) bnavEl.classList.add('active');
  if (viewId === 'home')      renderHome();
  if (viewId === 'catalogue') renderCatalogue();
  if (viewId === 'cart')      renderCart();
  if (viewId === 'wishlist')  renderWishlist();
  if (viewId === 'checkout')  renderCheckoutPreview();
  window.scrollTo(0, 0);
}

function goBack() { showView(previousView || 'catalogue'); }

/* ══ HOME ══ */
function renderHome() {
  renderFeatured();
  renderBestsellers();
  renderEasterDeals();
  renderCategories();
  renderRecentSearches();
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (grid) grid.innerHTML = products.filter(p => p.featured).slice(0, 4).map(p => productCardHTML(p)).join('');
}

function renderBestsellers() {
  const grid = document.getElementById('bestsellerGrid');
  if (grid) grid.innerHTML = [...products].sort((a,b) => b.rating - a.rating).slice(0, 6).map(p => productCardHTML(p)).join('');
}

function renderEasterDeals() {
  const el = document.getElementById('easterDeals');
  if (!el) return;
  const deals = products.filter(p => p.tags.includes('easter')).slice(0, 3);
  el.innerHTML = deals.map(p => `
    <div class="deal-mini-card" onclick="showDealModal(${p.id})">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="d-name">${p.name}</div>
      <div class="d-price">KES ${salePrice(p).toLocaleString()}</div>
    </div>`).join('');
}

function renderCategories() {
  const el = document.getElementById('homeCatGrid');
  if (!el) return;
  const cats = [...new Set(products.map(p => p.category))];
  el.innerHTML = cats.map(cat => `
    <div class="cat-card" onclick="filterAndShowCatalogue('${cat}')">
      <div class="cat-icon">${CAT_ICONS[cat] || '📦'}</div>
      <div class="cat-name">${cat}</div>
      <div class="cat-count">${products.filter(p => p.category === cat).length} items</div>
    </div>`).join('');
}

function renderRecentSearches() {
  const section = document.getElementById('recentSearchSection');
  const tags    = document.getElementById('recentSearchTags');
  if (!section || !tags) return;
  if (recentSearches.length) {
    tags.innerHTML = recentSearches.slice(0, 8).map(term =>
      `<span class="recent-tag" onclick="executeSearch('${term}')">${term}</span>`
    ).join('');
    section.style.display = 'block';
  } else {
    section.style.display = 'none';
  }
}

function clearRecentSearches() {
  recentSearches = [];
  saveState();
  renderRecentSearches();
}

/*  CATALOGUE */
function renderCatalogue() {
  renderCategoryFilters();
  renderTagFilters();
  applyFilters();
}

function renderCategoryFilters() {
  const el = document.getElementById('categoryFilters');
  if (!el) return;
  const cats = [...new Set(products.map(p => p.category))];
  el.innerHTML = cats.map(cat => `
    <div class="filter-option">
      <input type="checkbox" id="fc_${cat}" value="${cat}"
        ${currentFilters.category === cat ? 'checked' : ''}
        onchange="onCategoryFilterChange('${cat}', this.checked)">
      <label for="fc_${cat}">${CAT_ICONS[cat]||'📦'} ${cat} (${products.filter(p=>p.category===cat).length})</label>
    </div>`).join('');
}

function renderTagFilters() {
  const el = document.getElementById('tagFilters');
  if (!el) return;
  const allTags = [...new Set(products.flatMap(p => p.tags))];
  el.innerHTML = allTags.map(tag => `
    <div class="filter-option">
      <input type="checkbox" id="ft_${tag}" value="${tag}" onchange="applyFilters()">
      <label for="ft_${tag}">${tag}</label>
    </div>`).join('');
}

function onCategoryFilterChange(cat, checked) {
  currentFilters.category = checked ? cat : '';
  document.querySelectorAll('#categoryFilters input[type="checkbox"]').forEach(cb => {
    if (cb.value !== cat) cb.checked = false;
  });
  applyFilters();
}

function applyFilters() {
  let data = [...products];
  const searchEl = document.getElementById('catalogueSearch');
  const search = (searchEl ? searchEl.value : currentFilters.search).toLowerCase().trim();
  if (search) data = data.filter(p =>
    p.name.toLowerCase().includes(search) ||
    p.desc.toLowerCase().includes(search) ||
    p.category.toLowerCase().includes(search)
  );
  if (currentFilters.category)
    data = data.filter(p => p.category === currentFilters.category);
  const minEl = document.getElementById('minPrice');
  const maxEl = document.getElementById('maxPrice');
  const minP  = parseFloat(minEl ? minEl.value : 0) || 0;
  const maxP  = parseFloat(maxEl ? maxEl.value : Infinity) || Infinity;
  data = data.filter(p => salePrice(p) >= minP && salePrice(p) <= maxP);
  const checkedTags = [...(document.querySelectorAll('#tagFilters input:checked') || [])].map(cb => cb.value);
  if (checkedTags.length) data = data.filter(p => checkedTags.some(t => p.tags.includes(t)));
  const sortEl = document.getElementById('sortSelect');
  const sort   = sortEl ? sortEl.value : currentFilters.sort;
  if (sort === 'price-asc')  data.sort((a,b) => salePrice(a) - salePrice(b));
  if (sort === 'price-desc') data.sort((a,b) => salePrice(b) - salePrice(a));
  if (sort === 'name-asc')   data.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === 'name-desc')  data.sort((a,b) => b.name.localeCompare(a.name));
  if (sort === 'rating')     data.sort((a,b) => b.rating - a.rating);
  filteredProducts = data;
  const grid  = document.getElementById('catalogueGrid');
  const empty = document.getElementById('catalogueEmpty');
  const count = document.getElementById('resultCount');
  if (!grid) return;
  if (data.length) {
    grid.innerHTML = data.map(p => productCardHTML(p)).join('');
    if (empty) empty.style.display = 'none';
  } else {
    grid.innerHTML = '';
    if (empty) empty.style.display = 'block';
  }
  if (count) count.textContent = data.length + ' product' + (data.length !== 1 ? 's' : '');
}

function resetFilters() {
  currentFilters = { search:'', category:'', minPrice:0, maxPrice:Infinity, sort:'name-asc' };
  ['catalogueSearch','minPrice','maxPrice'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  const sortEl = document.getElementById('sortSelect');
  if (sortEl) sortEl.value = '';
  document.querySelectorAll('#categoryFilters input, #tagFilters input').forEach(cb => cb.checked = false);
  applyFilters();
}

function filterAndShowCatalogue(cat) {
  currentFilters.category = cat;
  showView('catalogue');
}

function toggleFilterSidebar() {
  document.getElementById('filterSidebar').classList.toggle('open');
}

/* PRODUCT CARD HTML */
function productCardHTML(p) {
  const sp     = salePrice(p);
  const inWish = wishlist.some(w => w.id === p.id);
  const stars  = '⭐'.repeat(Math.round(p.rating)) + ` ${p.rating}`;
  const badges = p.tags.map(t => `<span class="tag tag-${t}">${t}</span>`).join('');
  return `
    <div class="product-card" onclick="showProductDetail(${p.id})">
      ${p.sale ? `<div class="sale-ribbon">-${p.sale}%</div>` : ''}
      <img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-card-body">
        <div class="product-card-cat">${p.category}</div>
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-rating">${stars}</div>
        <div class="product-card-price">
          KES ${sp.toLocaleString()}
          ${p.sale ? `<span class="product-card-old-price">KES ${p.price.toLocaleString()}</span>` : ''}
        </div>
        <div class="product-card-tags">${badges}</div>
        <div class="product-card-actions" onclick="event.stopPropagation()">
          <button class="btn-cart" onclick="addToCart(${p.id})">🛒 Add</button>
          <button class="btn-wish ${inWish ? 'active' : ''}" onclick="toggleWishlist(${p.id})" title="${inWish?'Remove':'Save'}">❤️</button>
        </div>
      </div>
    </div>`;
}

/* PRODUCT DETAIL*/
function showProductDetail(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  selectedProduct = p; detailQty = 1;
  const sp = salePrice(p);
  const inWish = wishlist.some(w => w.id === id);
  document.getElementById('detailImg').src          = p.image;
  document.getElementById('detailImg').alt          = p.name;
  document.getElementById('detailCategory').textContent = p.category;
  document.getElementById('detailName').textContent = p.name;
  document.getElementById('detailRating').innerHTML = '⭐'.repeat(Math.round(p.rating)) + ` ${p.rating}`;
  document.getElementById('detailDesc').textContent = p.desc;
  document.getElementById('detailPrice').innerHTML  =
    `KES ${sp.toLocaleString()}` +
    (p.sale ? ` <span style="font-size:1rem;color:var(--b4);text-decoration:line-through;margin-left:0.5rem">KES ${p.price.toLocaleString()}</span>` : '');
  document.getElementById('detailQty').textContent  = 1;
  document.getElementById('detailBadges').innerHTML = p.tags.map(t => `<span class="tag tag-${t}">${t}</span>`).join('');
  const wb = document.getElementById('detailWishBtn');
  wb.textContent = inWish ? '❤️ Saved' : '❤️ Save';
  wb.className   = 'btn-wishlist' + (inWish ? ' active' : '');
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  document.getElementById('relatedGrid').innerHTML = related.map(x => productCardHTML(x)).join('');
  showView('detail');
}

function changeDetailQty(delta) {
  detailQty = Math.max(1, detailQty + delta);
  document.getElementById('detailQty').textContent = detailQty;
}

function addDetailToCart() {
  if (!selectedProduct) return;
  addToCart(selectedProduct.id, detailQty);
}

function toggleDetailWishlist() {
  if (!selectedProduct) return;
  toggleWishlist(selectedProduct.id);
  const inWish = wishlist.some(w => w.id === selectedProduct.id);
  const wb = document.getElementById('detailWishBtn');
  wb.textContent = inWish ? '❤️ Saved' : '❤️ Save';
  wb.className   = 'btn-wishlist' + (inWish ? ' active' : '');
}

/* CART*/
function addToCart(id, qty = 1) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id: prod.id, qty });
  saveState(); updateBadges();
  showToast(`✅ ${prod.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveState(); updateBadges(); renderCart();
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveState(); renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = products.find(x => x.id === item.id);
    return p ? sum + salePrice(p) * item.qty : sum;
  }, 0);
}

function renderCart() {
  const itemsEl   = document.getElementById('cartItems');
  const emptyEl   = document.getElementById('cartEmpty');
  const summaryEl = document.getElementById('summaryRows');
  const totalEl   = document.getElementById('cartTotal');
  if (!itemsEl) return;
  if (!cart.length) {
    itemsEl.innerHTML = '';
    if (emptyEl)   emptyEl.style.display  = 'block';
    if (summaryEl) summaryEl.innerHTML = '';
    if (totalEl)   totalEl.textContent  = 'KES 0';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  itemsEl.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return '';
    const sp = salePrice(p), lineTotal = sp * item.qty;
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${p.image}" alt="${p.name}" onclick="showProductDetail(${p.id})">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-cat">${p.category}</div>
          <div class="cart-item-price">KES ${sp.toLocaleString()} each</div>
        </div>
        <div class="cart-item-controls">
          <button class="cart-qty-btn" onclick="changeCartQty(${p.id}, -1)">−</button>
          <span class="cart-qty-val">${item.qty}</span>
          <button class="cart-qty-btn" onclick="changeCartQty(${p.id}, 1)">+</button>
          <span class="cart-line-total">KES ${lineTotal.toLocaleString()}</span>
          <button class="cart-remove-btn" onclick="removeFromCart(${p.id})">Remove</button>
        </div>
      </div>`;
  }).join('');
  if (summaryEl) {
    summaryEl.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);
      if (!p) return '';
      return `<div class="summary-row"><span>${p.name} × ${item.qty}</span><span>KES ${(salePrice(p)*item.qty).toLocaleString()}</span></div>`;
    }).join('');
  }
  if (totalEl) totalEl.textContent = 'KES ' + getCartTotal().toLocaleString();
}

/* WISHLIST */
function toggleWishlist(id) {
  const idx = wishlist.findIndex(w => w.id === id);
  const p   = products.find(x => x.id === id);
  if (idx > -1) { wishlist.splice(idx, 1); showToast('💔 Removed from wishlist'); }
  else { wishlist.push({ id }); if (p) showToast(`❤️ ${p.name} saved!`); }
  saveState(); updateBadges();
  document.querySelectorAll('.btn-wish').forEach(btn => {
    const match = btn.getAttribute('onclick')?.match(/toggleWishlist\((\d+)\)/);
    if (match) btn.classList.toggle('active', wishlist.some(w => w.id === +match[1]));
  });
}

function renderWishlist() {
  const grid  = document.getElementById('wishlistGrid');
  const empty = document.getElementById('wishlistEmpty');
  if (!grid) return;
  if (!wishlist.length) { grid.innerHTML = ''; if (empty) empty.style.display = 'block'; return; }
  if (empty) empty.style.display = 'none';
  const items = products.filter(p => wishlist.some(w => w.id === p.id));
  grid.innerHTML = items.map(p => productCardHTML(p)).join('');
}

/* DEAL MODAL  */
function showDealModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalProduct = p;
  const sp = salePrice(p);
  document.getElementById('modalImg').src           = p.image;
  document.getElementById('modalName').textContent  = p.name;
  document.getElementById('modalDesc').textContent  = p.desc;
  document.getElementById('modalPrice').textContent = `KES ${sp.toLocaleString()}` + (p.sale ? ` (${p.sale}% off!)` : '');
  document.getElementById('dealModal').style.display = 'flex';
}

function closeDealModal() {
  document.getElementById('dealModal').style.display = 'none';
  modalProduct = null;
}

function addModalToCart() {
  if (modalProduct) addToCart(modalProduct.id);
  closeDealModal();
}

document.getElementById('dealModal').addEventListener('click', function(e) {
  if (e.target === this) closeDealModal();
});

/*SEARCH */
function handleNavSearch(term) {
  currentFilters.search = term;
  if (currentView === 'catalogue') {
    const el = document.getElementById('catalogueSearch');
    if (el) el.value = term;
    applyFilters();
  }
}

function executeNavSearch() {
  const term = document.getElementById('navSearch').value.trim();
  if (!term) return;
  addToRecent(term);
  currentFilters.search = term;
  const el = document.getElementById('catalogueSearch');
  if (el) el.value = term;
  showView('catalogue');
}

function executeSearch(term) {
  document.getElementById('navSearch').value = term;
  executeNavSearch();
}

function addToRecent(term) {
  recentSearches = [term, ...recentSearches.filter(s => s !== term)].slice(0, 10);
  saveState();
}

/*  CHECKOUT  */
function renderCheckoutPreview() {
  document.getElementById('checkoutStep1').style.display = 'block';
  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep3').style.display = 'none';
  setCheckoutStep(1);
  const previewEl = document.getElementById('checkoutPreview');
  const totalEl   = document.getElementById('checkoutTotal');
  if (!previewEl) return;
  previewEl.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="checkout-preview-item">
        <img src="${p.image}" alt="${p.name}">
        <span class="cpv-name">${p.name} × ${item.qty}</span>
        <span class="cpv-price">KES ${(salePrice(p)*item.qty).toLocaleString()}</span>
      </div>`;
  }).join('');
  if (totalEl) totalEl.textContent = 'KES ' + getCartTotal().toLocaleString();
}

function setCheckoutStep(n) {
  [1,2,3].forEach(i => {
    const el = document.getElementById('step' + i + 'ind');
    if (!el) return;
    el.classList.remove('active','done');
    if (i < n)  el.classList.add('done');
    if (i === n) el.classList.add('active');
  });
}

function proceedToReview() {
  if (!validateCheckoutForm()) return;
  const name    = document.getElementById('ckName').value;
  const email   = document.getElementById('ckEmail').value;
  const phone   = document.getElementById('ckPhone').value;
  const address = document.getElementById('ckAddress').value;
  const itemRows = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return '';
    return `<div class="summary-row"><span>${p.name} × ${item.qty}</span><span>KES ${(salePrice(p)*item.qty).toLocaleString()}</span></div>`;
  }).join('');
  document.getElementById('reviewBox').innerHTML = `
    <p class="review-section-title">📋 Delivery Details</p>
    <p><strong>${name}</strong></p>
    <p>${email} · ${phone}</p>
    <p>${address}</p>
    <p class="review-section-title" style="margin-top:1rem">📦 Order Items</p>
    ${itemRows}
    <div class="summary-divider"></div>
    <div class="summary-total"><span>Total</span><span>KES ${getCartTotal().toLocaleString()}</span></div>`;
  document.getElementById('checkoutStep1').style.display = 'none';
  document.getElementById('checkoutStep2').style.display = 'block';
  setCheckoutStep(2);
}

function validateCheckoutForm() {
  const fields = [
    { id:'ckName',    errId:'errName',    label:'Name' },
    { id:'ckEmail',   errId:'errEmail',   label:'Email',  type:'email' },
    { id:'ckPhone',   errId:'errPhone',   label:'Phone',  minLen:9 },
    { id:'ckAddress', errId:'errAddress', label:'Address' },
  ];
  let valid = true;
  fields.forEach(f => {
    const val = document.getElementById(f.id)?.value.trim() || '';
    const err = document.getElementById(f.errId);
    let msg = '';
    if (!val)                                    msg = `⚠ ${f.label} is required`;
    else if (f.type==='email' && !val.includes('@')) msg = `⚠ Valid email required`;
    else if (f.minLen && val.length < f.minLen)  msg = `⚠ Valid phone required`;
    if (err) err.textContent = msg;
    if (msg) valid = false;
  });
  return valid;
}

function backToDetails() {
  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep1').style.display = 'block';
  setCheckoutStep(1);
}

function confirmOrder() {
  const order = {
    id:       'GE-' + Date.now().toString().slice(-6),
    items:    cart.map(i => ({ id:i.id, qty:i.qty })),
    total:    getCartTotal(),
    customer: {
      name:    document.getElementById('ckName').value,
      email:   document.getElementById('ckEmail').value,
      phone:   document.getElementById('ckPhone').value,
      address: document.getElementById('ckAddress').value,
    },
    date: new Date().toLocaleString()
  };
  orders.unshift(order);
  localStorage.setItem('ge_orders', JSON.stringify(orders));
  cart = []; saveState(); updateBadges();
  document.getElementById('confirmMsg').textContent =
    `Thank you, ${order.customer.name}! Your order has been placed.`;
  document.getElementById('confirmDetails').innerHTML = `
    <p>📦 Order #: <strong>${order.id}</strong></p>
    <p>📧 Confirmation: ${order.customer.email}</p>
    <p>📍 Deliver to: ${order.customer.address}</p>
    <p>💰 Total: <strong>KES ${order.total.toLocaleString()}</strong></p>
    <p>🚚 Est. delivery: 2-3 business days</p>`;
  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep3').style.display = 'block';
  setCheckoutStep(3);
}

/*BADGES & TOAST */
function updateBadges() {
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent     = cartCount;
  document.getElementById('wishlistBadge').textContent = wishlist.length;
  const bottom = document.getElementById('cartBadgeBottom');
  if (bottom) bottom.textContent = cartCount;
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/*COUNTDOWN */
function startCountdown() {
  let time = 3600;
  const el = document.getElementById('countdown');
  const tick = () => {
    if (!el) return;
    const h = String(Math.floor(time/3600)).padStart(2,'0');
    const m = String(Math.floor((time%3600)/60)).padStart(2,'0');
    const s = String(time%60).padStart(2,'0');
    el.textContent = `${h}:${m}:${s}`;
    if (time-- > 0) setTimeout(tick, 1000);
    else el.textContent = 'EXPIRED';
  };
  tick();
}

/* STATE PERSISTENCE */
function saveState() {
  localStorage.setItem('ge_cart',    JSON.stringify(cart));
  localStorage.setItem('ge_wish',    JSON.stringify(wishlist));
  localStorage.setItem('ge_recent',  JSON.stringify(recentSearches));
  localStorage.setItem('ge_filters', JSON.stringify(currentFilters));
}

function loadState() {
  try {
    const c = localStorage.getItem('ge_cart');    if (c) cart            = JSON.parse(c);
    const w = localStorage.getItem('ge_wish');    if (w) wishlist         = JSON.parse(w);
    const r = localStorage.getItem('ge_recent');  if (r) recentSearches  = JSON.parse(r);
    const f = localStorage.getItem('ge_filters'); if (f) currentFilters  = JSON.parse(f);
    const o = localStorage.getItem('ge_orders');  if (o) orders          = JSON.parse(o);
  } catch(e) { console.warn('Storage load error:', e); }
}

/*  GLOBAL EVENTS */
function attachGlobalEvents() {
  const catSearch = document.getElementById('catalogueSearch');
  const minP      = document.getElementById('minPrice');
  const maxP      = document.getElementById('maxPrice');
  const sortSel   = document.getElementById('sortSelect');
  if (catSearch) catSearch.addEventListener('input',  () => applyFilters());
  if (minP)      minP.addEventListener('input',       () => applyFilters());
  if (maxP)      maxP.addEventListener('input',       () => applyFilters());
  if (sortSel)   sortSel.addEventListener('change',   () => applyFilters());
}

/*  HELPERS*/
function salePrice(p) {
  return p.sale ? Math.round(p.price * (1 - p.sale / 100)) : p.price;
}