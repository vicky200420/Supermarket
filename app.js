// ── DATA ──
const allProducts = [
  {id:1,  name:'Organic Tomatoes',  cat:'Vegetables', price:49,  orig:null, emoji:'🍅', desc:'500g · Farm fresh'},
  {id:2,  name:'Baby Spinach',      cat:'Vegetables', price:39,  orig:55,   emoji:'🥬', desc:'200g · Organic', sale:true},
  {id:3,  name:'Broccoli',          cat:'Vegetables', price:59,  orig:null, emoji:'🥦', desc:'1 head · Fresh'},
  {id:4,  name:'Carrots',           cat:'Vegetables', price:35,  orig:null, emoji:'🥕', desc:'500g · Local farm'},
  {id:5,  name:'Red Apples',        cat:'Fruits',     price:89,  orig:120,  emoji:'🍎', desc:'1kg · Himachal', sale:true},
  {id:6,  name:'Bananas',           cat:'Fruits',     price:45,  orig:null, emoji:'🍌', desc:'6 pcs · Kerala'},
  {id:7,  name:'Alphonso Mangoes',  cat:'Fruits',     price:149, orig:199,  emoji:'🥭', desc:'1kg · Premium', sale:true},
  {id:8,  name:'Seedless Grapes',   cat:'Fruits',     price:99,  orig:null, emoji:'🍇', desc:'500g · Imported'},
  {id:9,  name:'Full Cream Milk',   cat:'Dairy',      price:62,  orig:null, emoji:'🥛', desc:'1L · Aavin'},
  {id:10, name:'Fresh Paneer',      cat:'Dairy',      price:89,  orig:110,  emoji:'🧀', desc:'200g · Soft', sale:true},
  {id:11, name:'Set Curd',          cat:'Dairy',      price:35,  orig:null, emoji:'🥣', desc:'500g · Natural'},
  {id:12, name:'Amul Butter',       cat:'Dairy',      price:55,  orig:null, emoji:'🧈', desc:'100g · Salted'},
  {id:13, name:'Whole Wheat Bread', cat:'Bakery',     price:45,  orig:null, emoji:'🍞', desc:'400g · Sliced'},
  {id:14, name:'Fresh Croissants',  cat:'Bakery',     price:99,  orig:130,  emoji:'🥐', desc:'4 pcs · Baked daily', sale:true},
  {id:15, name:'Chicken Breast',    cat:'Meat',       price:199, orig:null, emoji:'🍗', desc:'500g · Boneless'},
  {id:16, name:'Farm Eggs',         cat:'Meat',       price:72,  orig:90,   emoji:'🥚', desc:'12 pcs · Free range', sale:true},
  {id:17, name:'Basmati Rice',      cat:'Pantry',     price:129, orig:null, emoji:'🌾', desc:'1kg · Long grain'},
  {id:18, name:'Toor Dal',          cat:'Pantry',     price:110, orig:130,  emoji:'🫘', desc:'500g · Premium', sale:true},
  {id:19, name:'Mustard Oil',       cat:'Pantry',     price:155, orig:null, emoji:'🫙', desc:'1L · Cold pressed'},
  {id:20, name:'Virgin Coconut Oil',cat:'Pantry',     price:175, orig:210,  emoji:'🥥', desc:'500ml · Organic', sale:true},
];

let cart = [];
let filteredProducts = [...allProducts];
let discountAmt = 0;

// ── NAVIGATION ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + id);
  if (navEl) navEl.classList.add('active');
  window.scrollTo({top: 0, behavior: 'smooth'});
  if (id === 'shop') renderShopProducts();
  if (id === 'cart') renderCart();
  if (id === 'home') renderHomeProducts();
}

// ── MOBILE MENU ──
function toggleMenu() {
  const ham = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  ham.classList.toggle('open');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}
function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobile-menu').classList.remove('open');
  document.body.style.overflow = '';
}

// ── SIDEBAR FILTER TOGGLE (mobile) ──
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  sb.classList.toggle('mobile-open');
}

// ── PRODUCT CARD ──
function productCard(p) {
  const saleBadge = p.sale ? `<div class="product-badge">SALE</div>` : '';
  const origPrice = p.orig ? `<s>was ₹${p.orig}</s>` : '';
  return `
    <div class="product-card">
      <div class="product-img">
        ${saleBadge}
        ${p.emoji}
        <button class="wishlist-btn" onclick="event.stopPropagation(); showToast('❤️ Added to wishlist!')">♡</button>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">₹${p.price} ${origPrice}</div>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>`;
}

function renderHomeProducts() {
  const featured = [
    ...allProducts.filter(p => p.sale).slice(0,4),
    ...allProducts.filter(p => !p.sale).slice(0,4)
  ].slice(0,8);
  document.getElementById('home-products').innerHTML = featured.map(productCard).join('');
}

