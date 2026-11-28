const grid = document.getElementById('grid');
const chips = document.getElementById('chips');
const search = document.getElementById('search');
const empty = document.getElementById('empty');

let activeCategory = new URLSearchParams(location.search).get('category') || 'All';
let query = '';

// "Iced Mocha Latte" -> "iced-mocha-latte" (same photo naming as before)
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function renderChips() {
  const cats = ['All', ...CATEGORIES.filter(c => MENU.some(i => i.category === c))];
  chips.innerHTML = cats.map(c =>
    `<button class="chip" aria-pressed="${c === activeCategory}" data-cat="${c}">${c}</button>`
  ).join('');
}

function renderGrid() {
  const q = query.trim().toLowerCase();
  const items = MENU.filter(i =>
    (activeCategory === 'All' || i.category === activeCategory) &&
    (i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
  );
  grid.innerHTML = items.map(i => `
    <article class="product">
      <a class="product-img" href="product.html?id=${i.id}" aria-label="${i.name}">${i.name[0]}
        <img src="images/menu/${slug(i.name)}.jpg" alt="${i.name}" loading="lazy" onerror="this.remove()">
        ${i.popular ? '<span class="badge-pop">Popular</span>' : ''}
      </a>
      <div class="product-body">
        <div class="product-meta">${i.category} · ★ ${i.rating}</div>
        <h3><a href="product.html?id=${i.id}">${i.name}</a></h3>
        <p>${i.desc}</p>
        <div class="product-foot">
          <span class="price">${i.price} Birr</span>
          <button class="btn btn-gold btn-sm" data-add="${i.id}">Add</button>
        </div>
      </div>
    </article>`).join('');
  empty.hidden = items.length > 0;
}

chips.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  renderChips();
  renderGrid();
});

search.addEventListener('input', () => { query = search.value; renderGrid(); });

grid.addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  addToCart(btn.dataset.add);
btn.textContent = 'Added ✓';
setTimeout(() => { btn.textContent = 'Add'; }, 1200);
});

renderChips();
renderGrid();