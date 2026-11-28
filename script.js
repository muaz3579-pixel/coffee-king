const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// Footer year
$('#yr').textContent = new Date().getFullYear();

// Mobile menu
const burger = $('#burger'), list = $('#menuList');
burger.addEventListener('click', () => {
  const open = list.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menuList a').forEach(a => a.addEventListener('click', () => {
  list.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Menu tabs
$$('.tab').forEach(t => t.addEventListener('click', () => {
  $$('.tab').forEach(x => x.setAttribute('aria-selected', x === t));
  $$('.panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.p));
}));
// Number each menu item (--i) so they flip in one after another
$$('.panel').forEach(p => [...p.children].forEach((item, i) => item.style.setProperty('--i', i)));

// Scroll reveal
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('.rev').forEach(el => io.observe(el));
// 3D card tilt (mouse devices only, skipped for reduced motion)
if (matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  $$('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;    // -0.5 (left) to 0.5 (right)
      const y = (e.clientY - r.top) / r.height - .5;    // -0.5 (top) to 0.5 (bottom)
      card.style.setProperty('--ry', x * 14 + 'deg');
      card.style.setProperty('--rx', -y * 14 + 'deg');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

// Contact form validation
const form = $('#form'), ok = $('#ok');
const rules = {
  name: v => v.trim().length < 2 && 'Please enter your full name.',
  email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) && 'Please enter a valid email address.',
  message: v => v.trim().length < 10 && 'Message should be at least 10 characters.'
};
const check = k => {
  const input = document.getElementById(k), msg = rules[k](input.value) || '';
  $('#e-' + k).textContent = msg;
  input.setAttribute('aria-invalid', !!msg);
  return !msg;
};
Object.keys(rules).forEach(k => document.getElementById(k).addEventListener('input', () => check(k)));
form.addEventListener('submit', e => {
  e.preventDefault();
  if (Object.keys(rules).map(k => check(k)).every(Boolean)) { ok.classList.add('on'); form.reset(); }
});