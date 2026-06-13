/* ============================================================
   SADGURU PET AND VET CARE — products.js
   40 products: 23 Cat + 17 Dog  (verified from Excel)
   ============================================================ */

(function () {
  'use strict';

  /* ── Inline SVG data-URI placeholders ───────────────────────
     Embedded in JS so they never depend on a file path.
     Replace CAT_PH / DOG_PH per-product when real photos arrive.
     ────────────────────────────────────────────────────────── */
  const CAT_PH = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23eef3fc'/%3E%3Cellipse cx='150' cy='178' rx='52' ry='40' fill='%23b8d0f5'/%3E%3Cellipse cx='96' cy='140' rx='23' ry='30' fill='%23b8d0f5'/%3E%3Cellipse cx='204' cy='140' rx='23' ry='30' fill='%23b8d0f5'/%3E%3Cellipse cx='118' cy='100' rx='20' ry='26' fill='%23b8d0f5'/%3E%3Cellipse cx='182' cy='100' rx='20' ry='26' fill='%23b8d0f5'/%3E%3Cpolygon points='105,64 82,30 128,62' fill='%23b8d0f5' opacity='.6'/%3E%3Cpolygon points='195,64 218,30 172,62' fill='%23b8d0f5' opacity='.6'/%3E%3Ctext x='150' y='240' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%234a6fa5' font-weight='600'%3ECat Food%3C/text%3E%3Ctext x='150' y='260' text-anchor='middle' font-family='sans-serif' font-size='11' fill='%238aaad0'%3EImage coming soon%3C/text%3E%3C/svg%3E";
  const DOG_PH = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23f0f7ee'/%3E%3Cellipse cx='150' cy='178' rx='52' ry='40' fill='%23a5d6a7'/%3E%3Cellipse cx='96' cy='140' rx='23' ry='30' fill='%23a5d6a7'/%3E%3Cellipse cx='204' cy='140' rx='23' ry='30' fill='%23a5d6a7'/%3E%3Cellipse cx='118' cy='100' rx='20' ry='26' fill='%23a5d6a7'/%3E%3Cellipse cx='182' cy='100' rx='20' ry='26' fill='%23a5d6a7'/%3E%3Cellipse cx='100' cy='88' rx='22' ry='34' fill='%23a5d6a7' opacity='.6' transform='rotate(-25 100 88)'/%3E%3Cellipse cx='200' cy='88' rx='22' ry='34' fill='%23a5d6a7' opacity='.6' transform='rotate(25 200 88)'/%3E%3Ctext x='150' y='240' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%232e7d32' font-weight='600'%3EDog Food%3C/text%3E%3Ctext x='150' y='260' text-anchor='middle' font-family='sans-serif' font-size='11' fill='%2366bb6a'%3EImage coming soon%3C/text%3E%3C/svg%3E";

  /* ── Brand auto-detect ──────────────────────────────────── */
  function brand(name) {
    if (/drools/i.test(name))             return 'Drools';
    if (/purepet|pure\s?pet/i.test(name)) return 'Purepet';
    if (/kitty\s?yums/i.test(name))       return 'Kitty Yums';
    if (/canine\s?creek/i.test(name))     return 'Canine Creek';
    if (/let.s\s?bite/i.test(name))       return "Let's Bite";
    if (/maxi/i.test(name))               return 'Maxi';
    if (/baked\s?delights/i.test(name))   return 'Baked Delights';
    return 'Other';
  }

  /* ═══════════════════════════════════════════════════════════
     CAT PRODUCTS — 23 items
     ═══════════════════════════════════════════════════════════ */
  const CAT_PRODUCTS = [
    { name: "Let's Bite Kitten 400g",                    mrp: 225,  img: "images/products/lets-bite-kitten-400g.jpeg" },
    { name: "Purepet Cat Combo Laddi 70g",               mrp: 40,   img: CAT_PH },
    { name: "PurePet Kitten 65g",                        mrp: 45,   img: CAT_PH },
    { name: "Maxi Cat 20kg",                             mrp: 3799, img: "images/products/maxi-cat-20kg.jpg" },
    { name: "Let's Bite Persian 400g",                   mrp: 225,  img: "images/products/lets-bite-persian-400g.png" },
    { name: "Purepet Cat Adult Ocean Fish 2.8kg",        mrp: 499,  img: "images/products/purepet-cat-adult-ocean-fish-2.8kg.jpg" },
    { name: "PurePet Creamy Tuna & Bonito",   mrp: 80,   img: "images/products/purepet-creamy-tuna-bonito.webp" },
    { name: "PurePet Creamy Real Chicken",    mrp: 80,   img: "images/products/purepet-creamy-real-chicken.jpg" },
    { name: "PurePet Creamy Crab & Chicken",  mrp: 80,   img: "images/products/purepet-creamy-crab-chicken.jpg" },
    { name: "PurePet Cat Real Chicken In Gravy",  mrp: 30,   img: "images/products/purepet-cat-real-chicken-gravy.png" },
    { name: "PurePet Kitten Real OceanFish Gravy", mrp: 30,   img: "images/products/purepet-kitten-oceanfish-gravy.jpg" },
    { name: "PurePet Peak Cat Adult Combo Laddi 30gm",  mrp: 10,   img: "images/products/purepet-peak-cat-adult-combo-30gm.png" },
    { name: "PurePet Peak Cat Kitten Combo Laddi 30gm", mrp: 10,   img: "images/products/purepet-peak-cat-kitten-combo-30gm.png" },
    { name: "PurePet Peak Cat Adult Combo 1kg",         mrp: 249,  img: "images/products/purepet-peak-cat-adult-1kg.jpg" },
    { name: "PurePet Peak Cat Kitten Combo 1kg",        mrp: 299,  img: "images/products/purepet-peak-cat-kitten-1kg.jpg" },
    { name: "Kitty Yums Persian 1.2kg",                 mrp: 435,  img: "images/products/kitty-yums-persian-1.2kg.jpg" },
    { name: "Kitty Yums Cat Adult 1.2kg",               mrp: 420,  img: "images/products/kitty-yums-cat-adult-1.2kg.jpg" },
    { name: "Drools Cat Ocean Fish 40g",                mrp: 20,   img: "images/products/drools-cat-ocean-fish-40g.jpg" },
    { name: "Drools Kitten Ocean Fish 40g",             mrp: 20,   img: "images/products/drools-kitten-ocean-fish-40g.jpg" },
    { name: "Kitty Yums Kitten 400g",                   mrp: 185,  img: "images/products/kitty-yums-kitten-400g.png" },
    { name: "Drools Kitten Ocean Fish Std 400g",        mrp: 140,  img: "images/products/drools-kitten-ocean-fish-std-400g.jpg" },
    { name: "Kitty Yums Kitten 1kg",                    mrp: 399,  img: "images/products/kitty-yums-kitten-1kg.png" },
    { name: "Drools Ocean Fish Std 400g",               mrp: 140,  img: "images/products/drools-ocean-fish-std-400g.avif" },
  ].map(p => ({ ...p, brand: brand(p.name), alt: p.name + ' cat food' }));

  /* ═══════════════════════════════════════════════════════════
     DOG PRODUCTS — 17 items
     ═══════════════════════════════════════════════════════════ */
  const DOG_PRODUCTS = [
    { name: "Maxi Adult 20kg",                          mrp: 2999, img: "images/products/maxi-adult-20kg.jpg" },
    { name: "Purepet CV Puppy 1kg",                     mrp: 199,  img: "images/products/purepet-cv-puppy-1kg.avif" },
    { name: "Purepet CV Adult 1kg",                     mrp: 199,  img: "images/products/purepet-cv-adult-1kg.jpg" },
    { name: "PurePet Fresh Food Combo 100gm",           mrp: 410,  img: "images/products/purepet-fresh-food-100g.jpg" },
    { name: "PurePet Fresh Food Combo 300gm",           mrp: 1050, img: "images/products/purepet-fresh-food-300gm.jpg" },
    { name: "Canine Creek Starter 1.2kg",               mrp: 1049, img: "images/products/canine-creek-starter-1.2kg.png" },
    { name: "Canine Creek Puppy 1.2kg",                 mrp: 849,  img: "images/products/canine-creek-puppy-1.2kg.jpg" },
    { name: "Baked Delights 1",                         mrp: 210,  img: "images/products/baked-delights-1.jpg" },
    { name: "Baked Delights 2",                         mrp: 199,  img: "images/products/baked-delights-2.jpg" },
    { name: "Drools Chicken and Egg Adult 40g",         mrp: 10,   img: "images/products/drools-chicken-egg-adult-40g.jpg" },
    { name: "Canine Creek Combo 400g",                  mrp: 260,  img: "images/products/canine-creek-combo-400g.png" },
    { name: "Drools Chicken and Egg Puppy Std 400g",    mrp: 109,  img: "images/products/drools-chicken-egg-puppy-400g.jpg" },
    { name: "Drools Chicken and Egg Adult Std 400g",    mrp: 109,  img: "images/products/drools-chicken-egg-adult-400g.jpg" },
    { name: "Drools Chicken Egg Puppy 1.2kg Promo",     mrp: 280,  img: "images/products/drools-chicken-egg-puppy-1.2kg.jpg" },
    { name: "Drools Chicken Egg Adult 1.2kg Promo",     mrp: 260,  img: "images/products/drools-chicken-egg-adult-1.2kg.png" },
    { name: "Drools Chicken and Milk Puppy 40gm",       mrp: 10,   img: "images/products/drools-chicken-milk-puppy-40gm.jpg" },
    { name: "Drools Chicken and Milk Puppy 1.2kg",      mrp: 280,  img: "images/products/drools-chicken-milk-puppy-1.2kg.png" },
  ].map(p => ({ ...p, brand: brand(p.name), alt: p.name + ' dog food' }));

  /* ── State ──────────────────────────────────────────────── */
  let currentAnimal = 'cat';
  let currentBrand  = 'All';
  let searchQuery   = '';

  /* ── WhatsApp link ──────────────────────────────────────── */
  function waLink(p) {
    const msg = encodeURIComponent(
      'Hi! I\'m interested in ' + p.name + ' (MRP \u20B9' + p.mrp + '). Is it available at Sadguru Pet and Vet Care?'
    );
    return 'https://wa.me/918788968395?text=' + msg;
  }

  /* ── WhatsApp SVG icon ──────────────────────────────────── */
  const WA_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

  /* ── Filter ─────────────────────────────────────────────── */
  function filtered() {
    const pool = currentAnimal === 'cat' ? CAT_PRODUCTS : DOG_PRODUCTS;
    return pool.filter(function(p) {
      var byBrand  = currentBrand === 'All' || p.brand === currentBrand;
      var q        = searchQuery.toLowerCase().trim();
      var bySearch = !q || p.name.toLowerCase().indexOf(q) !== -1 || p.brand.toLowerCase().indexOf(q) !== -1;
      return byBrand && bySearch;
    });
  }

  /* ── Render ─────────────────────────────────────────────────
     Cards are rendered WITHOUT fade-up class.
     They use a CSS stagger animation instead (card-appear keyframe)
     so visibility is NEVER dependent on JS observer timing.
     ────────────────────────────────────────────────────────── */
  function render() {
    var grid    = document.getElementById('products-grid');
    var countEl = document.getElementById('product-count');
    if (!grid) return;

    var products    = filtered();
    var animalLabel = currentAnimal === 'cat' ? 'cat' : 'dog';

    if (countEl) {
      countEl.innerHTML = 'Showing <strong>' + products.length + '</strong> ' + animalLabel + ' product' + (products.length !== 1 ? 's' : '');
    }

    if (products.length === 0) {
      grid.innerHTML = '<div class="no-results"><div class="no-results-icon">\uD83D\uDD0D</div><h3>No products found</h3><p>Try adjusting your search or filter</p></div>';
      return;
    }

    /* Build all cards — no fade-up, CSS animation handles appearance */
    grid.innerHTML = products.map(function(p, i) {
      return '<div class="product-card card-appear" style="animation-delay:' + Math.min(i * 0.04, 0.32).toFixed(2) + 's">' +
        '<div class="card-image-wrap">' +
          '<img src="' + p.img + '" alt="' + p.alt + '" width="300" height="300" loading="' + (i < 8 ? 'eager' : 'lazy') + '">' +
          '<span class="sale-badge">SALE</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<span class="brand-badge">' + p.brand + '</span>' +
          '<p class="card-name">' + p.name + '</p>' +
          '<div class="card-price">\u20B9' + p.mrp.toLocaleString('en-IN') + '<span class="mrp-label"> MRP</span></div>' +
          '<a href="' + waLink(p) + '" target="_blank" rel="noopener noreferrer" class="card-enquire" aria-label="Enquire about ' + p.name + ' on WhatsApp">' +
            WA_ICON + ' Enquire on WhatsApp' +
          '</a>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ── Switch animal tab ──────────────────────────────────── */
  function switchAnimal(animal) {
    if (currentAnimal === animal) return;
    currentAnimal = animal;
    currentBrand  = 'All';
    searchQuery   = '';

    /* Update tab UI */
    document.querySelectorAll('.animal-tab').forEach(function(t) {
      var on = t.dataset.animal === animal;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });

    /* Reset ALL brand buttons then activate "All" */
    document.querySelectorAll('.brand-btn').forEach(function(b) {
      b.classList.remove('active');
    });
    var allBtn = document.querySelector('.brand-btn[data-brand="All"]');
    if (allBtn) allBtn.classList.add('active');

    /* Reset search */
    var inp = document.getElementById('product-search');
    if (inp) inp.value = '';

    /* Fade section out, swap content, fade back in */
    var section = document.getElementById('products-section');
    if (section) {
      section.style.opacity = '0';
      section.style.transition = 'opacity 0.2s ease';
      setTimeout(function() {
        render();
        section.style.opacity = '1';
      }, 200);
    } else {
      render();
    }
  }

  /* ── Init ───────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function() {

    /* Pre-select from URL hash: products.html#dog */
    var hash = window.location.hash.replace('#', '');
    if (hash === 'dog') {
      currentAnimal = 'dog';
      document.querySelectorAll('.animal-tab').forEach(function(t) {
        var on = t.dataset.animal === 'dog';
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
    }

    /* Initial render */
    render();

    /* Tab clicks */
    document.querySelectorAll('.animal-tab').forEach(function(tab) {
      tab.addEventListener('click', function() { switchAnimal(tab.dataset.animal); });
    });

    /* Brand filter */
    document.querySelectorAll('.brand-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        currentBrand = btn.dataset.brand;
        document.querySelectorAll('.brand-btn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        render();
      });
    });

    /* Live search */
    var searchInput = document.getElementById('product-search');
    if (searchInput) {
      searchInput.addEventListener('input', function(e) {
        searchQuery = e.target.value;
        render();
      });
    }
  });

})();
