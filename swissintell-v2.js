/* ── Swissintell v2 — Interactions ── */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Scroll Reveal ── */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach(el => {
    const d = el.dataset.revealDelay;
    if (d) el.style.transitionDelay = d + 'ms';
    revealObs.observe(el);
  });

  /* ── Stats Counter Animation ── */
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur = 2000;
      const start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  /* ── Active Nav on Scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-pill a[href^="#"]');
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector('.nav-pill a[href="#' + e.target.id + '"]');
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => navObs.observe(s));

  /* ── Coverflow Carousel — removed ── */

  /* ── Parallax on Scroll (globe + cross) ── */
  const globe = document.querySelector('.globe-wrap');
  const cross = document.querySelector('.swiss-cross');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (globe) globe.style.transform = 'translateY(calc(-50% + ' + (y * 0.12) + 'px))';
        if (cross) cross.style.transform = 'translate(' + (Math.sin(y * 0.003) * 30) + 'px, ' + (y * -0.08) + 'px) rotate(' + (y * 0.01) + 'deg)';
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ── Hamburger Menu ── */
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.querySelector('.mobile-overlay');
  if (hamburger && overlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-open');
      overlay.classList.toggle('is-open');
      document.body.style.overflow = overlay.classList.contains('is-open') ? 'hidden' : '';
    });
    overlay.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

});
