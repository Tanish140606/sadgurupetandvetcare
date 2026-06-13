/* ============================================================
   SADGURU PET AND VET CARE — main.js
   Common JS: navbar, WhatsApp, back-to-top, open/closed status
   ============================================================ */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '918788968395';
  const OPEN_HOUR  = 8;   // 8 AM
  const CLOSE_HOUR = 21;  // 9 PM

  /* ── Open / Closed Status ─────────────────────────────── */
  function getShopStatus() {
    const now  = new Date();
    const hour = now.getHours();
    return hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  }

  function updateStatusBadges() {
    const isOpen = getShopStatus();
    document.querySelectorAll('.shop-status').forEach(el => {
      el.className = 'shop-status status-badge ' + (isOpen ? 'status-badge--open' : 'status-badge--closed');
      el.innerHTML = isOpen ? '🟢 Open Now' : '🔴 Closed';
    });

    // Timings table — highlight today's row
    const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const today = dayNames[new Date().getDay()];
    document.querySelectorAll('.timings-table tr[data-day]').forEach(row => {
      if (row.getAttribute('data-day') === today) {
        row.classList.add('today');
        const statusCell = row.querySelector('.row-status');
        if (statusCell) {
          statusCell.innerHTML = isOpen
            ? '<span style="color:#17a34a;font-weight:700">Open Now ✓</span>'
            : '<span style="color:#dc2626;font-weight:600">Closed</span>';
        }
      }
    });
  }

  /* ── Hamburger Menu ────────────────────────────────────── */
  function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks  = document.querySelector('.navbar-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  }

  /* ── Active Navbar Link ───────────────────────────────── */
  function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-links a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ── Back to Top ──────────────────────────────────────── */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── WhatsApp Float ───────────────────────────────────── */
  function initWhatsApp() {
    const el = document.querySelector('.whatsapp-float');
    if (!el) return;
    el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20found%20your%20shop%20online%20and%20would%20like%20to%20enquire%20about%20your%20products.`;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  }

  /* ── Scroll Arrow (Hero) ──────────────────────────────── */
  function initScrollArrow() {
    const arrow = document.querySelector('.scroll-arrow');
    if (!arrow) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        arrow.classList.add('hidden');
      } else {
        arrow.classList.remove('hidden');
      }
    }, { passive: true });

    arrow.addEventListener('click', () => {
      const next = document.querySelector('.scroll-arrow').closest('.hero-section')?.nextElementSibling;
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ── Init ─────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    updateStatusBadges();
    initHamburger();
    setActiveLink();
    initBackToTop();
    initWhatsApp();
    initScrollArrow();
  });

  // Expose WhatsApp number for products.js
  window.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
})();
