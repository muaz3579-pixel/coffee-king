const root = document.getElementById('accountRoot');
const birr = n => n.toLocaleString('en-US') + ' Birr';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let justSaved = false;

const rules = {
  pName: v => v.trim().length < 2 && 'Please enter your full name.',
  pEmail: v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) && 'Enter a valid email address.',
  pPhone: v => !/^[0-9+\-\s()]{9,}$/.test(v.trim()) && 'Enter a valid phone number.',
  pAddress: v => v.trim().length < 8 && 'Please enter an address the rider can find.'
};

function check(k) {
  const input = document.getElementById(k);
  const msg = rules[k](input.value) || '';
  document.getElementById('e-' + k).textContent = msg;
  input.setAttribute('aria-invalid', !!msg);
  return !msg;
}

function profileForm(p, heading, button) {
  p = p || {};
  return `
    <div class="panel-card">
      <h2>${heading}</h2>
      <form id="profileForm" novalidate>
        <div><label for="pName">Full name</label><input id="pName" value="${esc(p.name || '')}"><p class="err" id="e-pName"></p></div>
        <div><label for="pEmail">Email</label><input id="pEmail" type="email" value="${esc(p.email || '')}"><p class="err" id="e-pEmail"></p></div>
        <div><label for="pPhone">Phone</label><input id="pPhone" type="tel" value="${esc(p.phone || '')}"><p class="err" id="e-pPhone"></p></div>
        <div><label for="pAddress">Default delivery address</label><textarea id="pAddress" rows="3">${esc(p.address || '')}</textarea><p class="err" id="e-pAddress"></p></div>
        <button class="btn btn-gold" type="submit">${button}</button>
        <p class="saved" id="saved" role="status"></p>
      </form>
    </div>`;
}

function orderCards() {
  const orders = getOrders();
  if (!orders.length) return '<p class="lead">No orders yet. <a class="link" href="menu.html">Browse the menu</a></p>';
  return orders.map(o => `
    <div class="order-card">
      <div class="order-top"><span>${esc(o.id)}</span><span>${birr(o.totals.total)}</span></div>
      <p>${new Date(o.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</p>
      <p>${o.items.map(i => `${i.qty} × ${esc(i.name)}`).join(', ')}</p>
      <span class="status">${esc(o.status)}</span>
    </div>`).join('');
}

function bindForm() {
  Object.keys(rules).forEach(k => document.getElementById(k).addEventListener('input', () => check(k)));
  document.getElementById('profileForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!Object.keys(rules).map(k => check(k)).every(Boolean)) return;
    saveProfile({
      name: document.getElementById('pName').value.trim(),
      email: document.getElementById('pEmail').value.trim(),
      phone: document.getElementById('pPhone').value.trim(),
      address: document.getElementById('pAddress').value.trim()
    });
    justSaved = true;
    render();
  });
}

function render() {
  const p = getProfile();
  const history = `<div class="panel-card"><h2>Order history</h2>${orderCards()}</div>`;
  if (!p) {
    root.innerHTML = `<h1>Your <em>account</em></h1>
      <p class="lead">Save your details once and checkout will fill them in for you.</p>
      <div class="account-grid">${profileForm(null, 'Create your profile', 'Save profile')}${history}</div>`;
  } else {
    root.innerHTML = `<h1>Hello, <em>${esc(p.name.split(' ')[0])}</em></h1>
      <p class="lead">${esc(p.email)}</p>
      <div class="account-grid">${profileForm(p, 'Your details', 'Update details')}${history}</div>
      <button class="signout" id="signout">Sign out</button>`;
    document.getElementById('signout').addEventListener('click', () => {
      localStorage.removeItem(PROFILE_KEY);
      render();
    });
    if (justSaved) { document.getElementById('saved').textContent = 'Details saved.'; justSaved = false; }
  }
  bindForm();
}

render();