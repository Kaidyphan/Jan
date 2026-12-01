// Kumo Matcha — product list, filters, cart drawer, newsletter form.

const PRODUCTS = [
  { id: 'ceremonial', name: 'Ceremonial Grade', price: 34, size: '30 g tin', type: 'tea', badge: 'Bestseller',
    img: 'assets/tin-ceremonial.svg', bg: '#e3ecc9', notes: ['Umami', 'Sweet', 'Creamy'],
    desc: 'First-harvest leaves for whisking straight. Vivid green and silky.' },
  { id: 'daily', name: 'Daily Matcha', price: 26, size: '100 g pouch', type: 'tea',
    img: 'assets/pouch-daily.svg', bg: '#f3ead4', notes: ['Bright', 'Grassy'],
    desc: 'Smooth everyday matcha for lattes, smoothies and baking.' },
  { id: 'kit', name: 'Starter Ritual Kit', price: 68, size: 'bowl + whisk + scoop + 30 g', type: 'kit', badge: 'Gift',
    img: 'assets/kit-starter.svg', bg: '#f7e2d8', notes: ['Everything included'],
    desc: 'A handmade bowl, bamboo whisk, scoop and a tin of ceremonial matcha.' },
  { id: 'latte', name: 'Latte Blend', price: 22, size: '120 g pouch', type: 'tea', badge: 'New',
    img: 'assets/latte-blend.svg', bg: '#e8efd9', notes: ['Lightly sweet', 'Iced or hot'],
    desc: 'Matcha with a touch of cane sugar. Just add milk and shake.' },
];

const FREE_SHIP = 50;
const $ = (s) => document.querySelector(s);
const money = (n) => '$' + n.toFixed(2);

// ---------- storage (optional; page works without it) ----------
function loadCart() {
  try { return JSON.parse(localStorage.getItem('kumo-cart')) || {}; } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem('kumo-cart', JSON.stringify(cart)); } catch { /* ignore */ }
}
let cart = loadCart();

// ---------- products ----------
function renderProducts(filter = 'all') {
  $('#product-grid').innerHTML = PRODUCTS
    .filter((p) => filter === 'all' || p.type === filter)
    .map((p) => `
      <article class="card">
        <div class="card-media" style="--bg:${p.bg}">
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
          <img src="${p.img}" alt="${p.name}" width="300" height="300" loading="lazy">
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <div class="notes">${p.notes.map((n) => `<span>${n}</span>`).join('')}</div>
          <p>${p.desc}</p>
          <div class="card-foot">
            <span class="price">${money(p.price)} <small>/ ${p.size}</small></span>
            <button class="btn btn-primary add-btn" data-id="${p.id}">Add</button>
          </div>
        </div>
      </article>`).join('');
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    renderProducts(chip.dataset.filter);
  });
});

$('#product-grid').addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  addToCart(btn.dataset.id);
  btn.textContent = 'Added ✓';
  btn.classList.add('added');
  setTimeout(() => { btn.textContent = 'Add'; btn.classList.remove('added'); }, 1200);
});

// ---------- cart ----------
function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
  if (qty > 0) {
    const p = PRODUCTS.find((x) => x.id === id);
    toast(`${p.name} added to your cart`);
    const count = $('#cart-count');
    count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
  }
}

function renderCart() {
  const entries = Object.entries(cart).filter(([id]) => PRODUCTS.some((p) => p.id === id));
  const count = entries.reduce((n, [, q]) => n + q, 0);
  const total = entries.reduce((s, [id, q]) => s + PRODUCTS.find((p) => p.id === id).price * q, 0);

  $('#cart-count').textContent = count;
  $('#cart-total').textContent = money(total);
  $('#checkout').disabled = count === 0;

  const left = FREE_SHIP - total;
  $('#ship-msg').textContent = left > 0
    ? `You're ${money(left)} away from free shipping`
    : "You've unlocked free shipping 🎉";
  $('#ship-fill').style.width = Math.min(100, (total / FREE_SHIP) * 100) + '%';

  $('#cart-items').innerHTML = entries.length === 0
    ? '<li class="empty">Your cart is empty.<br>Time for some matcha?</li>'
    : entries.map(([id, q]) => {
        const p = PRODUCTS.find((x) => x.id === id);
        return `
        <li class="cart-item">
          <img src="${p.img}" alt="">
          <div>
            <h3>${p.name}</h3>
            <div class="qty">
              <button data-act="dec" data-id="${id}" aria-label="Decrease">−</button>
              <span>${q}</span>
              <button data-act="inc" data-id="${id}" aria-label="Increase">+</button>
            </div>
          </div>
          <div class="line-price">${money(p.price * q)}
            <button class="remove" data-act="rm" data-id="${id}">Remove</button>
          </div>
        </li>`;
      }).join('');
}

$('#cart-items').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const { act, id } = b.dataset;
  if (act === 'inc') addToCart(id, 1);
  if (act === 'dec') addToCart(id, -1);
  if (act === 'rm') { delete cart[id]; saveCart(); renderCart(); }
});

function openCart() {
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
  $('#overlay').hidden = false;
  $('#cart-close').focus();
}
function closeCart() {
  $('#drawer').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
}
$('#cart-open').addEventListener('click', openCart);
$('#cart-close').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', closeCart);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCart(); });

$('#checkout').addEventListener('click', () => {
  // TODO: connect to a real checkout (e.g. Stripe Checkout, Shopify Buy Button or Snipcart).
  toast('Checkout is a demo for now. Connect a payment provider to go live.');
});

// ---------- misc ----------
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

const menuBtn = $('#menu-btn');
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  $('#nav-links').classList.toggle('open', !open);
});
$('#nav-links').addEventListener('click', (e) => {
  if (e.target.tagName === 'A') { menuBtn.setAttribute('aria-expanded', 'false'); $('#nav-links').classList.remove('open'); }
});

$('#news-form').addEventListener('submit', (e) => {
  e.preventDefault();
  // TODO: send to your mailing-list provider.
  $('#news-msg').textContent = 'Thank you! Your 10% code is KUMO10.';
  e.target.reset();
});

renderProducts();
renderCart();
