// Shared cart logic. Loaded on every page so the header count always works.
const CART_KEY = 'coffeeKingCart';

// The cart is stored as { itemId: quantity }, for example { c2: 2, k3: 1 }
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
  catch { return {}; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
}

function cartCount() {
  return Object.values(getCart()).reduce((sum, qty) => sum + qty, 0);
}

function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = cartCount();
}

updateCartCount();

// Turn { c2: 2 } into [{ item: {...menu item}, qty: 2 }]
function cartLines() {
  return Object.entries(getCart())
    .map(([id, qty]) => ({ item: MENU.find(i => i.id === id), qty }))
    .filter(l => l.item);          // skip ids that no longer exist in the menu
}

function setQty(id, qty) {
  const cart = getCart();
  if (qty <= 0) delete cart[id]; else cart[id] = qty;
  saveCart(cart);
}

function getPromo() { return localStorage.getItem('coffeeKingPromo') === 'on'; }

function totals() {
  const subtotal = cartLines().reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const discount = getPromo() ? Math.round(subtotal * SETTINGS.promoPercent / 100) : 0;
  const afterDiscount = subtotal - discount;
  const delivery = subtotal === 0 || afterDiscount >= SETTINGS.freeDeliveryOver ? 0 : SETTINGS.deliveryFee;
  return { subtotal, discount, delivery, total: afterDiscount + delivery };
}

const PROFILE_KEY = 'coffeeKingProfile';

function getProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY)); }
  catch { return null; }
}
function saveProfile(p) { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); }

function getOrders() {
  try { return JSON.parse(localStorage.getItem('coffeeKingOrders')) || []; }
  catch { return []; }
}