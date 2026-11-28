const box = document.getElementById('product');
const relatedEl = document.getElementById('related');
const birr = n => n.toLocaleString('en-US') + ' Birr';
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// product.html?id=c2  ->  "c2"
const id = new URLSearchParams(location.search).get('id');
const item = MENU.find(i => i.id === id);

if (!item) {
  box.innerHTML = '<p class="lead">We could not find that item. <a class="link" href="menu.html">Back to the menu</a></p>';
} else {
  document.title = item.name + ' — Coffee King';
  let qty = 1;

  box.innerHTML = `
    <div class="detail">
      <div class="detail-img">${item.name[0]}
        <img src="images/menu/${slug(item.name)}.jpg" alt="${item.name}" onerror="this.remove()">
        ${item.popular ? '<span class="badge-pop">Popular</span>' : ''}
      </div>
      <div>
        <div class="product-meta">${item.category} · ★ ${item.rating}</div>
        <h1>${item.name}</h1>
        <p class="desc">${item.desc}</p>
        <p class="big-price">${birr(item.price)}</p>
        <div class="buy">
          <div class="qty">
            <button id="dec" aria-label="Decrease quantity">−</button>
            <span id="qty">1</span>
            <button id="inc" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-gold" id="add">Add to cart</button>
        </div>
        <p class="added-note" id="note"></p>
      </div>
    </div>`;

  const qtyEl = document.getElementById('qty');
  document.getElementById('inc').addEventListener('click', () => { qty = Math.min(qty + 1, 20); qtyEl.textContent = qty; });
  document.getElementById('dec').addEventListener('click', () => { qty = Math.max(qty - 1, 1); qtyEl.textContent = qty; });

  document.getElementById('add').addEventListener('click', () => {
    setQty(item.id, (getCart()[item.id] || 0) + qty);      // adds the chosen quantity
    document.getElementById('note').innerHTML =
      `Added ${qty} × ${item.name}. <a class="link" href="cart.html">View cart</a>`;
  });

  // Up to 3 other items from the same category
  const others = MENU.filter(i => i.category === item.category && i.id !== item.id).slice(0, 3);
  if (others.length) {
    relatedEl.innerHTML = `<h2>More from <em>${item.category}</em></h2>
      <div class="product-grid">${others.map(i => `
        <a class="product" href="product.html?id=${i.id}">
          <div class="product-img">${i.name[0]}
            <img src="images/menu/${slug(i.name)}.jpg" alt="" loading="lazy" onerror="this.remove()">
          </div>
          <div class="product-body"><h3>${i.name}</h3><span class="price">${birr(i.price)}</span></div>
        </a>`).join('')}</div>`;
  }
}