const form = document.getElementById('orderForm');
const layout = document.getElementById('checkoutLayout');
const summaryEl = document.getElementById('orderSummary');
const confirmEl = document.getElementById('confirmation');
const ORDERS_KEY = 'coffeeKingOrders';
const birr = n => n.toLocaleString('en-US') + ' Birr';

// Stops text typed by the visitor from being read as HTML
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Each rule returns an error message, or false when the value is fine
const rules = {
  name: v => v.trim().length < 2 && 'Please enter your full name.',
  phone: v => !/^[0-9+\-\s()]{9,}$/.test(v.trim()) && 'Enter a valid phone number (at least 9 digits).',
  address: v => v.trim().length < 8 && 'Please give an address the rider can find.'
};

function check(k) {
  const input = document.getElementById(k);
  const msg = rules[k](input.value) || '';
  document.getElementById('e-' + k).textContent = msg;
  input.setAttribute('aria-invalid', !!msg);
  return !msg;
}

function renderSummary() {
  const t = totals();
  summaryEl.innerHTML = `
    <h2>Your order</h2>
    ${cartLines().map(l => `<div class="mini"><span>${l.qty} × ${l.item.name}</span><span>${birr(l.item.price * l.qty)}</span></div>`).join('')}
    <div class="sum-row"><span>Subtotal</span><span>${birr(t.subtotal)}</span></div>
    ${t.discount ? `<div class="sum-row"><span>Promo (${SETTINGS.promoPercent}% off)</span><span>− ${birr(t.discount)}</span></div>` : ''}
    <div class="sum-row"><span>Delivery</span><span>${t.delivery ? birr(t.delivery) : 'Free'}</span></div>
    <div class="sum-row total"><span>Total</span><span>${birr(t.total)}</span></div>
    <a class="link" href="cart.html">Edit cart or add a promo code</a>`;
}

function placeOrder(e) {
  e.preventDefault();
  if (!Object.keys(rules).map(k => check(k)).every(Boolean)) return;

  const t = totals();
  const order = {
    id: 'CK-' + Date.now().toString().slice(-6),
    date: new Date().toISOString(),
    items: cartLines().map(l => ({ id: l.item.id, name: l.item.name, price: l.item.price, qty: l.qty })),
    totals: t,
    customer: {
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      address: document.getElementById('address').value.trim(),
      notes: document.getElementById('notes').value.trim()
    },
    status: 'Preparing'
  };

  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  orders.unshift(order);                              // newest first
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

  saveCart({});                                       // empties the cart and resets the header badge
  localStorage.removeItem('coffeeKingPromo');

  layout.style.display = 'none';
  confirmEl.hidden = false;
  confirmEl.innerHTML = `
    <div class="confirm">
      <h2>Thank you, <em>${esc(order.customer.name)}</em></h2>
      <p>Your order is being prepared.</p>
      <span class="order-no">Order ${order.id}</span>
      <p>Total: ${birr(t.total)}, pay on delivery.<br>Delivering to ${esc(order.customer.address)}.<br>Estimated time: about 30–45 minutes.</p>
      <a class="btn btn-gold" href="menu.html">Back to menu</a>
    </div>`;
}

if (!cartLines().length) {
  layout.innerHTML = '<p class="lead">Your cart is empty. <a class="link" href="menu.html">Browse the menu</a></p>';
} else {
const profile = getProfile();
if (profile) {
  document.getElementById('name').value = profile.name;
  document.getElementById('phone').value = profile.phone;
  document.getElementById('address').value = profile.address;
} 
  renderSummary();
  Object.keys(rules).forEach(k => document.getElementById(k).addEventListener('input', () => check(k)));
  form.addEventListener('submit', placeOrder);
}