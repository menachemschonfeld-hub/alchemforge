/* ============================================================
   ALCHEMFORGE — main.js
   ============================================================ */

/* ── NAV SCROLL ── */
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  function updateNav () {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
})();

/* ── MOBILE MENU ── */
(function () {
  const ham  = document.querySelector('.nav__hamburger');
  const menu = document.querySelector('.mobile-menu');
  const close = document.querySelector('.mobile-menu__close');
  if (!ham || !menu) return;
  const open  = () => { menu.classList.add('open');  document.body.style.overflow = 'hidden'; };
  const shut  = () => { menu.classList.remove('open'); document.body.style.overflow = ''; };
  ham.addEventListener('click', open);
  if (close) close.addEventListener('click', shut);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', shut));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
})();

/* ── REVEAL ON SCROLL ── */
(function () {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
  if (!targets.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(t => io.observe(t));
})();

/* ── COUNTER ANIMATION ── */
(function () {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el  = en.target;
      const end = parseFloat(el.dataset.count);
      const dec = (el.dataset.count.includes('.')) ? 1 : 0;
      const dur = 1400;
      const step = 16;
      const increments = Math.ceil(dur / step);
      let cur = 0, frame = 0;
      const suffix = el.dataset.suffix || '';
      const timer = setInterval(() => {
        frame++;
        cur = end * (frame / increments);
        el.textContent = cur.toFixed(dec) + suffix;
        if (frame >= increments) { el.textContent = end.toFixed(dec) + suffix; clearInterval(timer); }
      }, step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  els.forEach(e => io.observe(e));
})();

/* ── ACTIVE NAV LINK ── */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── CONTACT FORM ── */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const webhookURL = "PASTE_N8N_WEBHOOK_HERE";

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Clear old errors
    form.querySelectorAll('.form-error-msg').forEach(el => el.style.display = 'none');

    // Validate
    let valid = true;
    const required = form.querySelectorAll('[required]');
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        const err = field.parentElement.querySelector('.form-error-msg');
        if (err) err.style.display = 'block';
      }
    });
    if (!valid) return;

    const btn = form.querySelector('[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="animation:spin .8s linear infinite"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Sending…';

    const data = {
      name:    form.querySelector('#f-name').value.trim(),
      email:   form.querySelector('#f-email').value.trim(),
      phone:   form.querySelector('#f-phone').value.trim(),
      company: form.querySelector('#f-company').value.trim(),
      service: form.querySelector('#f-service').value,
      message: form.querySelector('#f-message').value.trim(),
      timestamp: new Date().toISOString()
    };

    try {
      if (webhookURL !== "PASTE_N8N_WEBHOOK_HERE") {
        await fetch(webhookURL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
      }
      // Show success
      form.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.style.display = 'block';
    } catch (err) {
      btn.disabled = false;
      btn.innerHTML = orig;
      alert('Something went wrong. Please try again.');
    }
  });
})();

/* ── SMOOTH PARALLAX on hero image ── */
(function () {
  const heroImg = document.querySelector('.hero__img-wrap img');
  if (!heroImg) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const offset = window.scrollY;
      if (offset < window.innerHeight) {
        heroImg.style.transform = `scale(1) translateY(${offset * 0.08}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }, { passive: true });
})();

/* ── SPIN KEYFRAME ── */
const styleTag = document.createElement('style');
styleTag.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(styleTag);
