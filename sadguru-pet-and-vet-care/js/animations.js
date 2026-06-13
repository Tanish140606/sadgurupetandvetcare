/* ============================================================
   SADGURU PET AND VET CARE — animations.js
   Scroll animations & stat counter
   ============================================================ */

(function () {
  'use strict';

  /* ── Intersection Observer: Fade Up ──────────────────────
     Only used for STATIC page sections (hero, stats, why cards etc.)
     Product cards use instant visibility — no fade-in on tab switch.
     ────────────────────────────────────────────────────────── */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  function initFadeUp() {
    /* Only observe static elements — skip product cards (they are
       inside #products-grid and handle their own visibility) */
    document.querySelectorAll('.fade-up:not(#products-grid .fade-up)').forEach(el => {
      fadeObserver.observe(el);
    });
  }

  /* ── Stat Counter Animation ──────────────────────────── */
  function animateValue(el, start, end, duration, suffix) {
    const isPercent = suffix === '%';
    const isPlus    = el.dataset.suffix === '+';
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(start + (end - start) * eased);
      el.textContent = current + (isPlus ? '+' : '') + (isPercent ? '%' : '');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function initStatCounter() {
    const statEls = document.querySelectorAll('[data-count]');
    if (!statEls.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const end    = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          animateValue(el, 0, end, 2000, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statEls.forEach(el => observer.observe(el));
  }

  /* ── Init ─────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initFadeUp();
    initStatCounter();
  });
})();
