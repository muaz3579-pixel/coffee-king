const itemsEl = document.getElementById('cartItems');
const summaryEl = document.getElementById('summary');
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const birr = n => n.toLocaleString('en-US') + ' Birr';
let promoMessage = getPromo() ? 'Promo applied.' : '';

function render() {
  const lines = cartLines();
  if (!lines.length) {
    itemsEl.innerHTML = '<p class="lead">Your cart is empty. <a class="link" href="menu.html">Browse the menu</a></p>';
    summaryEl.hidden = true;
    return;
  }
  summaryEl.hidden = false;
  itemsEl.innerHTML = lines.map(({ item, qty }) => `
    <div class="cart-row">
      <div class="cart-thumb">${item.name[0]}<img src="images/menu/${slug(item.name)}.jpg" alt="" onerror="this.remove()"></div>
      <div class="cart-info"><h3>${item.name}</h3><span>${birr(item.price)}</span></div>
      <div class="qty">
        <button data-act="dec" data-id="${item.id}" aria-label="Decrease ${item.name}">−</button>
        <span>${qty}</span>
        <button data-act="inc" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
      </div>
      <strong class="line-total">${birr(item.price * qty)}</strong>
      <button class="remove" data-act="rm" data-id="${item.id}" aria-label="Remove ${item.name}">✕</button>
    </div>`).join('');

  const t = totals();
  const left = SETTINGS.freeDeliveryOver - (t.subtotal - t.discount);
  summaryEl.innerHTML = `
    <h2>Order summary</h2>
    <div class="sum-row"><span>Subtotal</span><span>${birr(t.subtotal)}</span></div>
    ${t.discount ? `<div class="sum-row"><span>Promo (${SETTINGS.promoPercent}% off)</span><span>− ${birr(t.discount)}</span></div>` : ''}
    <div class="sum-row"><span>Delivery</span><span>${t.delivery ? birr(t.delivery) : 'Free'}</span></div>
    <div class="sum-row total"><span>Total</span><span>${birr(t.total)}</span></div>
    ${left > 0 ? `<p class="free-note">Add ${birr(left)} more for free delivery.</p>` : '<p class="free-note ok">You have free delivery.</p>'}
    <form id="promoForm" class="promo">
      <input id="promoInput" placeholder="Promo code" aria-label="Promo code">
      <button class="btn btn-ghost btn-sm" type="submit">Apply</button>
    </form>
    <p class="promo-msg">${promoMessage}</p>
    <a class="btn btn-gold" href="checkout.html">Proceed to checkout</a>`;
}

// One listener on the container handles every + / − / remove button
itemsEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const id = btn.dataset.id, qty = getCart()[id] || 0;
  if (btn.dataset.act === 'inc') setQty(id, qty + 1);
  if (btn.dataset.act === 'dec') setQty(id, qty - 1);
  if (btn.dataset.act === 'rm') setQty(id, 0);
  render();
});

summaryEl.addEventListener('submit', e => {
  e.preventDefault();
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === SETTINGS.promoCode) {
    localStorage.setItem('coffeeKingPromo', 'on');
    promoMessage = 'Promo applied.';
  } else {
    promoMessage = 'That code is not valid.';
  }
  render();
});

render();