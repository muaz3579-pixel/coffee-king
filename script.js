(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  // Footer year
  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile menu
  const burger = $('#burger'), list = $('#menuList');
  if (burger && list) {
    burger.addEventListener('click', () => {
      const open = list.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    $$('#menuList a').forEach(a => a.addEventListener('click', () => {
      list.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }));
  }

  // Homepage menu tabs (does nothing on pages without them)
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => x.setAttribute('aria-selected', x === t));
    $$('.panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.p));
  }));
  // Number each menu item (--i) so they flip in one after another
  $$('.panel').forEach(p => [...p.children].forEach((item, i) => item.style.setProperty('--i', i)));

  // Menu photo preview (only on pages that have #peek)
  const peek = $('#peek');
  if (peek) {
    const pImg = peek.querySelector('img'), pCap = peek.querySelector('figcaption');
    const nameOf = item => item.querySelector('span').textContent;
    const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const srcOf = item => item.dataset.img || `images/menu/${slug(nameOf(item))}.jpg`;

    const move = e => {
      const x = Math.min(e.clientX + 24, innerWidth - peek.offsetWidth - 12);
      const y = Math.min(Math.max(e.clientY - peek.offsetHeight / 2, 12), innerHeight - peek.offsetHeight - 12);
      peek.style.transform = `translate(${x}px,${y}px)`;
    };

    $$('.item').forEach(item => {
      item.tabIndex = 0;                       // keyboard users can reach every item
      const show = e => {
        pImg.src = srcOf(item);
        pCap.textContent = nameOf(item);
        peek.classList.add('on');
        if (e.clientX) move(e);                // mouse: follow the cursor
        else { const r = item.getBoundingClientRect(); move({ clientX: r.right - 260, clientY: r.top }); }
      };
      const hide = () => peek.classList.remove('on');
      item.addEventListener('mouseenter', show);
      item.addEventListener('mousemove', move);
      item.addEventListener('focus', show);
      item.addEventListener('mouseleave', hide);
      item.addEventListener('blur', hide);
    });
    pImg.addEventListener('error', () => peek.classList.remove('on'));

    // Touch screens: tap an item to open its photo inline
    if (matchMedia('(hover:none)').matches) {
      $$('.item').forEach(item => item.addEventListener('click', () => {
        let t = item.querySelector('.thumb');
        if (!t) {
          t = new Image(); t.className = 'thumb'; t.alt = nameOf(item); t.src = srcOf(item);
          t.onerror = () => t.remove();
          item.append(t);
        } else t.classList.toggle('hide');
      }));
    }
  }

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
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.setProperty('--ry', x * 14 + 'deg');
        card.style.setProperty('--rx', -y * 14 + 'deg');
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // Contact form validation (only on pages with #form)
  const form = $('#form');
  if (form) {
    const ok = $('#ok');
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
  }
})();