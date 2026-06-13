/* ═══════════════════════════════════════════════════════════
   SADGURU PET AND VET CARE — sale.js
   SALE SETTINGS — Edit here to turn sale on/off
   ═══════════════════════════════════════════════════════════ */

const SALE_ACTIVE   = true;   // ← Change to true to activate sale
const SALE_TEXT     = "🎉 Special Sale — Limited time offer on selected products! Visit us today!";
const SALE_END_DATE = "31 Dec 2025";
const SALE_DISCOUNT = "Up to 20% off";

/* ═══════════════════════════════════════════════════════════
   DO NOT EDIT BELOW THIS LINE
   ═══════════════════════════════════════════════════════════ */

(function () {
  // ── Sale Banner (above navbar) ──────────────────────────
  function initBanner() {
    const banner = document.getElementById('sale-banner');
    if (!banner) return;

    if (!SALE_ACTIVE) {
      banner.style.display = 'none';
      return;
    }

    // Check if dismissed this session
    if (sessionStorage.getItem('saleBannerDismissed')) return;

    banner.innerHTML = `
      <span>${SALE_TEXT} — Valid till <strong>${SALE_END_DATE}</strong></span>
      <button class="banner-close" aria-label="Close sale banner">✕</button>
    `;
    banner.style.display = 'block';
    requestAnimationFrame(() => {
      banner.classList.add('visible');
    });

    banner.querySelector('.banner-close').addEventListener('click', () => {
      banner.classList.remove('visible');
      setTimeout(() => { banner.style.display = 'none'; }, 400);
      sessionStorage.setItem('saleBannerDismissed', '1');
    });
  }

  // ── Sale Section on Home Page ───────────────────────────
  function initSaleSection() {
    const section = document.getElementById('sale-section');
    if (!section) return;
    section.style.display = SALE_ACTIVE ? 'block' : 'none';
  }

  // ── Sale Badges on Product Cards ───────────────────────
  function initSaleBadges() {
    if (SALE_ACTIVE) {
      document.body.classList.add('sale-active');
    } else {
      document.body.classList.remove('sale-active');
    }
  }

  // ── Populate sale section content ──────────────────────
  function populateSaleSection() {
    const title   = document.getElementById('sale-section-title');
    const disc    = document.getElementById('sale-section-discount');
    const validEl = document.getElementById('sale-section-valid');

    if (title)   title.textContent  = SALE_TEXT;
    if (disc)    disc.textContent   = SALE_DISCOUNT;
    if (validEl) validEl.textContent = `Valid till: ${SALE_END_DATE}`;
  }

  // Run on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    initBanner();
    initSaleSection();
    initSaleBadges();
    populateSaleSection();
  });

  // Expose globally so products.js can read
  window.SALE_ACTIVE   = SALE_ACTIVE;
  window.SALE_TEXT     = SALE_TEXT;
  window.SALE_END_DATE = SALE_END_DATE;
  window.SALE_DISCOUNT = SALE_DISCOUNT;
})();
