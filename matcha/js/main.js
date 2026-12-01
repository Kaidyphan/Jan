// Home page: product grid and filters. Shared cart logic lives in cart.js.

function renderProducts(filter = 'all') {
  $('#product-grid').innerHTML = PRODUCTS
    .filter((p) => filter === 'all' || p.type === filter)
    .map(productCard).join('');
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    renderProducts(chip.dataset.filter);
  });
});

renderProducts();