function renderShopProducts() {
  const c = document.getElementById('shop-products');
  if (!filteredProducts.length) {
    c.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--gr400)">
      <div style="font-size:3rem;margin-bottom:.75rem">🔍</div>
      <h3 style="margin-bottom:.4rem">No products found</h3>
      <p style="font-size:.88rem">Try adjusting your filters</p></div>`;
  } else {
    c.innerHTML = filteredProducts.map(productCard).join('');
  }
  document.getElementById('product-count').textContent = filteredProducts.length;
}

// ── FILTERS ──
function filterProducts() {
  const cbs = document.querySelectorAll('#page-shop .filter-label input[type=checkbox]');
  const cats = ['Vegetables','Fruits','Dairy','Bakery','Meat','Pantry'];
  const selected = cats.filter((_,i) => cbs[i]?.checked);
  const maxPrice = parseInt(document.getElementById('price-slider').value);
  filteredProducts = allProducts.filter(p => selected.includes(p.cat) && p.price <= maxPrice);
  renderShopProducts();
}
function resetFilters() {
  document.querySelectorAll('#page-shop .filter-label input[type=checkbox]').forEach(cb => cb.checked = true);
  document.getElementById('price-slider').value = 500;
  document.getElementById('price-val').textContent = '₹500';
  filteredProducts = [...allProducts];
  renderShopProducts();
}
function sortProducts(val) {
  if (val==='price-asc') filteredProducts.sort((a,b)=>a.price-b.price);
  else if (val==='price-desc') filteredProducts.sort((a,b)=>b.price-a.price);
  else if (val==='name') filteredProducts.sort((a,b)=>a.name.localeCompare(b.name));
  else filteredProducts = allProducts.filter(p=>filteredProducts.find(f=>f.id===p.id));
  renderShopProducts();
}

// ── CART ──
function addToCart(id) {
  const p = allProducts.find(p=>p.id===id);
  const ex = cart.find(c=>c.id===id);
  if (ex) ex.qty++;
  else cart.push({...p, qty:1});
  updateCartBadge();
  showToast(`✅ ${p.name} added to cart`);
}
function removeFromCart(id) {
  cart = cart.filter(c=>c.id!==id);
  updateCartBadge();
  renderCart();
}
function changeQty(id, delta) {
  const item = cart.find(c=>c.id===id);
  if (!item) return;
  item.qty += delta;
  if (item.qty<=0) removeFromCart(id);
  else { updateCartBadge(); renderCart(); }
}
function updateCartBadge() {
  const n = cart.reduce((s,c)=>s+c.qty,0);
  document.getElementById('cart-count').textContent = n;
  const m = document.getElementById('cart-count-m');
  if (m) m.textContent = n;
}
function renderCart() {
  const con = document.getElementById('cart-items-container');
  const sub = document.getElementById('cart-subtitle');
  if (!cart.length) {
    sub.textContent = '0 items';
    con.innerHTML = `<div class="empty-state">
      <div class="icon">🛒</div>
      <h3>Your cart is empty</h3>
      <p>Looks like you haven't added anything yet. Start exploring our fresh products!</p>
      <button class="btn btn-primary btn-lg" onclick="showPage('shop')">🛍 Start Shopping</button>
    </div>`;
    document.getElementById('sum-subtotal').textContent='₹0.00';
    document.getElementById('sum-delivery').textContent='₹40.00';
    document.getElementById('sum-discount').textContent='−₹0.00';
    document.getElementById('sum-total').textContent='₹40.00';
    return;
  }
  const total = cart.reduce((s,c)=>s+c.qty,0);
  sub.textContent = `${total} item${total!==1?'s':''}`;
  con.innerHTML = cart.map(item=>`
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-cat">${item.cat}</div>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},+1)">+</button>
      </div>
      <div class="cart-item-price">₹${(item.price*item.qty).toFixed(2)}</div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>`).join('');
  updateSummary();
}
function updateSummary() {
  const subtotal = cart.reduce((s,c)=>s+c.price*c.qty,0);
  const delivery = subtotal>=499 ? 0 : 40;
  const needed = Math.max(0, 499-subtotal);
  const note = document.getElementById('delivery-note');
  const dn = document.getElementById('delivery-needed');
  if (delivery===0) {
    note.textContent = '🎉 You qualify for FREE delivery!';
    note.style.background = 'var(--g50)';
  } else {
    note.innerHTML = `🚚 Add ₹<span id="delivery-needed">${needed.toFixed(0)}</span> more for FREE delivery`;
  }
  const total = subtotal + delivery - discountAmt;
  document.getElementById('sum-subtotal').textContent=`₹${subtotal.toFixed(2)}`;
  document.getElementById('sum-delivery').textContent=delivery===0?'FREE 🎉':`₹${delivery.toFixed(2)}`;
  document.getElementById('sum-discount').textContent=`−₹${discountAmt.toFixed(2)}`;
  document.getElementById('sum-total').textContent=`₹${Math.max(0,total).toFixed(2)}`;
}
function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const subtotal = cart.reduce((s,c)=>s+c.price*c.qty,0);
  if (code==='FRESH10') { discountAmt=subtotal*.1; showToast('🎉 10% discount applied!'); }
  else if (code==='SAVE50') { discountAmt=50; showToast('🎉 ₹50 discount applied!'); }
  else { showToast('❌ Invalid coupon code. Try FRESH10 or SAVE50'); return; }
  updateSummary();
}
function checkout() {
  if (!cart.length) { showToast('Your cart is empty!'); return; }
  showToast('🎉 Order placed! Thank you for shopping with FreshMart.');
  cart=[]; discountAmt=0;
  updateCartBadge();
  setTimeout(()=>showPage('home'),1800);
}

// ── AUTH ──
function switchAuthTab(tab) {
  document.getElementById('tab-login').classList.toggle('active',tab==='login');
  document.getElementById('tab-register').classList.toggle('active',tab==='register');
  document.getElementById('login-form').style.display=tab==='login'?'block':'none';
  document.getElementById('register-form').style.display=tab==='register'?'block':'none';
}
function loginSuccess() {
  showToast('✅ Welcome to FreshMart!');
  setTimeout(()=>showPage('home'),1000);
}

// ── CONTACT ──
function sendMessage() {
  showToast('✅ Message sent! We\'ll respond within 24 hours.');
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._tt);
  window._tt = setTimeout(()=>t.classList.remove('show'),3000);
}

// ── INIT ──
renderHomeProducts();