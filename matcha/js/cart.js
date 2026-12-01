// Shared site behaviour: cart drawer, toast, mobile menu, newsletter.
// Cart lines are keyed "productId|optionIndex" -> quantity.

const $ = (s) => document.querySelector(s);

function loadCart() {
  try { return JSON.parse(localStorage.getItem('kumo-cart')) || {}; } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem('kumo-cart', JSON.stringify(cart)); } catch { /* storage unavailable */ }
}
let cart = loadCart();

function cartLines() {
  return Object.entries(cart).map(([key, qty]) => {
    const [id, opt = '0'] = key.split('|');
    const p = findProduct(id);
    const o = p && p.options[Number(opt)];
    return o ? { key, p, o, qty } : null;
  }).filter(Boolean);
}

function addToCart(id, opt = 0, qty = 1) {
  const key = `${id}|${opt}`;
  cart[key] = (cart[key] || 0) + qty;
  if (cart[key] <= 0) delete cart[key];
  saveCart();
  renderCart();
  if (qty > 0) {
    const p = findProduct(id);
    toast(`${p.name} added to your cart`);
    const count = $('#cart-count');
    count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
  }
}

function renderCart() {
  const lines = cartLines();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.o.price * l.qty, 0);

  $('#cart-count').textContent = count;
  $('#cart-total').textContent = money(total);
  $('#checkout').disabled = count === 0;

  const left = FREE_SHIP - total;
  $('#ship-msg').textContent = left > 0
    ? `You're ${money(left)} away from free shipping`
    : "You've unlocked free shipping 🎉";
  $('#ship-fill').style.width = Math.min(100, (total / FREE_SHIP) * 100) + '%';

  $('#cart-items').innerHTML = lines.length === 0
    ? '<li class="empty">Your cart is empty.<br>Time for some matcha?</li>'
    : lines.map(({ key, p, o, qty }) => `
        <li class="cart-item">
          <a href="${productUrl(p)}"><img src="${p.img}" alt=""></a>
          <div>
            <h3><a href="${productUrl(p)}">${p.name}</a></h3>
            <p class="cart-opt">${o.label}</p>
            <div class="qty">
              <button data-act="dec" data-key="${key}" aria-label="Decrease">−</button>
              <span>${qty}</span>
              <button data-act="inc" data-key="${key}" aria-label="Increase">+</button>
            </div>
          </div>
          <div class="line-price">${money(o.price * qty)}
            <button class="remove" data-act="rm" data-key="${key}">Remove</button>
          </div>
        </li>`).join('');
}

$('#cart-items').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const { act, key } = b.dataset;
  const [id, opt] = key.split('|');
  if (act === 'inc') addToCart(id, Number(opt), 1);
  if (act === 'dec') addToCart(id, Number(opt), -1);
  if (act === 'rm') { delete cart[key]; saveCart(); renderCart(); }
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

const newsForm = $('#news-form');
if (newsForm) {
  newsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // TODO: send to your mailing-list provider.
    $('#news-msg').textContent = 'Thank you! Your 10% code is KUMO10.';
    e.target.reset();
  });
}

// Product card markup, used on the home grid and in "You may also like".
function productCard(p) {
  const o = p.options[0];
  return `
    <article class="card">
      <a class="card-media" href="${productUrl(p)}" style="--bg:${p.bg}" aria-label="${p.name}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <img src="${p.img}" alt="" width="300" height="300" loading="lazy">
      </a>
      <div class="card-body">
        <h3><a href="${productUrl(p)}">${p.name}</a></h3>
        <div class="notes">${p.notes.map((n) => `<span>${n}</span>`).join('')}</div>
        <p>${p.desc}</p>
        <div class="card-foot">
          <span class="price">${p.options.length > 1 ? '<small class="from">from</small>' : ''}${money(o.price)} <small>/ ${o.label}</small></span>
          <button class="btn btn-primary add-btn" data-id="${p.id}">Add</button>
        </div>
      </div>
    </article>`;
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  addToCart(btn.dataset.id, 0, 1);
  btn.textContent = 'Added ✓';
  btn.classList.add('added');
  setTimeout(() => { btn.textContent = 'Add'; btn.classList.remove('added'); }, 1200);
});

renderCart();
