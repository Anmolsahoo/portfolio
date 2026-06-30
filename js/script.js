/* script.js — core interactions */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  if (preloader){
    const fill = preloader.querySelector('.pre-bar-fill');
    const pct = preloader.querySelector('.pre-percent');
    let p = 0;
    const timer = setInterval(() => {
      p += Math.random() * 18;
      if (p >= 100){
        p = 100;
        clearInterval(timer);
        setTimeout(() => preloader.classList.add('done'), 350);
      }
      if (fill) fill.style.width = p + '%';
      if (pct) pct.textContent = Math.floor(p) + '%';
    }, 140);
  }

  /* ---------- FOOTER YEAR ---------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- THEME TOGGLE (dark / dim) ---------- */
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn){
    const saved = localStorage.getItem('orbital-theme');
    if (saved === 'light') document.documentElement.classList.add('light');
    themeBtn.addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      localStorage.setItem('orbital-theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
    });
  }

  /* ---------- ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length){
    const cIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let cur = 0;
        const step = Math.max(target / 60, 0.5);
        const run = () => {
          cur += step;
          if (cur >= target){ el.textContent = target + suffix; return; }
          el.textContent = Math.floor(cur) + suffix;
          requestAnimationFrame(run);
        };
        run();
        cIO.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cIO.observe(el));
  }

  /* ---------- SKILL PROGRESS RINGS ---------- */
  const rings = document.querySelectorAll('.skill-ring .fill');
  if (rings.length){
    const rIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const circle = entry.target;
        const pct = parseFloat(circle.getAttribute('data-pct')) || 0;
        const circumference = 194;
        circle.style.strokeDashoffset = circumference - (circumference * pct) / 100;
        rIO.unobserve(circle);
      });
    }, { threshold: 0.6 });
    rings.forEach(el => rIO.observe(el));
  }

  /* ---------- 3D TILT: hero orbit card ---------- */
  const orbitCard = document.querySelector('.orbit-card');
  const heroVisual = document.querySelector('.hero-visual');
  if (orbitCard && heroVisual && window.matchMedia('(pointer:fine)').matches){
    heroVisual.addEventListener('mousemove', e => {
      const r = heroVisual.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      orbitCard.style.transform = `rotateY(${px * 18}deg) rotateX(${-py * 18}deg)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      orbitCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---------- 3D TILT: project cards ---------- */
  document.querySelectorAll('.project-card').forEach(card => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ---------- PROJECT FILTER ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-cat');
        const show = filter === 'all' || cat === filter;
        card.style.display = show ? '' : 'none';
        if (show) requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = card.style.transform || 'none'; });
      });
    });
  });

  /* ---------- TESTIMONIAL SLIDER ---------- */
  const slides = document.querySelectorAll('.testi-slide');
  const dots = document.querySelectorAll('.testi-dot');
  if (slides.length){
    let active = 0;
    const show = (i) => {
      slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
      dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      active = i;
    };
    dots.forEach((d, idx) => d.addEventListener('click', () => show(idx)));
    setInterval(() => show((active + 1) % slides.length), 5500);
  }

  /* ---------- MARQUEE DUPLICATE (seamless loop) ---------- */
  document.querySelectorAll('.marquee-track').forEach(track => {
    track.innerHTML += track.innerHTML;
  });

  /* ---------- RIPPLE EFFECT ---------- */
  document.querySelectorAll('.btn, .filter-btn, .social-pill, .pc-icon-link').forEach(el => {
    el.addEventListener('click', function (e) {
      const r = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (e.clientX - r.left) + 'px';
      ripple.style.top = (e.clientY - r.top) + 'px';
      ripple.style.width = ripple.style.height = Math.max(r.width, r.height) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- CONTACT FORM VALIDATION ---------- */
  const form = document.querySelector('.contact-form');
  if (form){
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        const wrap = field.closest('.form-field');
        const errorEl = wrap.querySelector('.error-msg');
        let ok = field.value.trim().length > 0;
        if (field.type === 'email' && ok){
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        }
        wrap.classList.toggle('invalid', !ok);
        if (errorEl) errorEl.textContent = ok ? '' : (field.type === 'email' ? 'Enter a valid email address.' : 'This field is required.');
        if (!ok) valid = false;
      });
      if (!valid) return;
      if (status) status.textContent = 'Sending…';
      setTimeout(() => {
        if (status) status.textContent = 'Message sent — thank you. I will reply within 24 hours.';
        form.reset();
      }, 900);
    });
  }

  /* ---------- LAZY LOAD IMAGES (data-src) ---------- */
  const lazyImgs = document.querySelectorAll('img[data-src]');
  if (lazyImgs.length){
    const imgIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        imgIO.unobserve(img);
      });
    }, { rootMargin: '200px' });
    lazyImgs.forEach(img => imgIO.observe(img));
  }
});