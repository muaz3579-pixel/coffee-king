const birr = n => n.toLocaleString('en-US') + ' Birr';
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Banner text comes from SETTINGS, so it always matches the cart and checkout
document.getElementById('promoBanner').textContent =
  `Free delivery over ${birr(SETTINGS.freeDeliveryOver)} · Use code ${SETTINGS.promoCode} for ${SETTINGS.promoPercent}% off`;

// Popular items (first four marked popular in data.js)
const popularEl = document.getElementById('popularGrid');
popularEl.innerHTML = MENU.filter(i => i.popular).slice(0, 4).map(i => `
  <article class="product">
    <a class="product-img" href="product.html?id=${i.id}" aria-label="${i.name}">${i.name[0]}
      <img src="images/menu/${slug(i.name)}.jpg" alt="${i.name}" loading="lazy" onerror="this.remove()">
      <span class="badge-pop">Popular</span>
    </a>
    <div class="product-body">
      <div class="product-meta">${i.category} · ★ ${i.rating}</div>
      <h3><a href="product.html?id=${i.id}">${i.name}</a></h3>
      <p>${i.desc}</p>
      <div class="product-foot"><span class="price">${birr(i.price)}</span><button class="btn btn-gold btn-sm" data-add="${i.id}">Add</button></div>
    </div>
  </article>`).join('');

popularEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  addToCart(btn.dataset.add);
  btn.textContent = 'Added ✓';
  setTimeout(() => { btn.textContent = 'Add'; }, 1200);
});

// Category tiles link to the menu already filtered
document.getElementById('catGrid').innerHTML = CATEGORIES
  .filter(c => MENU.some(i => i.category === c))
  .map(c => {
    const n = MENU.filter(i => i.category === c).length;
    return `<a class="cat" href="menu.html?category=${encodeURIComponent(c)}"><span>${c}</span><small>${n} ${n === 1 ? 'item' : 'items'}</small></a>`;
  }).join('');

// Newsletter (front-end only: it validates and confirms, nothing is sent yet)
document.getElementById('newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('newsEmail'), msg = document.getElementById('newsMsg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
    msg.textContent = 'Please enter a valid email address.';
    input.setAttribute('aria-invalid', 'true');
    return;
  }
  input.setAttribute('aria-invalid', 'false');
  msg.textContent = 'Thank you, you are on the list.';
  e.target.reset();
});