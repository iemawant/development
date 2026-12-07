/* ============================================================
   PARI GOLD — App Engine
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const fmtFa = n => Math.round(n).toLocaleString('fa-IR');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- State (localStorage) ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('pg_' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('pg_' + k, JSON.stringify(v)); } catch {} },
    del(k)    { try { localStorage.removeItem('pg_' + k); } catch {} },
  };

  let customProducts = store.get('custom', []);
  let PRODUCTS = [...BASE_PRODUCTS, ...customProducts];
  let cart = store.get('cart', []);
  let wishlist = store.get('wish', []);

  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------- Toasts ---------- */
  const toastWrap = $('#toastWrap');
  function toast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className = 'toast ' + type;
    const icon = type === 'success'
      ? '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 6L9 17l-5-5"/></svg>'
      : '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.01"/></svg>';
    t.innerHTML = icon + '<span>' + msg + '</span>';
    toastWrap.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 2800);
  }

  /* ---------- Gold sparks on interactive elements ---------- */
  const SPARK_SVG = '<svg class="spark" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 7.2L21 11l-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2z"/></svg>';
  function sparkle(e, el) {
    if (reduceMotion) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      s.innerHTML = SPARK_SVG.replace('class="spark"', '');
      s.style.cssText = `position:absolute;pointer-events:none;z-index:5;color:#FFF3C9;filter:drop-shadow(0 0 5px rgba(255,243,201,.85));left:${(e.clientX - r.left) + (Math.random() * 34 - 17)}px;top:${(e.clientY - r.top) + (Math.random() * 34 - 17)}px;width:${8 + Math.random() * 9}px;height:${8 + Math.random() * 9}px;`;
      s.style.animation = `sparkFly ${0.55 + Math.random() * 0.45}s ${Math.random() * 0.12}s var(--ease-out) forwards`;
      el.appendChild(s);
      setTimeout(() => s.remove(), 1200);
    }
  }
  // keyframes for spark flight
  const sparkStyle = document.createElement('style');
  sparkStyle.textContent = `@keyframes sparkFly{0%{opacity:0;transform:scale(.3) translateY(0)}25%{opacity:1}100%{opacity:0;transform:scale(0) translateY(-38px) rotate(90deg)}}`;
  document.head.appendChild(sparkStyle);

  document.addEventListener('click', e => {
    const b = e.target.closest('.btn-gold, .chip, .icon-btn, .p-heart');
    if (b) sparkle(e, b);
  });

  /* ---------- Header scroll ---------- */
  const header = $('.site-header');
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 8), { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        if (en.target.querySelector('[data-count]') || en.target.hasAttribute('data-count')) {
          startCounters(en.target);
        }
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  const observeReveals = () => $$('[data-reveal]:not(.in)').forEach(el => io.observe(el));

  /* ---------- Counters ---------- */
  function startCounters(scope) {
    $$('[data-count]', scope.matches?.('[data-count]') ? scope.parentElement : scope).forEach(el => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = +el.dataset.count, dur = 1400;
      if (reduceMotion) { el.textContent = fmtFa(target); return; }
      const t0 = performance.now();
      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = fmtFa(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  /* ============================================================
     GOLD PRICE ENGINE (signature)
     ============================================================ */
  const goldGrid = $('#goldGrid');
  const goldTime = $('#goldTime');
  let sparkHist = {};
  Object.keys(GOLD).forEach(k => { sparkHist[k] = Array.from({ length: 22 }, () => GOLD[k].base * (1 + (Math.random() - .5) * 0.004)); });

  function goldSparkPath(key, w = 100, h = 30) {
    const arr = sparkHist[key];
    const min = Math.min(...arr), max = Math.max(...arr), span = (max - min) || 1;
    return arr.map((v, i) => `${(i / (arr.length - 1)) * w},${h - ((v - min) / span) * (h - 4) - 2}`).join(' ');
  }

  function renderGold() {
    const wide = `
      <article class="price-card wide" data-reveal>
        <div>
          <div class="pc-label"><span class="dot"></span> طلای ۱۸ عیار — مبنای معاملاتی</div>
          <div class="pc-value" id="pc-g18" data-key="g18">${fmt(GOLD.g18.value)}</div>
          <div class="pc-meta">
            <span class="pc-chg up" id="chg-g18">▲ ۰٫۰۰٪</span>
            <span class="pc-unit">تومان / گرم</span>
          </div>
        </div>
        <svg class="sparkline" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
          <polyline id="sp-g18" points="${goldSparkPath('g18')}"></polyline>
        </svg>
      </article>
      <article class="price-card wide" data-reveal style="--d:.08s">
        <div>
          <div class="pc-label"><span class="dot"></span> طلای ۲۴ عیار — آبشده و سرمایه‌ای</div>
          <div class="pc-value" id="pc-g24" data-key="g24">${fmt(GOLD.g24.value)}</div>
          <div class="pc-meta">
            <span class="pc-chg up" id="chg-g24">▲ ۰٫۰۰٪</span>
            <span class="pc-unit">تومان / گرم</span>
          </div>
        </div>
        <svg class="sparkline" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
          <polyline id="sp-g24" points="${goldSparkPath('g24')}"></polyline>
        </svg>
      </article>`;

    const small = TICKER_KEYS.slice(2).map((k, i) => `
      <article class="price-card" data-reveal style="--d:${0.12 + i * 0.07}s">
        <div class="pc-label"><span class="dot"></span> ${GOLD[k].label}</div>
        <div class="pc-value" id="pc-${k}" data-key="${k}">${fmt(GOLD[k].value)}</div>
        <div class="pc-meta">
          <span class="pc-chg up" id="chg-${k}">▲ ۰٫۰۰٪</span>
          <span class="pc-unit">${GOLD[k].unit === 'coin' ? 'تومان' : GOLD[k].unit === 'usd' ? 'دلار' : 'تومان'}</span>
        </div>
        <svg class="sparkline" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
          <polyline id="sp-${k}" points="${goldSparkPath(k)}"></polyline>
        </svg>
      </article>`).join('');

    goldGrid.innerHTML = wide + small;
    observeReveals();
    updateGoldTime();
  }

  function updateGoldTime() {
    const d = new Date();
    goldTime.textContent = d.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function tickGold(force) {
    Object.keys(GOLD).forEach(k => {
      const g = GOLD[k];
      const drift = (Math.random() - 0.485) * (g.base * 0.0012);
      const pull = (g.base - g.value) * 0.02;
      g.prev = g.value;
      g.value = Math.max(g.base * 0.97, Math.min(g.base * 1.03, g.value + drift + pull));
      sparkHist[k].push(g.value);
      if (sparkHist[k].length > 22) sparkHist[k].shift();

      const el = $('#pc-' + k);
      const chg = $('#chg-' + k);
      const poly = $('#sp-' + k);
      if (!el) return;

      const up = g.value >= (g.prev ?? g.value);
      el.textContent = fmt(g.value);
      el.classList.remove('up', 'down');
      if (force || Math.abs(g.value - (g.prev ?? g.value)) > 1) {
        el.classList.add(up ? 'up' : 'down');
        setTimeout(() => el.classList.remove('up', 'down'), 1200);
      }
      const pct = ((g.value - g.base) / g.base) * 100;
      if (chg) {
        chg.textContent = (pct >= 0 ? '▲ ' : '▼ ') + fmtFa(Math.abs(pct).toFixed(2)) + '٪';
        chg.className = 'pc-chg ' + (pct >= 0 ? 'up' : 'down');
      }
      if (poly) poly.setAttribute('points', goldSparkPath(k));
    });
    updateGoldTime();
    renderTicker();
  }

  /* ---------- Ticker strip ---------- */
  const tickerTrack = $('#tickerTrack');
  function renderTicker() {
    const items = TICKER_KEYS.map(k => {
      const g = GOLD[k];
      const up = g.value >= (g.prev ?? g.value);
      return `<div class="tk"><span>${g.label}</span><b class="${up ? 'up' : 'down'}">${fmt(g.value)}</b>
        <span class="tri ${up ? 'up' : 'down'}">${up ? '▲' : '▼'}</span></div>`;
    }).join('');
    tickerTrack.innerHTML = items + items; // duplicate for seamless loop
  }

  $('#refreshGold').addEventListener('click', () => { tickGold(true); toast('تابلوی قیمت به‌روز شد'); });

  /* ============================================================
     CATEGORIES MOSAIC
     ============================================================ */
  const catGrid = $('#catGrid');
  function renderCats() {
    const tiles = [
      { key: 'bracelet', cls: 'big' }, { key: 'ring', cls: 'tall' },
      { key: 'necklace', cls: '' }, { key: 'earring', cls: '' },
      { key: 'fullset', cls: 'wide' }, { key: 'halfset', cls: '' },
    ];
    catGrid.innerHTML = tiles.map((t, i) => {
      const c = CATS[t.key];
      const count = PRODUCTS.filter(p => p.cat === t.key).length;
      return `<a class="cat-tile ${t.cls}" href="#shop" data-cat="${t.key}" data-reveal style="--d:${i * 0.07}s">
        <img src="${CAT_IMAGES[t.key]}" alt="${c.label}" loading="lazy">
        <div class="cat-info">
          <div><h3>${c.label}</h3><div class="count">${fmtFa(count)} مدل</div></div>
          <span class="cat-arrow">
            <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
          </span>
        </div>
      </a>`;
    }).join('');
    catGrid.addEventListener('click', e => {
      const tile = e.target.closest('[data-cat]');
      if (!tile) return;
      setCat(tile.dataset.cat);
    });
    observeReveals();
  }

  /* ============================================================
     SHOP: filters / sort / render
     ============================================================ */
  const grid = $('#productGrid');
  const resultCount = $('#resultCount');
  const loadMoreBtn = $('#loadMore');
  let state = { cat: 'all', gems: new Set(), sort: 'featured', visible: 8, query: '' };

  function filtered() {
    let list = [...PRODUCTS];
    if (state.cat !== 'all') list = list.filter(p => p.cat === state.cat);
    if (state.gems.size) list = list.filter(p => p.gem && state.gems.has(p.gem));
    if (state.query) {
      const q = state.query.trim().toLowerCase();
      list = list.filter(p =>
        (p.name + ' ' + p.desc + ' ' + p.tags.join(' ') + ' ' + (p.gem ? GEMS[p.gem].label : '') + ' ' + CATS[p.cat].label)
          .toLowerCase().includes(q));
    }
    switch (state.sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'weight-asc': list.sort((a, b) => a.weight - b.weight); break;
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
      case 'new':        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      default:           list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }

  function starsHtml(rating) {
    const full = Math.round(rating);
    return `<span class="stars" aria-label="امتیاز ${fmtFa(rating)} از ۵">` +
      Array.from({ length: 5 }, (_, i) =>
        `<svg class="ic ${i < full ? '' : 'off'}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>`
      ).join('') + '</span>';
  }

  function cardHtml(p) {
    const gem = p.gem ? GEMS[p.gem] : null;
    const hue = gem ? (STONES.find(s => s.key === p.gem)?.hue || '#D8B45C') : '#D8B45C';
    const discount = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return `<article class="p-card" data-id="${p.id}" data-reveal>
      <div class="p-media">
        <img src="${p.img}" alt="${p.name}" loading="lazy" width="500" height="510">
        ${discount ? `<span class="p-badge sale">٪${fmtFa(discount)} تخفیف</span>` : ''}
        ${p.isNew && !discount ? `<span class="p-badge new">جدید</span>` : ''}
        ${p.featured && !discount && !p.isNew ? `<span class="p-badge">ویژه</span>` : ''}
        <button class="p-heart ${wishlist.includes(p.id) ? 'active' : ''}" data-wish="${p.id}" aria-label="افزودن به علاقه‌مندی‌ها">
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21C7 16.5 3 13.2 3 9.3 3 6.4 5.3 4 8.1 4c1.7 0 3.1.8 3.9 2 .8-1.2 2.2-2 3.9-2C18.7 4 21 6.4 21 9.3c0 3.9-4 7.2-9 11.7Z"/></svg>
        </button>
        <button class="p-quick" data-qv="${p.id}">نمای سریع</button>
      </div>
      <div class="p-body">
        <span class="p-cat">${CATS[p.cat].label}</span>
        <h3 class="p-name">${p.name}</h3>
        <div class="p-specs">
          <span>وزن ${fmtFa(p.weight)} گرم</span>
          ${gem ? `<span>·</span><span class="gem-dot" style="background:${hue}"></span><span>${gem.label}</span>` : ''}
        </div>
        <div class="p-rate">${starsHtml(p.rating)} <span>${fmtFa(p.rating)} (${fmtFa(p.reviews)})</span></div>
        <div class="p-foot">
          <div class="p-price">
            ${p.old ? `<s>${fmt(p.old)}</s>` : ''}
            <b>${fmt(p.price)}</b>
            <span>تومان</span>
          </div>
          <button class="btn btn-gold btn-sm" data-add="${p.id}">افزودن</button>
        </div>
      </div>
    </article>`;
  }

  function renderShop() {
    const list = filtered();
    const shown = list.slice(0, state.visible);
    grid.innerHTML = shown.length
      ? shown.map(cardHtml).join('')
      : `<div class="empty-state">
           <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
           <h3>چیزی پیدا نشد</h3>
           <p>فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.</p>
           <button class="btn btn-ghost btn-sm" id="resetFilters">پاک کردن فیلترها</button>
         </div>`;
    resultCount.textContent = `${fmtFa(list.length)} مدل یافت شد`;
    loadMoreBtn.style.display = list.length > state.visible ? '' : 'none';
    observeReveals();
  }

  function setCat(cat) {
    state.cat = cat; state.visible = 8;
    $$('.shop-toolbar .chip[data-cat]').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    renderShop();
    $('#shop').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  $$('.shop-toolbar .chip[data-cat]').forEach(c => c.addEventListener('click', () => setCat(c.dataset.cat)));
  $$('.shop-toolbar .chip[data-gem]').forEach(c => c.addEventListener('click', () => {
    const g = c.dataset.gem;
    if (state.gems.has(g)) state.gems.delete(g); else state.gems.add(g);
    c.classList.toggle('active');
    state.visible = 8;
    renderShop();
  }));
  $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderShop(); });
  loadMoreBtn.addEventListener('click', () => { state.visible += 8; renderShop(); });

  grid.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    const qvBtn  = e.target.closest('[data-qv]');
    const wishBtn = e.target.closest('[data-wish]');
    const resetBtn = e.target.closest('#resetFilters');
    if (addBtn) addToCart(addBtn.dataset.add, 1, addBtn.closest('.p-card'));
    else if (qvBtn) openQv(qvBtn.dataset.qv);
    else if (wishBtn) toggleWish(wishBtn.dataset.wish, wishBtn);
    else if (resetBtn) {
      state = { cat: 'all', gems: new Set(), sort: 'featured', visible: 8, query: '' };
      $$('.shop-toolbar .chip').forEach(c => c.classList.remove('active'));
      $('.shop-toolbar .chip[data-cat="all"]').classList.add('active');
      $('#sortSelect').value = 'featured';
      renderShop();
    }
  });

  /* ============================================================
     SEARCH (autocomplete + live filter)
     ============================================================ */
  const searchInput = $('#searchInput');
  const searchDrop = $('#searchDrop');

  function searchResults(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(p =>
      (p.name + ' ' + p.desc + ' ' + p.tags.join(' ') + ' ' + (p.gem ? GEMS[p.gem].label + ' ' + GEMS[p.gem].en : '') + ' ' + CATS[p.cat].label)
        .toLowerCase().includes(q)).slice(0, 5);
  }

  function renderDrop(q) {
    const res = searchResults(q);
    if (!q.trim()) { searchDrop.classList.remove('open'); return; }
    searchDrop.innerHTML = res.length
      ? res.map(p => `<button class="sd-item" data-qv="${p.id}">
          <img src="${p.img}" alt="">
          <div><div class="sd-name">${p.name}</div><div class="sd-meta">${CATS[p.cat].label} · وزن ${fmtFa(p.weight)} گرم</div></div>
          <div class="sd-price">${fmt(p.price)}</div>
        </button>`).join('')
      : `<div class="sd-empty">نتیجه‌ای یافت نشد — «${q}»</div>`;
    searchDrop.classList.add('open');
  }

  searchInput?.addEventListener('input', e => renderDrop(e.target.value));
  searchInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      state.query = searchInput.value; state.cat = 'all'; state.visible = 12;
      $$('.shop-toolbar .chip').forEach(c => c.classList.remove('active'));
      $('.shop-toolbar .chip[data-cat="all"]').classList.add('active');
      renderShop();
      searchDrop.classList.remove('open');
      $('#shop').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (e.key === 'Escape') { searchDrop.classList.remove('open'); searchInput.blur(); }
  });
  searchDrop?.addEventListener('click', e => {
    const it = e.target.closest('[data-qv]');
    if (it) { openQv(it.dataset.qv); searchDrop.classList.remove('open'); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) searchDrop?.classList.remove('open');
  });
  $('#bnSearch')?.addEventListener('click', () => {
    if (window.innerWidth <= 960) {
      const q = prompt('جستجوی محصول (مثلاً: زمرد، دستبند، ست)');
      if (q !== null && q.trim()) {
        searchInput.value = q;
        state.query = q; state.cat = 'all'; state.visible = 12;
        renderShop();
        $('#shop').scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  /* ============================================================
     WISHLIST
     ============================================================ */
  function toggleWish(id, btn) {
    const i = wishlist.indexOf(id);
    if (i >= 0) { wishlist.splice(i, 1); toast('از علاقه‌مندی‌ها حذف شد'); }
    else { wishlist.push(id); toast('به علاقه‌مندی‌ها افزوده شد'); }
    store.set('wish', wishlist);
    if (btn) btn.classList.toggle('active', i < 0);
    updateBadges();
    const qvW = $('#qvWish');
    if (qvW && qvW.dataset.id === id) qvW.textContent = wishlist.includes(id) ? 'در علاقه‌مندی‌ها ♥' : 'علاقه‌مندی';
  }
  $('#wishBtn').addEventListener('click', () => {
    if (!wishlist.length) { toast('فهرست علاقه‌مندی‌ها خالی است', 'error'); return; }
    state.query = ''; state.cat = 'all';
    // show only wished: emulate by filtering
    const names = wishlist.map(id => byId(id)?.name).filter(Boolean);
    toast(`${fmtFa(names.length)} مورد در علاقه‌مندی‌ها: ${names[0]}${names.length > 1 ? ' و…' : ''}`);
    $$('.p-card').forEach(c => c.classList.toggle('flash', wishlist.includes(c.dataset.id)));
  });

  /* ============================================================
     CART
     ============================================================ */
  const cartDrawer = $('#cartDrawer');
  const scrim = $('#scrim');
  const cartBody = $('#cartBody');

  function addToCart(id, qty = 1, flashEl) {
    const p = byId(id);
    if (!p) return;
    const line = cart.find(l => l.id === id);
    if (line) line.qty += qty; else cart.push({ id, qty });
    store.set('cart', cart);
    updateBadges();
    renderCart();
    toast(`«${p.name}» به سبد افزوده شد`);
    if (flashEl) {
      flashEl.classList.add('flash');
      setTimeout(() => flashEl.classList.remove('flash'), 1600);
    }
  }

  function updateBadges() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    [['#cartBadge', n], ['#bnCartBadge', n]].forEach(([sel, v]) => {
      const b = $(sel);
      if (!b) return;
      b.textContent = fmtFa(v);
      b.classList.toggle('hidden', v === 0);
      if (v > 0) { b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 220); }
    });
    const w = $('#wishBadge');
    if (w) {
      w.textContent = fmtFa(wishlist.length);
      w.classList.toggle('hidden', wishlist.length === 0);
    }
    $('#wishBtn')?.classList.toggle('active', wishlist.length > 0);
  }

  function renderCart() {
    if (!cart.length) {
      cartBody.innerHTML = `<div class="cart-empty">
        <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>
        <h3>سبد شما خالی است</h3>
        <p>از میان کالکشن پری گلد، قطعه‌ی دلخواهتان را انتخاب کنید.</p>
        <button class="btn btn-gold btn-sm" id="cartGoShop">مشاهده‌ی فروشگاه</button>
      </div>`;
      $('#cartGoShop')?.addEventListener('click', () => {
        closeCart();
        $('#shop').scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      cartBody.innerHTML = cart.map(l => {
        const p = byId(l.id);
        if (!p) return '';
        return `<div class="cart-item">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <div class="ci-name">${p.name}</div>
            <div class="ci-meta">${CATS[p.cat].label} · وزن ${fmtFa(p.weight)} گرم</div>
            <div class="ci-price">${fmt(p.price * l.qty)} تومان</div>
            <div class="ci-qty">
              <button data-dec="${p.id}" aria-label="کاهش"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg></button>
              <b>${fmtFa(l.qty)}</b>
              <button data-inc="${p.id}" aria-label="افزایش"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></button>
            </div>
          </div>
          <button class="ci-remove" data-rm="${p.id}" aria-label="حذف">
            <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/></svg>
          </button>
        </div>`;
      }).join('');
    }
    const total = cart.reduce((s, l) => s + (byId(l.id)?.price || 0) * l.qty, 0);
    $('#cartTotal').innerHTML = `${fmt(total)} <small style="font-size:.7rem;color:var(--faint)">تومان</small>`;
    const pct = Math.min((total / SITE.freeShipping) * 100, 100);
    $('#shipBar').style.width = pct + '%';
    $('#shipMsg').textContent = total >= SITE.freeShipping
      ? 'ارسال شما رایگان شد! 🎉'
      : `تا ارسال رایگان ${fmt(SITE.freeShipping - total)} تومان مانده`;
  }

  cartBody.addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
    if (inc) { const l = cart.find(x => x.id === inc.dataset.inc); if (l) l.qty++; }
    if (dec) {
      const l = cart.find(x => x.id === dec.dataset.dec);
      if (l) { l.qty--; if (l.qty <= 0) cart = cart.filter(x => x.id !== dec.dataset.dec); }
    }
    if (rm) cart = cart.filter(x => x.id !== rm.dataset.rm);
    if (inc || dec || rm) {
      store.set('cart', cart);
      updateBadges();
      renderCart();
    }
  });

  function openCart() {
    renderCart();
    cartDrawer.classList.add('open');
    scrim.classList.add('show');
    document.body.classList.add('locked');
  }
  function closeCart() {
    cartDrawer.classList.remove('open');
    scrim.classList.remove('show');
    document.body.classList.remove('locked');
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#bnCart')?.addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  scrim.addEventListener('click', () => { closeCart(); closeQv(); closeAp(); });
  $('#checkoutBtn').addEventListener('click', () => {
    if (!cart.length) { toast('سبد خرید شما خالی است', 'error'); return; }
    toast('سفارش شما ثبت شد (دمو). همکاران تماس می‌گیرند.');
    cart = []; store.set('cart', cart);
    updateBadges(); renderCart();
    setTimeout(closeCart, 900);
  });

  /* ============================================================
     QUICK VIEW
     ============================================================ */
  const qvModal = $('#qvModal');
  let qvQty = 1, qvId = null;

  function openQv(id) {
    const p = byId(id);
    if (!p) return;
    qvId = id; qvQty = 1;
    $('#qvImg').src = p.img;
    $('#qvImg').alt = p.name;
    $('#qvCat').textContent = CATS[p.cat].label;
    $('#qvName').textContent = p.name;
    $('#qvRate').innerHTML = starsHtml(p.rating) + `<span>${fmtFa(p.rating)} از ۵ · ${fmtFa(p.reviews)} نظر</span>`;
    $('#qvDesc').textContent = p.desc;
    $('#qvWeight').textContent = fmtFa(p.weight) + ' گرم';
    $('#qvGem').textContent = p.gem ? GEMS[p.gem].label : '—';
    $('#qvPrice').textContent = fmt(p.price) + ' تومان';
    $('#qvOld').textContent = p.old ? fmt(p.old) + ' تومان' : '';
    $('#qvQty').textContent = '1';
    $('#qvWish').dataset.id = id;
    $('#qvWish').textContent = wishlist.includes(id) ? 'در علاقه‌مندی‌ها ♥' : 'علاقه‌مندی';
    qvModal.classList.add('open');
    document.body.classList.add('locked');
    $('#closeQv').focus();
  }
  function closeQv() {
    qvModal.classList.remove('open');
    if (!cartDrawer.classList.contains('open') && !$('#apModal').classList.contains('open'))
      document.body.classList.remove('locked');
  }
  $('#closeQv').addEventListener('click', closeQv);
  qvModal.addEventListener('click', e => { if (e.target === qvModal) closeQv(); });
  $('#qvPlus').addEventListener('click', () => { qvQty = Math.min(qvQty + 1, 9); $('#qvQty').textContent = fmtFa(qvQty); });
  $('#qvMinus').addEventListener('click', () => { qvQty = Math.max(qvQty - 1, 1); $('#qvQty').textContent = fmtFa(qvQty); });
  $('#qvAdd').addEventListener('click', () => {
    addToCart(qvId, qvQty);
    closeQv();
    openCart();
  });
  $('#qvWish').addEventListener('click', e => toggleWish(qvId, null));

  /* ============================================================
     ADD PRODUCT (demo)
     ============================================================ */
  const apModal = $('#apModal');
  const presetRow = $('#presetRow');
  let selPreset = IMAGE_PRESETS[0];

  function renderPresets() {
    presetRow.innerHTML = IMAGE_PRESETS.map((src, i) =>
      `<button type="button" class="${i === 0 ? 'sel' : ''}" data-preset="${src}" aria-label="عکس ${fmtFa(i + 1)}">
        <img src="${src}" alt="">
      </button>`).join('');
    presetRow.addEventListener('click', e => {
      const b = e.target.closest('[data-preset]');
      if (!b) return;
      selPreset = b.dataset.preset;
      $$('#presetRow button').forEach(x => x.classList.toggle('sel', x === b));
    }, { once: false });
  }

  function openAp() {
    apModal.classList.add('open');
    document.body.classList.add('locked');
    $('#apName').focus();
  }
  function closeAp() {
    apModal.classList.remove('open');
    if (!cartDrawer.classList.contains('open') && !qvModal.classList.contains('open'))
      document.body.classList.remove('locked');
  }
  $('#addProductBtn').addEventListener('click', openAp);
  $('#closeAp').addEventListener('click', closeAp);
  $('#apCancel').addEventListener('click', closeAp);
  apModal.addEventListener('click', e => { if (e.target === apModal) closeAp(); });

  $('#apForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#apName').value.trim();
    const weight = parseFloat($('#apWeight').value);
    const price = parseInt($('#apPrice').value, 10);
    let ok = true;
    const mark = (id, valid) => {
      $(id).classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    };
    mark('#f-name', name.length >= 2);
    mark('#f-weight', weight > 0);
    mark('#f-price', price > 0);
    if (!ok) { toast('لطفاً فیلدها را درست پر کنید', 'error'); return; }

    const p = {
      id: 'u' + Date.now(),
      name,
      cat: $('#apCat').value,
      weight,
      gem: $('#apGem').value || null,
      price,
      old: null,
      rating: 5,
      reviews: 0,
      img: selPreset,
      featured: false,
      isNew: true,
      tags: ['جدید', 'کاربر'],
      desc: $('#apDesc').value.trim() || 'مدل جدید افزوده‌شده توسط شما — ساخته‌شده در دموی پری گلد.',
    };
    customProducts.push(p);
    store.set('custom', customProducts);
    PRODUCTS = [...BASE_PRODUCTS, ...customProducts];
    renderShop();
    renderCats();
    closeAp();
    e.target.reset();
    toast(`«${p.name}» به کالکشن افزوده شد`);
    setTimeout(() => {
      const el = $(`.p-card[data-id="${p.id}"]`);
      if (el) {
        el.classList.add('flash');
        el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
    }, 120);
  });

  /* ============================================================
     TESTIMONIALS
     ============================================================ */
  function renderTestimonials() {
    const track = $('#tstTrack');
    const html = TESTIMONIALS.map(t => `
      <article class="tst-card">
        <div class="stars">${starsHtml(t.stars).replace(/<span[^>]*>[\s\S]*?<\/span>/, '')}</div>
        <p>«${t.text}»</p>
        <footer>${t.name}</footer>
      </article>`).join('');
    track.innerHTML = html + html;
  }

  /* ============================================================
     MOBILE MENU
     ============================================================ */
  const mobileMenu = $('#mobileMenu');
  $('#menuBtn').addEventListener('click', () => {
    mobileMenu.classList.add('open');
    $('#menuBtn').setAttribute('aria-expanded', 'true');
    document.body.classList.add('locked');
  });
  function closeMenu() {
    mobileMenu.classList.remove('open');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('locked');
  }
  $('#closeMenu').addEventListener('click', closeMenu);
  mobileMenu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });

  /* ============================================================
     NEWSLETTER + global keys
     ============================================================ */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (!input.value.includes('@')) { toast('ایمیل معتبر وارد کنید', 'error'); return; }
    toast('عضویت شما ثبت شد. خوش آمدید!');
    input.value = '';
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCart(); closeQv(); closeAp(); closeMenu();
      searchDrop?.classList.remove('open');
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (window.innerWidth > 960) searchInput.focus();
    }
  });

  /* ============================================================
     BOOT
     ============================================================ */
  renderGold();
  renderTicker();
  renderCats();
  renderShop();
  renderTestimonials();
  renderPresets();
  updateBadges();
  observeReveals();
  startCounters(document.body);

  // live gold simulation: every 5s
  setInterval(() => tickGold(false), 5000);

  // smooth anchor for same-page links on mobile bottom nav
  $$('.bottom-nav a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  }));
})();
