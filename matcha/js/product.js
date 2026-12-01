// Product page: reads ?id= from the URL and renders that product.

const params = new URLSearchParams(location.search);
const product = findProduct(params.get('id'));
const root = $('#product-root');

function stars(r) {
  const full = Math.round(r);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function tasteBars(taste) {
  if (!taste) return '';
  return `<div class="taste"><h3>Taste profile</h3>${Object.entries(taste).map(([k, v]) => `
    <div class="taste-row"><span>${k}</span>
      <div class="dots" role="img" aria-label="${k} ${v} out of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= v ? 'on' : ''}"></i>`).join('')}</div>
    </div>`).join('')}</div>`;
}

function render(p) {
  document.title = `${p.name} — Kumo Matcha`;
  document.querySelector('meta[name="description"]').setAttribute('content', p.desc);

  let opt = 0;
  let qty = 1;

  root.innerHTML = `
    <nav class="crumbs container" aria-label="Breadcrumb">
      <a href="index.html">Home</a><span>/</span><a href="index.html#shop">Shop</a><span>/</span><span aria-current="page">${p.name}</span>
    </nav>
    <section class="pdp container">
      <div class="pdp-gallery" style="--bg:${p.bg}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <img src="${p.img}" alt="${p.name}" width="300" height="300">
      </div>
      <div class="pdp-info">
        <p class="eyebrow">${p.type === 'kit' ? 'Teaware set' : 'Japanese matcha'}</p>
        <h1>${p.name}</h1>
        <a class="rating" href="#pdp-reviews"><span class="stars" aria-hidden="true">${stars(p.rating)}</span> ${p.rating.toFixed(1)} · ${p.reviews.toLocaleString()} reviews</a>
        <p class="pdp-price" id="pdp-price"></p>
        <p class="pdp-lede">${p.long}</p>
        <div class="notes">${p.notes.map((n) => `<span>${n}</span>`).join('')}</div>

        ${p.options.length > 1 ? `
        <fieldset class="opts">
          <legend>Size</legend>
          ${p.options.map((o, i) => `
            <label class="opt"><input type="radio" name="opt" value="${i}" ${i === 0 ? 'checked' : ''}>
              <span>${o.label}<small>${money(o.price)}</small></span></label>`).join('')}
        </fieldset>` : ''}

        <div class="buy-row">
          <div class="qty qty-lg">
            <button type="button" id="q-dec" aria-label="Decrease quantity">−</button>
            <span id="q-val" aria-live="polite">1</span>
            <button type="button" id="q-inc" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-primary buy-btn" id="buy-btn">Add to cart</button>
        </div>
        <ul class="perks">
          <li>🚚 Free shipping over ${money(FREE_SHIP)}</li>
          <li>🌱 JAS certified organic</li>
          <li>↩️ 30-day happiness guarantee</li>
        </ul>
      </div>
    </section>

    <section class="pdp-details container">
      <div>
        ${tasteBars(p.taste)}
        <h3>Details</h3>
        <dl class="facts">${Object.entries(p.facts).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      </div>
      <div class="howto">
        <h3>${p.type === 'kit' ? 'Getting started' : 'How to prepare'}</h3>
        <ol>${p.howto.map((s) => `<li>${s}</li>`).join('')}</ol>
        <details><summary>Shipping &amp; storage</summary>
          <p>Orders ship within 24 hours in nitrogen-sealed packaging. Once opened, keep matcha airtight in the fridge and enjoy within 6 weeks for the best colour and flavour.</p>
        </details>
      </div>
    </section>

    <section class="pdp-reviews container" id="pdp-reviews">
      <h2>What people say</h2>
      <div class="review-grid">
        <figure class="review"><blockquote>"Exactly as described. Arrived fast and beautifully packed."</blockquote><figcaption>★★★★★ — Verified buyer</figcaption></figure>
        <figure class="review"><blockquote>"Smooth and fresh. I've already ordered a second one."</blockquote><figcaption>★★★★★ — Verified buyer</figcaption></figure>
        <figure class="review"><blockquote>"Great quality for the price. Lovely colour."</blockquote><figcaption>★★★★☆ — Verified buyer</figcaption></figure>
      </div>
    </section>

    <section class="related container">
      <h2>You may also like</h2>
      <div class="grid">${PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3).map(productCard).join('')}</div>
    </section>

    <div class="sticky-buy" id="sticky-buy">
      <div><strong>${p.name}</strong><span id="sticky-price"></span></div>
      <button class="btn btn-primary" id="sticky-btn">Add to cart</button>
    </div>`;

  const update = () => {
    const o = p.options[opt];
    $('#pdp-price').innerHTML = `${money(o.price * qty)} <small>${qty > 1 ? `(${qty} × ${money(o.price)})` : `/ ${o.label}`}</small>`;
    $('#sticky-price').textContent = `${money(o.price)} · ${o.label}`;
    $('#q-val').textContent = qty;
    $('#q-dec').disabled = qty <= 1;
  };

  root.querySelectorAll('input[name="opt"]').forEach((r) => r.addEventListener('change', () => { opt = Number(r.value); update(); }));
  $('#q-dec').addEventListener('click', () => { qty = Math.max(1, qty - 1); update(); });
  $('#q-inc').addEventListener('click', () => { qty = Math.min(20, qty + 1); update(); });

  const buy = (btn) => {
    addToCart(p.id, opt, qty);
    btn.textContent = 'Added ✓';
    setTimeout(() => { btn.textContent = 'Add to cart'; }, 1200);
  };
  $('#buy-btn').addEventListener('click', (e) => buy(e.currentTarget));
  $('#sticky-btn').addEventListener('click', (e) => buy(e.currentTarget));

  // Show a compact buy bar once the main button scrolls out of view.
  const sticky = $('#sticky-buy');
  const buyBtn = $('#buy-btn');
  const checkSticky = () => sticky.classList.toggle('show', buyBtn.getBoundingClientRect().bottom < 0);
  window.addEventListener('scroll', checkSticky, { passive: true });
  checkSticky();

  update();
}

if (product) {
  render(product);
} else {
  document.title = 'Product not found — Kumo Matcha';
  root.innerHTML = `
    <section class="not-found container">
      <h1>We couldn't find that matcha.</h1>
      <p>It may have sold out or the link may be wrong.</p>
      <a class="btn btn-primary" href="index.html#shop">Back to the shop</a>
    </section>`;
}
