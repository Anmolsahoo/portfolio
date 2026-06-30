/* scroll.js — scroll progress, navbar state, reveal-on-scroll, active nav, back-to-top */
(function(){
  const navbar = document.querySelector('.navbar');
  const progress = document.querySelector('.scroll-progress');
  const toTop = document.querySelector('.to-top');

  function onScroll(){
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 30);
    if (progress){
      const doc = document.documentElement;
      const pct = (y / (doc.scrollHeight - doc.clientHeight)) * 100;
      progress.style.width = pct + '%';
    }
    if (toTop) toTop.style.opacity = y > 500 ? '1' : '0';
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop){
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger, .hero-title');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });
  revealEls.forEach(el => io.observe(el));

  // active nav link by section in view
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (sections.length && navLinks.length){
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(s => navIO.observe(s));
  }

  // mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.nav-links');
  if (navToggle && mobileMenu){
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      mobileMenu.classList.toggle('mobile-open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      mobileMenu.classList.remove('mobile-open');
    }));
  }
})();