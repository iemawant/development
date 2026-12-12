/* ══════════════════════════════════════════════════════════════════════════
   VOLTA — front-end application (vanilla JS, no dependencies)
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── data & helpers ───────────────────────────────────────────────────── */
  const D = window.VOLTA_DATA || {};
  const { SITE, CATEGORIES, BRANDS, ENERGY, PRODUCTS, MATCHER, REVIEWS, FAQ, INFO, POPULAR_SEARCHES, ASSISTANT } = D;
  const CONFIG = Object.assign({
    perPage: 9,
    compareMax: 4,
    freeShipping: 20000000,
    priceCap: 200000000
  }, { freeShipping: SITE && SITE.shipping ? SITE.shipping.freeThreshold : 20000000, perPage: 9, compareMax: 4, priceCap: 200000000 });

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const byId = new Map(PRODUCTS.map(p => [p.id, p]));
  const catOf = key => CATEGORIES.find(c => c.key === key) || { fa: key, art: 'art-small', key };
  const FA_D = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const fa = v => String(v).replace(/[0-9]/g, d => FA_D[+d]);
  const money = n => fa(Math.round(n).toLocaleString('en-US').replace(/,/g, '٬'));
  const priceOf = n => money(n) + ' تومان';
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const energyRank = e => ({ 'A+++': 4, 'A++': 3, 'A+': 2, 'A': 1 }[e] || 0);
  const discountOf = p => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
  const stockText = p => (p.stock === 'in' ? 'موجود در انبار' : p.stock === 'order' ? 'ارسال ۲ تا ۴ روز کاری' : 'ناموجود — اطلاع‌رسانی موجودی');
  const icon = (id, cls) => '<svg class="' + (cls || 'i') + '" aria-hidden="true"><use href="#' + id + '"></use></svg>';
  const art = (key, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 240 210" aria-hidden="true"><use href="#' + key + '"></use></svg>';
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).toLowerCase()
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\u200f\u200e]/g, ' ')
    .replace(/[ًٌٍَُِّْـ]/g, '').replace(/\s+/g, ' ').trim();
  const pnum = s => String(s).replace(/[۰-۹]/g, d => String(FA_D.indexOf(d))).replace(/[^\d.]/g, '');

  const store = {
    get(k, fb) {
      try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }
      catch (e) { return fb; }
    },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  /* ── state ────────────────────────────────────────────────────────────── */
  const state = {
    cart: store.get('volta.cart', {}),
    wish: store.get('volta.wish', []),
    compare: store.get('volta.compare', []),
    recent: store.get('volta.recent', []),
    page: 1,
    view: 'grid',
    sort: 'featured',
    q: '',
    filters: { cats: [], brands: [], energy: [], min: 0, max: CONFIG.priceCap, stock: false, deal: false, top: false, w: 0, h: 0, d: 0 },
    answers: { space: null, people: null, priority: null, budget: 80000000 }
  };
  const persist = {
    cart: () => store.set('volta.cart', state.cart),
    wish: () => store.set('volta.wish', state.wish),
    compare: () => store.set('volta.compare', state.compare)
  };

  /* ── toasts ───────────────────────────────────────────────────────────── */
  const toastBox = $('#toasts');
  function toast(msg, iconId, kind) {
    if (!toastBox) return;
    const t = document.createElement('div');
    t.className = 'toast' + (kind === 'accent' ? ' toast--accent' : '');
    t.innerHTML = icon(iconId || 'ic-check') + '<span>' + msg + '</span>';
    toastBox.appendChild(t);
    const kill = () => { t.classList.add('is-out'); setTimeout(() => t.remove(), 260); };
    setTimeout(kill, 3600);
    t.addEventListener('click', kill);
  }

  /* ── layer system (drawers, modals, sheets, search) ───────────────────── */
  const overlay = $('#overlay');
  const layers = [];
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  function isOpen(el) { return layers.some(l => l.el === el); }

  function pushLayer(el, opts) {
    opts = opts || {};
    const entry = {
      el: el,
      lastFocus: document.activeElement,
      onClose: opts.onClose || null,
      close: function () { closeLayer(entry); }
    };
    layers.push(entry);
    if (el.classList.contains('drawer') || el.classList.contains('filters')) el.classList.add('is-open');
    if (el.classList.contains('tray')) el.classList.add('is-open');
    el.hidden = false;
    if (overlay) {
      overlay.hidden = false;
      requestAnimationFrame(() => overlay.classList.add('is-on'));
    }
    document.body.classList.add('is-locked');
    const focusTarget = opts.focus ? $(opts.focus, el) : null;
    const first = focusTarget || $$(FOCUSABLE, el)[0];
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 60);
    return entry;
  }

  function closeLayer(entry) {
    const i = layers.indexOf(entry);
    if (i === -1) return;
    layers.splice(i, 1);
    entry.el.classList.remove('is-open');
    const finish = () => { entry.el.hidden = true; };
    if (entry.el.classList.contains('drawer') || entry.el.classList.contains('filters') || entry.el.classList.contains('tray')) {
      setTimeout(finish, 340);
    } else { finish(); }
    if (!layers.length) {
      if (overlay) {
        overlay.classList.remove('is-on');
        setTimeout(() => { overlay.hidden = true; }, 260);
      }
      document.body.classList.remove('is-locked');
      if (entry.lastFocus && entry.lastFocus.focus) entry.lastFocus.focus({ preventScroll: true });
    }
    if (entry.onClose) entry.onClose();
  }

  function closeTop() { if (layers.length) layers[layers.length - 1].close(); }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (megaOpen) { closeMega(); return; }
      if (layers.length) { e.preventDefault(); closeTop(); }
      return;
    }
    if (e.key === 'Tab' && layers.length) {
      const top = layers[layers.length - 1].el;
      const items = $$(FOCUSABLE, top).filter(el => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  if (overlay) overlay.addEventListener('click', closeTop);
  $$('[data-close]').forEach(b => b.addEventListener('click', function () {
    const host = b.closest('.drawer,.modal,.searchbox');
    const entry = layers.find(l => l.el === host);
    if (entry) entry.close();
  }));

  /* ── marquee (duplicate track for seamless loop) ──────────────────────── */
  const marquee = $('[data-marquee]');
  if (marquee) marquee.innerHTML += marquee.innerHTML;

  /* ── mega menu ────────────────────────────────────────────────────────── */
  const mega = $('#mega');
  const megaBtn = $('#megaBtn');
  let megaOpen = false;
  function buildMega() {
    if (!mega) return;
    const groups = [
      { title: 'سرد و شست‌وشو', keys: ['cold', 'laundry', 'dish'] },
      { title: 'آشپزخانه و هوا', keys: ['cook', 'air'] },
      { title: 'صوتی، تصویری و نظافت', keys: ['tv', 'clean', 'small'] }
    ];
    const col = g => '<div class="mega__col"><h3>' + escapeHTML(g.title) + '</h3><ul class="mega__list">' +
      g.keys.map(k => {
        const c = catOf(k);
        const n = PRODUCTS.filter(p => p.cat === k).length;
        return '<li><button type="button" data-goto="' + k + '">' + escapeHTML(c.fa) + ' <span class="mono">' + fa(n) + '</span></button></li>';
      }).join('') + '</ul></div>';
    const grid = $('[data-mega-grid]', mega);
    grid.innerHTML = groups.map(col).join('') +
      '<div class="mega__promo">' +
      '<span class="mono" dir="ltr">// MATCHMAKER</span>' +
      '<h4>نمی‌دانید کدام مدل؟ ۴ سؤال، ۳ پیشنهاد.</h4>' +
      '<p>انتخابگر هوشمند بر اساس فضا، تعداد نفرات، اولویت و بودجه‌ی شما کالا پیشنهاد می‌دهد و دلیلش را می‌گوید.</p>' +
      '<button class="btn btn--primary btn--sm" type="button" data-scroll="#matchmaker">' + icon('ic-compass') + 'شروع انتخاب</button>' +
      '</div>';
  }
  function openMega() {
    if (!mega) return;
    megaOpen = true; mega.hidden = false;
    if (megaBtn) megaBtn.setAttribute('aria-expanded', 'true');
  }
  function closeMega() {
    if (!mega) return;
    megaOpen = false; mega.hidden = true;
    if (megaBtn) megaBtn.setAttribute('aria-expanded', 'false');
  }
  if (megaBtn) {
    megaBtn.addEventListener('click', function (e) { e.stopPropagation(); megaOpen ? closeMega() : openMega(); });
    megaBtn.addEventListener('mouseenter', openMega);
  }
  if (mega) mega.addEventListener('click', function (e) { if (e.target.closest('[data-goto],[data-scroll]')) closeMega(); });
  const headerEl = $('#header');
  let megaTimer = null;
  function scheduleCloseMega(delay) { clearTimeout(megaTimer); megaTimer = setTimeout(closeMega, delay == null ? 240 : delay); }
  if (headerEl) {
    // #mega lives inside the header, so moving between the trigger and the panel
    // never closes it. Leaving the header closes it after a short grace period,
    // which keeps the interaction forgiving for diagonal pointer movement.
    headerEl.addEventListener('mouseleave', function () { if (megaOpen) scheduleCloseMega(260); });
    headerEl.addEventListener('mouseenter', function () { clearTimeout(megaTimer); });
    headerEl.addEventListener('focusout', function (e) {
      if (megaOpen && !headerEl.contains(e.relatedTarget)) scheduleCloseMega(120);
    });
  }
  window.addEventListener('scroll', function () { if (megaOpen) closeMega(); }, { passive: true });
  document.addEventListener('click', function (e) { if (megaOpen && !e.target.closest('#mega,#megaBtn')) closeMega(); });

  /* ── footer columns ───────────────────────────────────────────────────── */
  function buildFooter() {
    const host = $('[data-footer-cols]');
    if (!host) return;
    const half = Math.ceil(CATEGORIES.length / 2);
    host.innerHTML =
      '<div><h3>دسته‌بندی‌ها <span class="mono">01</span></h3><ul>' +
      CATEGORIES.slice(0, half).map(c => '<li><button type="button" data-goto="' + c.key + '">' + escapeHTML(c.fa) + '</button></li>').join('') +
      '</ul></div>' +
      '<div><h3>دسته‌بندی‌ها <span class="mono">02</span></h3><ul>' +
      CATEGORIES.slice(half).map(c => '<li><button type="button" data-goto="' + c.key + '">' + escapeHTML(c.fa) + '</button></li>').join('') +
      '</ul></div>' +
      '<div><h3>راهنما و خدمات</h3><ul>' +
      ['guide|راهنمای خرید', 'shipping|ارسال و مرجوعی', 'about|درباره‌ی ولتا', 'terms|شرایط استفاده', 'privacy|حریم خصوصی']
        .map(x => { const [k, t] = x.split('|'); return '<li><button type="button" data-info="' + k + '">' + t + '</button></li>'; }).join('') +
      '</ul></div>' +
      '<div><h3>برندهای منتخب</h3><ul>' +
      BRANDS.slice(0, 5).map(b => '<li><button type="button" data-brand="' + b.fa + '">' + b.fa + ' <span class="mono">' + b.en + '</span></button></li>').join('') +
      '</ul></div>';
  }

  /* ── category mosaic ──────────────────────────────────────────────────── */
  function buildCats() {
    const host = $('[data-cats]');
    if (!host) return;
    host.innerHTML = CATEGORIES.map((c, i) => {
      const n = PRODUCTS.filter(p => p.cat === c.key).length;
      const min = Math.min.apply(null, PRODUCTS.filter(p => p.cat === c.key).map(p => p.price));
      return '<button class="cat reveal' + (c.feature ? ' cat--feature' : '') + '" type="button" data-goto="' + c.key + '" style="transition-delay:' + (i % 4) * 60 + 'ms">' +
        '<span class="cat__art">' + art(c.art) + '</span>' +
        '<span class="cat__meta">' +
        '<span class="cat__name">' + escapeHTML(c.fa) + '</span>' +
        '<span class="cat__desc">' + escapeHTML(c.desc) + '</span>' +
        '</span>' +
        '<span class="cat__foot">' +
        '<span class="cat__count">' + fa(n) + ' کالا · از <b>' + money(min) + '</b> تومان</span>' +
        '<span class="cat__go" aria-hidden="true">' + icon('ic-arrow') + '</span>' +
        '</span></button>';
    }).join('');
  }

  /* ── hero stats & global counters ─────────────────────────────────────── */
  function setCounters() {
    const total = PRODUCTS.length;
    $$('[data-total-count]').forEach(el => { el.textContent = fa(total); });
    const pEl = $('[data-stat="products"]'), bEl = $('[data-stat="brands"]');
    if (pEl) pEl.textContent = fa(total);
    if (bEl) bEl.textContent = fa(BRANDS.length);
    const year = $('[data-year]');
    if (year) year.textContent = fa('1405');
  }

  /* ── scroll systems: header, progress, to-top, reveal ─────────────────── */
  function initScroll() {
    const header = $('#header');
    const bar = $('#readProgress i');
    const toTop = $('#toTop');
    let raf = null;
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-stuck', y > 12);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? clamp((y / h) * 100, 0, 100) : 0) + '%';
      if (toTop) {
        const show = y > 700;
        toTop.hidden = !show;
        toTop.classList.toggle('is-on', show);
      }
      raf = null;
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener('click', scrollTop);
  }

  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(i => io.observe(i));
    window.__revealObserver = io;
  }
  function observeNew(scope) {
    const io = window.__revealObserver;
    const items = $$('.reveal', scope || document);
    if (!io) { items.forEach(i => i.classList.add('is-in')); return; }
    items.forEach(i => { if (!i.classList.contains('is-in')) io.observe(i); });
  }

  /* ── delegated navigation helpers ─────────────────────────────────────── */
  document.addEventListener('click', function (e) {
    const scrollTarget = e.target.closest('[data-scroll]');
    if (scrollTarget) {
      const el = $(scrollTarget.getAttribute('data-scroll'));
      if (el) { e.preventDefault(); scrollToEl(el); }
      return;
    }
    const goto = e.target.closest('[data-goto]');
    if (goto) { setCategory(goto.getAttribute('data-goto')); return; }
    const brandBtn = e.target.closest('[data-brand]');
    if (brandBtn) {
      state.filters.brands = [brandBtn.getAttribute('data-brand')];
      state.page = 1; renderCatalog(true);
      scrollToEl($('#catalog'));
      toast('فیلتر برند «' + brandBtn.getAttribute('data-brand') + '» اعمال شد.', 'ic-filter');
      return;
    }
    const info = e.target.closest('[data-info]');
    if (info) { openInfo(info.getAttribute('data-info')); }
  });

  function setCategory(key) {
    state.filters.cats = key ? [key] : [];
    state.page = 1;
    renderCatalog(true);
    scrollToEl($('#catalog'));
    toast(key ? 'دسته‌ی «' + catOf(key).fa + '» انتخاب شد.' : 'همه‌ی کالاها نمایش داده می‌شود.', 'ic-grid');
  }

  /* ── modules below (matcher, catalog, cart, compare, search) ────────── */

  /* ══ motion-aware scrolling helper ════════════════════════════════════ */
  const REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function scrollToEl(el, block) {
    if (!el) return;
    el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: block || 'start' });
  }
  function scrollTop() { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); }
  function setupScrollHelper() { /* helper is already in scope */ }

  /* ══ shared product view helpers ═══════════════════════════════════════ */
  function starsHTML(rating) {
    let out = '<span class="stars" role="img" aria-label="امتیاز ' + fa(rating) + ' از ۵">';
    for (let i = 1; i <= 5; i++) out += '<svg viewBox="0 0 24 24" class="' + (i <= Math.round(rating) ? '' : 'is-off') + '" aria-hidden="true"><use href="#ic-star"></use></svg>';
    return out + '</span>';
  }
  const specBy = (p, k) => (p.specs || []).find(s => s.k === k);
  const specNum = (p, k) => { const s = specBy(p, k); return s && typeof s.n === 'number' ? s.n : 0; };
  function keySpecs(p, n) {
    const arr = (p.specs || []).filter(s => s.key).slice(0, n || 3);
    return (arr.length ? arr : (p.specs || []).slice(0, 2)).map(s => ({ k: s.k, v: s.v }));
  }
  function badgeHTML(p) {
    const out = [];
    if (p.stock === 'out') out.push('<span class="card__badge card__badge--out">ناموجود</span>');
    if (p.badge) out.push('<span class="card__badge' + (p.badge === 'تخفیف‌دار' || p.badge === 'ارزان‌ترین' ? ' card__badge--deal' : p.badge === 'جدید' ? ' card__badge--new' : '') + '">' + escapeHTML(p.badge) + '</span>');
    else if (discountOf(p) >= 8) out.push('<span class="card__badge card__badge--deal">٪' + fa(discountOf(p)) + ' تخفیف</span>');
    return out.length ? '<span class="card__badges">' + out.join('') + '</span>' : '';
  }
  function stripHTML(p) {
    const bits = [];
    if (p.dims) bits.push('<span>ابعاد <b class="mono" dir="ltr">' + fa(p.dims.w) + '×' + fa(p.dims.h) + '×' + fa(p.dims.d) + '</b></span>');
    if (p.noise) bits.push('<span>صدا <b class="mono" dir="ltr">' + fa(p.noise) + ' dB</b></span>');
    if (p.energy) bits.push('<span class="mono" dir="ltr">' + p.energy + '</span>');
    return bits.join('<i aria-hidden="true">·</i>');
  }
  function cardHTML(p, listMode) {
    const inWish = state.wish.indexOf(p.id) > -1;
    const inCmp = state.compare.indexOf(p.id) > -1;
    const inCart = (state.cart[p.id] || 0) > 0;
    const ks = keySpecs(p, 3);
    return '' +
      '<li class="reveal">' +
      '<article class="card" data-id="' + p.id + '">' +
      '<div class="card__art has-mark">' +
      badgeHTML(p) +
      '<div class="card__tools">' +
      '<button class="card__tool" type="button" data-wish="' + p.id + '" aria-pressed="' + inWish + '" title="افزودن به علاقه‌مندی‌ها" aria-label="افزودن ' + escapeHTML(p.name) + ' به علاقه‌مندی‌ها">' + icon('ic-heart') + '</button>' +
      '<button class="card__tool" type="button" data-cmp="' + p.id + '" aria-pressed="' + inCmp + '" title="افزودن به مقایسه" aria-label="افزودن ' + escapeHTML(p.name) + ' به مقایسه">' + icon('ic-compare') + '</button>' +
      '<button class="card__tool" type="button" data-quick="' + p.id + '" title="مشاهده‌ی سریع" aria-label="مشاهده‌ی سریع ' + escapeHTML(p.name) + '">' + icon('ic-eye') + '</button>' +
      '</div>' +
      art(p.art) +
      (stripHTML(p) ? '<div class="card__strip">' + stripHTML(p) + '</div>' : '') +
      '</div>' +
      '<div class="card__body">' +
      '<p class="card__brand">' + escapeHTML(p.brand) + ' <span>' + escapeHTML(catOf(p.cat).fa) + '</span></p>' +
      '<h3 class="card__name"><button type="button" data-quick="' + p.id + '">' + escapeHTML(p.name) + '</button></h3>' +
      '<ul class="card__specs">' + ks.map(s => '<li><dt>' + escapeHTML(s.k) + '</dt><dd>' + escapeHTML(s.v) + '</dd></li>').join('') + '</ul>' +
      '<p class="card__rate">' + starsHTML(p.rating) + '<span>' + fa(p.rating) + '</span><span aria-hidden="true">·</span><span>' + fa(p.reviews) + ' نظر</span></p>' +
      '</div>' +
      '<div class="card__foot">' +
      '<div class="price">' +
      (p.oldPrice ? '<span class="price__old">' + money(p.oldPrice) + '</span>' : '') +
      '<span class="price__now">' + money(p.price) + ' <small>تومان</small></span>' +
      '</div>' +
      '<div class="card__actions">' +
      '<button class="card__add" type="button" data-add="' + p.id + '"' + (p.stock === 'out' ? ' disabled' : '') + '>' + icon(inCart ? 'ic-check' : 'ic-plus') + (inCart ? 'در سبد' : 'افزودن به سبد') + '</button>' +
      '<button class="card__quick" type="button" data-quick="' + p.id + '" aria-label="جزئیات ' + escapeHTML(p.name) + '">' + icon('ic-eye') + '</button>' +
      '</div>' +
      '</div>' +
      (p.stock === 'out' ? '<p class="card__note card__note--out">' + icon('ic-clock') + ' ناموجود — برای اطلاع موجودی ثبت‌نام کنید.</p>'
        : p.stock === 'order' ? '<p class="card__note">' + icon('ic-truck') + ' تأمین از انبار مرکزی: ۲ تا ۴ روز کاری.</p>' : '') +
      '</article></li>';
  }

  /* ══ MATCHMAKER ════════════════════════════════════════════════════════ */
  const answers = state.answers;
  function buildMatcher() {
    Object.keys(MATCHER).forEach(function (qKey) {
      const host = $('[data-opts="' + qKey + '"]');
      if (!host) return;
      host.innerHTML = MATCHER[qKey].opts.map(function (o) {
        return '<button class="opt" type="button" data-q="' + qKey + '" data-v="' + o.v + '" aria-pressed="false">' +
          (o.icon ? icon(o.icon) : '') + escapeHTML(o.fa) +
          (o.hint ? ' <span class="mono" style="opacity:.6">' + escapeHTML(o.hint) + '</span>' : '') + '</button>';
      }).join('');
    });
    document.addEventListener('click', function (e) {
      const opt = e.target.closest('.opt[data-q]');
      if (!opt) return;
      const q = opt.getAttribute('data-q');
      answers[q] = opt.getAttribute('data-v');
      $$('.opt[data-q="' + q + '"]').forEach(b => b.setAttribute('aria-pressed', String(b === opt)));
    });

    const budget = $('#budget'), out = $('#budgetOut');
    if (budget) {
      const sync = () => {
        answers.budget = Number(budget.value);
        if (out) out.textContent = money(answers.budget) + ' تومان';
      };
      budget.addEventListener('input', sync);
      sync();
    }
    const form = $('#matcherForm');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); runMatcher(); });
    const reset = $('#matcherReset');
    if (reset) reset.addEventListener('click', function () {
      answers.space = answers.people = answers.priority = null;
      $$('.opt').forEach(b => b.setAttribute('aria-pressed', 'false'));
      const hint = $('#matcherHint');
      if (hint) hint.textContent = 'پاسخ‌ها را انتخاب کنید و دکمه‌ی پایین فرم را بزنید.';
      const box = $('#matcherResults');
      if (box) box.innerHTML = '';
    });
  }

  function peopleCount() { return answers.people === '5+' ? 5 : answers.people === '3-4' ? 4 : answers.people === '1-2' ? 2 : 0; }

  function scoreProduct(p) {
    const people = peopleCount();
    let s = p.rating * 6 + (p.featured ? 6 : 0) + discountOf(p) * .3;
    if (p.cat === 'laundry') {
      const kg = specNum(p, 'ظرفیت شست‌وشو');
      if (kg && people) s += kg >= people * 1.1 && kg <= people * 2.8 ? 15 : kg < people * 1.1 ? -18 : 4;
    } else if (p.cat === 'cold') {
      const cap = p.capacity || 0;
      if (cap && people) s += cap >= people * 110 && cap <= people * 230 ? 15 : cap < people * 95 ? -18 : 4;
    } else if (p.cat === 'dish') {
      const sets = specNum(p, 'ظرفیت');
      if (sets && people) s += sets >= people * 3 && sets <= people * 6 ? 14 : sets < people * 2.5 ? -14 : 3;
    } else if (p.cat === 'air') {
      const btu = specNum(p, 'ظرفیت سرمایش');
      if (btu) s += btu >= 12000 && btu <= 24000 ? 10 : 0;
    }
    if (answers.priority === 'quiet' && p.noise) s += clamp(72 - p.noise, 0, 34) * 1.3;
    if (answers.priority === 'energy') s += energyRank(p.energy) * 9;
    if (answers.priority === 'capacity') {
      s += (specNum(p, 'ظرفیت مفید') || 0) / 45 + (specNum(p, 'ظرفیت شست‌وشو') || 0) * 2.4 + (specNum(p, 'ظرفیت') || 0) * 1.3;
    }
    const ratio = p.price / answers.budget;
    if (answers.priority === 'price') s += clamp(1 - ratio, 0, 1) * 30;
    else s += clamp(ratio, 0, 1) * 7;
    if (ratio > 1) s -= 220;
    if (p.stock === 'out') s -= 40;
    return s;
  }

  function matcherReason(p) {
    const bits = [];
    const people = peopleCount();
    if (p.cat === 'laundry') { const kg = specNum(p, 'ظرفیت شست‌وشو'); if (kg) bits.push('ظرفیت ' + fa(kg) + ' کیلوگرمی برای خانوار ' + MATCHER.people.opts.filter(o => o.sizes.indexOf(people) > -1).map(o => o.fa).join('') + ' متناسب است'); }
    else if (p.cat === 'cold') { if (p.capacity) bits.push('ظرفیت ' + fa(p.capacity) + ' لیتری برای ' + fa(people) + ' نفر کافی است'); }
    else if (p.cat === 'dish') { const sets = specNum(p, 'ظرفیت'); if (sets) bits.push('ظرفیت ' + fa(sets) + ' نفره با مصرف آب ' + escapeHTML((specBy(p, 'مصرف آب هر سایکل') || {}).v || '') ); }
    else if (p.dims) bits.push('ابعاد ' + fa(p.dims.w) + '×' + fa(p.dims.h) + '×' + fa(p.dims.d) + ' سانتی‌متر برای فضای شما');
    if (answers.priority === 'quiet' && p.noise) bits.push('سطح صدا ' + fa(p.noise) + ' دسی‌بل');
    else if (answers.priority === 'energy' && p.energy) bits.push('راندمان انرژی ' + p.energy);
    const save = answers.budget - p.price;
    if (save > 0) bits.push(money(Math.round(save / 1000000)) + ' میلیون تومان زیر سقف بودجه');
    return bits.slice(0, 3).join('، ') + '.';
  }

  function runMatcher() {
    const box = $('#matcherResults'), hint = $('#matcherHint');
    if (!answers.space || !answers.people || !answers.priority) {
      toast('هر سه پرسش اول را پاسخ دهید تا پیشنهاد ساخته شود.', 'ic-compass', 'accent');
      const missing = !answers.space ? 'space' : !answers.people ? 'people' : 'priority';
      const first = $('[data-q="' + missing + '"]');
      if (first) if (first) first.focus();
      return;
    }
    const spaceCats = (MATCHER.space.opts.find(o => o.v === answers.space) || {}).cats || [];
    let list = PRODUCTS.filter(p => spaceCats.indexOf(p.cat) > -1 && p.price <= answers.budget && p.stock !== 'out');
    let relaxed = false;
    if (!list.length) { list = PRODUCTS.filter(p => spaceCats.indexOf(p.cat) > -1 && p.stock !== 'out'); relaxed = true; }
    list.sort((a, b) => scoreProduct(b) - scoreProduct(a));
    const top = list.slice(0, 3);
    const spaceFa = (MATCHER.space.opts.find(o => o.v === answers.space) || {}).fa || '';
    if (hint) hint.textContent = relaxed
      ? 'با بودجه‌ی فعلی کالایی در «' + spaceFa + '» پیدا نشد؛ نزدیک‌ترین گزینه‌ها را ببینید یا سقف بودجه را بالا ببرید.'
      : 'بر اساس «' + spaceFa + '» و بودجه‌ی ' + money(answers.budget) + ' تومان — ۳ گزینه‌ی مناسب، با دلیل.';
    if (box) {
      box.innerHTML = top.map(function (p, i) {
        const isTop = i === 0 && !relaxed;
        return '<article class="res' + (isTop ? ' res--top' : '') + '">' +
          '<span class="res__art">' + art(p.art) + '</span>' +
          '<div class="res__body">' +
          '<p class="res__tag mono" dir="ltr">' + (isTop ? '// TOP PICK' : '// OPTION 0' + fa(i + 1)) + ' · ' + escapeHTML(catOf(p.cat).fa) + '</p>' +
          '<h4 class="res__name">' + escapeHTML(p.name) + '</h4>' +
          '<p class="res__why">' + icon('ic-check') + '<span>' + matcherReason(p) + '</span></p>' +
          '<p class="res__score">امتیاز خریداران ' + fa(p.rating) + ' از ۵ · ' + fa(p.reviews) + ' نظر · ' + escapeHTML(stockText(p)) + '</p>' +
          '</div>' +
          '<div class="res__side">' +
          '<span class="res__price">' + money(p.price) + '<br><small>تومان</small></span>' +
          '<button class="btn btn--sm btn--ghost" type="button" data-quick="' + p.id + '" style="border-color:rgba(255,255,255,.25);color:#eef2f1">' + icon('ic-eye') + 'جزئیات</button>' +
          '<button class="btn btn--sm btn--primary" type="button" data-add="' + p.id + '">' + icon('ic-plus') + 'افزودن</button>' +
          '</div>' +
          '</article>';
      }).join('');
    }
    toast('پیشنهادها آماده شد — بر اساس ' + spaceFa + '.', 'ic-bolt');
  }

  /* ══ FIT TOOL (does it fit?) ═══════════════════════════════════════════ */
  function initFit() {
    const w = $('#fitW'), h = $('#fitH'), d = $('#fitD'), out = $('#fitResult'), apply = $('#fitApply');
    if (!w) return;
    const read = el => Number(pnum(el.value)) || 0;
    function sync() {
      const W = read(w), H = read(h), DD = read(d);
      if (!W && !H && !DD) {
        out.textContent = 'برای شروع، حداقل عرض را وارد کنید.';
        if (apply) apply.disabled = true;
        return;
      }
      const fits = PRODUCTS.filter(p => (!p.dims || ((!W || p.dims.w <= W) && (!H || p.dims.h <= H) && (!DD || p.dims.d <= DD))));
      const samples = fits.filter(p => p.dims).slice(0, 2).map(p => p.name.replace('ماشین ', '').replace('یخچال ', ''));
      out.innerHTML = '<b>' + fa(fits.length) + '</b> کالا در این فضا جا می‌شود' +
        (samples.length ? '؛ از جمله «' + escapeHTML(samples.join('» و «')) + '»' : '') +
        (W && H && DD ? '' : ' (فقط محدوده‌ی واردشده لحاظ می‌شود)');
      if (apply) apply.disabled = fits.length === 0;
    }
    [w, h, d].forEach(el => el.addEventListener('input', sync));
    if (apply) apply.addEventListener('click', function () {
      state.filters.w = read(w); state.filters.h = read(h); state.filters.d = read(d);
      state.page = 1; renderCatalog(true);
      scrollToEl($('#catalog'));
      toast('فیلتر ابعاد اعمال شد؛ فقط کالاهای جاشو نمایش داده می‌شود.', 'ic-ruler');
    });
    sync();
  }

  /* ══ SPOTLIGHT parts ═══════════════════════════════════════════════════ */
  function initSpotlight() {
    const svgParts = $$('.spot__svg .part');
    function select(key) {
      svgParts.forEach(g => g.classList.toggle('is-active', g.getAttribute('data-part') === key));
      $$('.part-btn').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-part') === key)));
    }
    $$('.part-btn').forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-part')); });
    });
    svgParts.forEach(function (g) {
      g.style.cursor = 'pointer';
      g.addEventListener('click', function () { select(g.getAttribute('data-part')); });
    });
    select('motor');
  }

  /* ══ CATALOG ═══════════════════════════════════════════════════════════ */
  let catalogRenderQueued = null;
  function queueRender() {
    if (catalogRenderQueued) return;
    catalogRenderQueued = setTimeout(function () { catalogRenderQueued = null; renderCatalog(false); }, 90);
  }

  const SYN = [['کیلویی', 'کیلو'], ['کیلوگرمی', 'کیلو'], ['لیتری', 'لیتر'], ['نفره', 'نفر'], ['دسیبلی', 'دسیبل'], ['اینچی', 'اینچ'], ['صفحه', 'صفح'], ['ماشین', 'ماشین']];
  const toLatin = str => String(str).replace(/[۰-۹]/g, d => String(FA_D.indexOf(d)));
  function stem(t) {
    let x = toLatin(t).replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[ًٌٍَُِّْـ]/g, '');
    SYN.forEach(pair => { if (x.indexOf(pair[0]) > -1) x = x.split(pair[0]).join(pair[1]); });
    if (x.length > 4) x = x.replace(/(یی|ها|های|ترین)$/, '');
    if (x.length > 4) x = x.replace(/ی$/, '');
    return x;
  }
  function searchable(p) {
    const c = catOf(p.cat);
    return toLatin(norm([p.name, p.brand, c.fa, c.en, p.badge || '', p.tagline || ''].concat((p.specs || []).map(s => s.k + ' ' + s.v), (p.usps || []), c.search || []).join(' ')));
  }
  function queryTokens(q) { return norm(q).split(' ').map(stem).filter(t => t.length >= 2); }
  function matchScore(p, tokens) {
    if (!tokens.length) return 1;
    const hay = searchable(p);
    let n = 0;
    tokens.forEach(t => { if (hay.indexOf(t) > -1) n++; });
    const need = Math.max(1, Math.ceil(tokens.length * 0.6));
    return n >= need ? n / tokens.length : -1;
  }
  function matchesQuery(p, q) {
    if (!q) return true;
    return matchScore(p, queryTokens(q)) > 0;
  }

  function catalogList() {
    const f = state.filters, q = norm(state.q);
    let list = PRODUCTS.filter(function (p) {
      if (f.cats.length && f.cats.indexOf(p.cat) === -1) return false;
      if (f.brands.length && f.brands.indexOf(p.brand) === -1) return false;
      if (f.energy.length && f.energy.indexOf(p.energy) === -1) return false;
      if (p.price < f.min || p.price > f.max) return false;
      if (f.stock && p.stock === 'out') return false;
      if (f.deal && !p.oldPrice) return false;
      if (f.top && p.rating < 4.5) return false;
      if (p.dims) {
        if (f.w && p.dims.w > f.w) return false;
        if (f.h && p.dims.h > f.h) return false;
        if (f.d && p.dims.d > f.d) return false;
      }
      if (q && !matchesQuery(p, q)) return false;
      return true;
    });
    const sorters = {
      featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating,
      cheap: (a, b) => a.price - b.price,
      expensive: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      discount: (a, b) => discountOf(b) - discountOf(a),
      quiet: (a, b) => (a.noise || 999) - (b.noise || 999),
      energy: (a, b) => energyRank(b.energy) - energyRank(a.energy) || a.price - b.price
    };
    list.sort(sorters[state.sort] || sorters.featured);
    return list;
  }

  function filterChips() {
    const mk = (type, items, render) => '<button class="chip" type="button" data-f="' + type + '" data-v="" aria-pressed="false">همه <span class="chip__n">' + fa(PRODUCTS.length) + '</span></button>' +
      items.map(render).join('');
    const catHost = $('[data-filter="category"]');
    if (catHost) catHost.innerHTML = mk('cat', CATEGORIES, function (c) {
      const n = PRODUCTS.filter(p => p.cat === c.key).length;
      return '<button class="chip" type="button" data-f="cat" data-v="' + c.key + '" aria-pressed="false">' + escapeHTML(c.fa) + ' <span class="chip__n">' + fa(n) + '</span></button>';
    });
    const brandHost = $('[data-filter="brand"]');
    if (brandHost) brandHost.innerHTML = BRANDS.map(function (b) {
      const n = PRODUCTS.filter(p => p.brand === b.fa).length;
      return '<button class="chip" type="button" data-f="brand" data-v="' + escapeHTML(b.fa) + '" aria-pressed="false">' + escapeHTML(b.fa) + ' <span class="chip__n">' + fa(n) + '</span></button>';
    }).join('');
    const energyHost = $('[data-filter="energy"]');
    if (energyHost) energyHost.innerHTML = ENERGY.map(function (e) {
      const n = PRODUCTS.filter(p => p.energy === e).length;
      return '<button class="chip chip--energy" type="button" data-f="energy" data-v="' + e + '" aria-pressed="false" dir="ltr">' + e + ' <span class="chip__n">' + fa(n) + '</span></button>';
    }).join('');
  }

  function syncFilterUI() {
    const f = state.filters;
    $$('[data-filter] .chip').forEach(function (c) {
      const type = c.getAttribute('data-f'), v = c.getAttribute('data-v');
      const on = v === '' ? (f.cats.length === 0 && f.brands.length === 0 && f.energy.length === 0)
        : type === 'cat' ? f.cats.indexOf(v) > -1 : type === 'brand' ? f.brands.indexOf(v) > -1 : f.energy.indexOf(v) > -1;
      c.setAttribute('aria-pressed', String(on));
    });
    const set = (id, val) => { const el = $(id); if (el) el.checked = val; };
    set('#fStock', f.stock); set('#fDeal', f.deal); set('#fTop', f.top);
    const w = $('#fWidth'), h = $('#fHeight'), d = $('#fDepth');
    if (w) w.value = f.w ? fa(f.w) : '';
    if (h) h.value = f.h ? fa(f.h) : '';
    if (d) d.value = f.d ? fa(f.d) : '';
  }

  function activeFilterChips() {
    const f = state.filters;
    const out = [];
    f.cats.forEach(c => out.push({ t: catOf(c).fa, rm: 'cat:' + c }));
    f.brands.forEach(b => out.push({ t: 'برند ' + b, rm: 'brand:' + b }));
    f.energy.forEach(e => out.push({ t: 'راندمان ' + e, rm: 'energy:' + e }));
    if (f.min > 0 || f.max < CONFIG.priceCap) out.push({ t: 'قیمت ' + money(f.min) + ' تا ' + money(f.max), rm: 'price' });
    if (f.w || f.h || f.d) out.push({ t: 'ابعاد ' + (f.w ? 'عرض ' + fa(f.w) : '') + (f.h ? ' ارتفاع ' + fa(f.h) : '') + (f.d ? ' عمق ' + fa(f.d) : ''), rm: 'dims' });
    if (f.stock) out.push({ t: 'فقط موجود', rm: 'stock' });
    if (f.deal) out.push({ t: 'تخفیف‌دار', rm: 'deal' });
    if (f.top) out.push({ t: 'امتیاز ۴.۵+', rm: 'top' });
    if (state.q) out.push({ t: 'جست‌وجو: ' + state.q, rm: 'q' });
    return out;
  }

  function renderCatalog(scrollTop) {
    const list = catalogList();
    const host = $('#products');
    const shown = Math.min(list.length, state.page * CONFIG.perPage);
    if (host) {
      host.setAttribute('data-view', state.view);
      host.innerHTML = list.length
        ? list.slice(0, shown).map(p => cardHTML(p)).join('')
        : '<li class="products__empty">' + icon('ic-search') +
          '<h3>کالایی با این مشخصات پیدا نشد</h3>' +
          '<p>محدوده‌ی قیمت را بازتر کنید، فیلتر ابعاد را بردارید، یا فیلتر دسته‌بندی را به «همه» تغییر دهید. اگر دنبال مدل خاصی هستید، از کارشناس فنی بپرسید.</p>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-reset-filters>پاک کردن همه‌ی فیلترها</button></li>';
      observeNew(host);
    }
    const rc = $('[data-result-count]'); if (rc) rc.textContent = fa(list.length);
    const note = $('[data-result-note]');
    if (note) {
      const f = state.filters;
      const parts = [];
      if (f.cats.length) parts.push('دسته‌ی ' + f.cats.map(c => catOf(c).fa).join(' و '));
      if (f.brands.length) parts.push('برند ' + f.brands.join(' و '));
      if (f.energy.length) parts.push('راندمان ' + f.energy.join(' / '));
      if (state.q) parts.push('جست‌وجوی «' + state.q + '»');
      if (f.w || f.h || f.d) parts.push('ابعاد محدودشده');
      note.textContent = parts.length ? 'فیلتر فعال: ' + parts.join(' · ') : 'همه‌ی کالاهای کاتالوگ';
    }
    const title = $('#catalogTitle');
    if (title) title.textContent = state.q ? 'نتایج جست‌وجو' : state.filters.cats.length === 1 ? catOf(state.filters.cats[0]).fa : 'همه‌ی کالاها';
    const crumb = $('[data-crumb]');
    if (crumb) crumb.textContent = state.q ? 'جست‌وجو' : state.filters.cats.length === 1 ? catOf(state.filters.cats[0]).fa : 'همه‌ی کالاها';

    const moreBtn = $('#loadMore'), moreNote = $('[data-more-note]'), moreCount = $('[data-more-count]');
    if (moreBtn) {
      const left = list.length - shown;
      moreBtn.hidden = left <= 0;
      if (moreCount) moreCount.textContent = left > 0 ? '(' + fa(Math.min(left, CONFIG.perPage)) + ')' : '';
      if (moreNote) moreNote.textContent = left > 0 ? fa(left) + ' کالای دیگر در این فیلتر هست.' : '';
    }
    const af = $('#activeFilters');
    const chips = activeFilterChips();
    if (af) {
      af.hidden = chips.length === 0;
      af.innerHTML = chips.length
        ? '<span class="mono" dir="ltr">// filtres actifs</span>' + '<div class="chips">' + chips.map(c => '<button class="chip" type="button" data-remove="' + c.rm + '">' + escapeHTML(c.t) + ' <span class="chip__x">✕</span></button>').join('') + '</div>' +
          '<button class="link-btn link-btn--sm" type="button" data-reset-filters>پاک کردن همه</button>'
        : '';
    }
    const fc = $('[data-filter-count]');
    if (fc) {
      const n = state.filters.cats.length + state.filters.brands.length + state.filters.energy.length +
        (state.filters.stock ? 1 : 0) + (state.filters.deal ? 1 : 0) + (state.filters.top ? 1 : 0) +
        (state.filters.min > 0 || state.filters.max < CONFIG.priceCap ? 1 : 0) +
        ((state.filters.w || state.filters.h || state.filters.d) ? 1 : 0);
      fc.hidden = n === 0; fc.textContent = fa(n);
    }
    syncFilterUI();
    if (scrollTop) {
      const c = $('#catalog');
      if (c && window.scrollY > c.offsetTop + 500) scrollToEl(c);
    }
  }

  function resetFilters() {
    state.filters = { cats: [], brands: [], energy: [], min: 0, max: CONFIG.priceCap, stock: false, deal: false, top: false, w: 0, h: 0, d: 0 };
    state.q = '';
    state.page = 1;
    const minI = $('#priceMin'), maxI = $('#priceMax');
    if (minI) minI.value = 0; if (maxI) maxI.value = CONFIG.priceCap;
    syncPrice();
    const s = $('#catalogSearch'); if (s) s.value = '';
    renderCatalog(false);
    toast('همه‌ی فیلترها پاک شد.', 'ic-filter');
  }

  function syncPrice() {
    const minI = $('#priceMin'), maxI = $('#priceMax'), fill = $('[data-dual-fill]'), outEl = $('#priceOut');
    if (!minI || !maxI) return;
    let a = Number(minI.value), b = Number(maxI.value);
    if (a > b - 1000000) { a = Math.max(0, b - 1000000); minI.value = a; }
    a = Number(minI.value); b = Number(maxI.value);
    state.filters.min = a; state.filters.max = b;
    const span = CONFIG.priceCap;
    if (fill) { fill.style.insetInlineStart = (a / span * 100) + '%'; fill.style.width = ((b - a) / span * 100) + '%'; }
    if (outEl) outEl.textContent = money(a) + ' — ' + money(b) + ' تومان';
  }

  function initCatalog() {
    filterChips();
    const minI = $('#priceMin'), maxI = $('#priceMax');
    if (minI && maxI) {
      minI.value = 0; maxI.value = CONFIG.priceCap;
      [minI, maxI].forEach(el => el.addEventListener('input', function () { syncPrice(); queueRender(); }));
      syncPrice();
    }
    const priceFilter = $('#priceFilter');
    if (priceFilter) {
      priceFilter.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          const step = 5000000;
          const target = document.activeElement;
          if (target === minI || target === maxI) {
            const dir = e.key === 'ArrowLeft' ? 1 : -1;
            target.value = clamp(Number(target.value) + dir * step, 0, CONFIG.priceCap);
            syncPrice(); queueRender();
          }
        }
      });
    }
    document.addEventListener('click', function (e) {
      const chip = e.target.closest('[data-filter] .chip');
      if (chip) {
        const type = chip.getAttribute('data-f'), v = chip.getAttribute('data-v');
        const f = state.filters;
        const bucket = type === 'cat' ? f.cats : type === 'brand' ? f.brands : f.energy;
        if (v === '') bucket.length = 0;
        else {
          const i = bucket.indexOf(v);
          if (i > -1) bucket.splice(i, 1); else bucket.push(v);
        }
        state.page = 1; renderCatalog(false);
        return;
      }
      const sw = e.target.closest('#fStock, #fDeal, #fTop');
      if (sw) {
        state.filters.stock = $('#fStock').checked;
        state.filters.deal = $('#fDeal').checked;
        state.filters.top = $('#fTop').checked;
        state.page = 1; renderCatalog(false);
        return;
      }
      const rm = e.target.closest('[data-remove]');
      if (rm) {
        const key = rm.getAttribute('data-remove');
        const f = state.filters;
        if (key.indexOf('cat:') === 0) f.cats = f.cats.filter(x => x !== key.slice(4));
        else if (key.indexOf('brand:') === 0) f.brands = f.brands.filter(x => x !== key.slice(6));
        else if (key.indexOf('energy:') === 0) f.energy = f.energy.filter(x => x !== key.slice(7));
        else if (key === 'price') { f.min = 0; f.max = CONFIG.priceCap; const a = $('#priceMin'), b = $('#priceMax'); if (a) a.value = 0; if (b) b.value = CONFIG.priceCap; syncPrice(); }
        else if (key === 'dims') { f.w = f.h = f.d = 0; }
        else if (key === 'stock') f.stock = false;
        else if (key === 'deal') f.deal = false;
        else if (key === 'top') f.top = false;
        else if (key === 'q') { state.q = ''; const s = $('#catalogSearch'); if (s) s.value = ''; }
        state.page = 1; renderCatalog(false);
        return;
      }
      if (e.target.closest('[data-reset-filters]')) { resetFilters(); return; }
    });
    const clear = $('#filtersClearAll');
    if (clear) clear.addEventListener('click', resetFilters);

    const dimInputs = [$('#fWidth'), $('#fHeight'), $('#fDepth')];
    dimInputs.forEach(function (el, i) {
      if (!el) return;
      el.addEventListener('input', function () {
        const v = Number(pnum(el.value)) || 0;
        if (i === 0) state.filters.w = v; else if (i === 1) state.filters.h = v; else state.filters.d = v;
        state.page = 1; queueRender();
      });
    });

    const sortSel = $('#sortBy');
    if (sortSel) sortSel.addEventListener('change', function () { state.sort = sortSel.value; state.page = 1; renderCatalog(false); });

    const viewBtns = $$('.seg__btn[data-view]');
    viewBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.view = b.getAttribute('data-view');
        viewBtns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        renderCatalog(false);
      });
    });

    const search = $('#catalogSearch');
    if (search) search.addEventListener('input', debounce(function () {
      state.q = search.value.trim();
      state.page = 1; renderCatalog(false);
    }, 220));

    const more = $('#loadMore');
    if (more) more.addEventListener('click', function () { state.page += 1; renderCatalog(false); });

    const fOpen = $('#filtersOpen'), filters = $('#filters');
    if (fOpen && filters) fOpen.addEventListener('click', function () {
      pushLayer(filters, { focus: '.chips .chip' });
    });
    const fClose = $('#filtersClose');
    if (fClose) fClose.addEventListener('click', closeTop);
    const fApply = $('#filtersApply');
    if (fApply) fApply.addEventListener('click', function () {
      closeTop();
      toast('فیلترها اعمال شد.', 'ic-filter');
    });

    // change of viewport resets an open sheet
    window.addEventListener('resize', debounce(function () {
      if (window.innerWidth >= 900) {
        const entry = layers.find(l => l.el === filters);
        if (entry) entry.close();
      }
    }, 200));
  }

  function debounce(fn, ms) {
    let t;
    return function () { const a = arguments, c = this; clearTimeout(t); t = setTimeout(() => fn.apply(c, a), ms); };
  }

  /* ══ counters & cart ═══════════════════════════════════════════════════ */
  function cartCount() { return Object.keys(state.cart).reduce((n, k) => n + state.cart[k], 0); }
  function cartTotal() { return Object.keys(state.cart).reduce((s, k) => s + ((byId.get(k) || {}).price || 0) * state.cart[k], 0); }

  function updateCounts() {
    const c = cartCount(), w = state.wish.length, cmp = state.compare.length;
    $$('[data-count="cart"]').forEach(el => { el.textContent = fa(c); el.hidden = c === 0; });
    $$('[data-count="wishlist"]').forEach(el => { el.textContent = fa(w); el.hidden = w === 0; });
    $$('[data-count="compare"]').forEach(el => { el.textContent = fa(cmp); el.hidden = cmp === 0; });
    $$('[data-count="compare-text"]').forEach(el => { el.textContent = fa(cmp); });
  }

  function addToCart(id, qty) {
    const p = byId.get(id);
    if (!p) return;
    if (p.stock === 'out') { toast('این کالا فعلاً ناموجود است؛ می‌توانید اطلاع‌رسانی موجودی بگیرید.', 'ic-clock', 'accent'); return; }
    state.cart[id] = (state.cart[id] || 0) + (qty || 1);
    persist.cart(); updateCounts(); renderCart(); refreshProductButtons(id);
    toast('«' + p.name + '» به سبد اضافه شد.', 'ic-check');
  }
  function setQty(id, qty) {
    if (qty <= 0) delete state.cart[id]; else state.cart[id] = qty;
    persist.cart(); updateCounts(); renderCart(); refreshProductButtons(id);
  }
  function refreshProductButtons(id) {
    const inCart = (state.cart[id] || 0) > 0;
    $$('[data-add="' + id + '"]').forEach(function (b) {
      if (b.classList.contains('btn')) return;
      b.innerHTML = icon(inCart ? 'ic-check' : 'ic-plus') + (inCart ? 'در سبد' : 'افزودن به سبد');
    });
  }
  function toggleWish(id) {
    const i = state.wish.indexOf(id);
    const p = byId.get(id);
    if (i > -1) { state.wish.splice(i, 1); toast('از علاقه‌مندی‌ها حذف شد.', 'ic-heart'); }
    else { state.wish.push(id); toast('«' + p.name + '» به علاقه‌مندی‌ها اضافه شد.', 'ic-heart'); }
    persist.wish(); updateCounts(); renderWish(); renderCart(); syncToolButtons();
  }
  function syncToolButtons() {
    $$('[data-wish]').forEach(b => b.setAttribute('aria-pressed', String(state.wish.indexOf(b.getAttribute('data-wish')) > -1)));
    $$('[data-cmp]').forEach(b => b.setAttribute('aria-pressed', String(state.compare.indexOf(b.getAttribute('data-cmp')) > -1)));
  }

  function lineHTML(p, mode) {
    const qty = state.cart[p.id] || 1;
    return '<div class="line" data-line="' + p.id + '">' +
      '<span class="line__art">' + art(p.art) + '</span>' +
      '<div class="line__body">' +
      '<p class="line__name">' + escapeHTML(p.name) + '</p>' +
      '<p class="line__meta">' + escapeHTML(p.brand) + ' · ' + escapeHTML(catOf(p.cat).fa) + (p.dims ? ' · ' + fa(p.dims.w) + '×' + fa(p.dims.h) + '×' + fa(p.dims.d) + ' سانتی‌متر' : '') + '</p>' +
      (mode === 'wish' ? '' :
        '<div class="line__row">' +
        '<span class="qty">' +
        '<button class="qty__btn" type="button" data-qty="' + p.id + '" data-step="-1" aria-label="کاهش تعداد">' + icon('ic-minus') + '</button>' +
        '<span class="qty__val" data-qty-val="' + p.id + '">' + fa(qty) + '</span>' +
        '<button class="qty__btn" type="button" data-qty="' + p.id + '" data-step="1" aria-label="افزایش تعداد">' + icon('ic-plus') + '</button>' +
        '</span>' +
        '<span class="line__price">' + money(p.price * qty) + ' <small>تومان</small></span>' +
        '</div>') +
      '<div class="line__row">' +
      (mode === 'wish'
        ? '<button class="link-btn link-btn--sm" type="button" data-add="' + p.id + '">' + icon('ic-plus') + 'افزودن به سبد</button>'
        : '') +
      '<button class="link-btn link-btn--sm" type="button" data-remove-line="' + p.id + '" data-mode="' + (mode || 'cart') + '" style="color:var(--color-muted)">' + icon('ic-trash') + 'حذف</button>' +
      '</div>' +
      '</div></div>';
  }

  function renderCart() {
    const body = $('#cartBody'), foot = $('#cartFoot');
    if (!body) return;
    const ids = Object.keys(state.cart);
    if (!ids.length) {
      body.innerHTML = '<div class="empty">' + icon('ic-cart') +
        '<p>سبد خرید خالی است. از کاتالوگ یا انتخابگر هوشمند، کالای مناسب را پیدا کنید.</p>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-scroll="#catalog" data-close-drawer>مرور کاتالوگ</button></div>';
      if (foot) foot.innerHTML = '';
      return;
    }
    body.innerHTML = ids.map(id => lineHTML(byId.get(id), 'cart')).join('');
    const total = cartTotal();
    const free = total >= CONFIG.freeShipping;
    const pct = clamp(total / CONFIG.freeShipping * 100, 0, 100);
    if (foot) {
      foot.innerHTML =
        '<div class="sum">' +
        '<p class="sum__row"><span>جمع کالاها</span><span class="mono" dir="rtl">' + money(total) + ' تومان</span></p>' +
        '<p class="sum__row"><span>ارسال و نصب</span><span>' + (free ? 'رایگان' : 'در مرحله‌ی پرداخت') + '</span></p>' +
        (free ? '' : '<div class="sum__bar"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
          '<p class="drawer__note">' + icon('ic-truck') + '<span>' + money(Math.max(0, CONFIG.freeShipping - total)) + ' تومان تا ارسال و نصب رایگان.</span></p>') +
        '<p class="sum__row sum__row--total"><span>مبلغ قابل پرداخت</span><span class="mono" dir="rtl">' + money(total) + ' تومان</span></p>' +
        '</div>' +
        '<button class="btn btn--primary btn--block btn--lg" type="button" id="checkoutBtn">' + icon('ic-send') + 'ادامه‌ی فرآیند خرید</button>' +
        '<p class="drawer__note">' + icon('ic-shield') + '<span>نمونه‌ی نمایشی: پرداخت واقعی انجام نمی‌شود و اطلاعاتی ارسال نمی‌گردد.</span></p>';
    }
  }

  function renderWish() {
    const body = $('#wishBody');
    if (!body) return;
    if (!state.wish.length) {
      body.innerHTML = '<div class="empty">' + icon('ic-heart') +
        '<p>هنوز کالایی به علاقه‌مندی‌ها اضافه نشده. با زدن آیکن قلب روی هر کارت، اینجا ذخیره می‌شود.</p>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-scroll="#featured" data-close-drawer>پرفروش‌ها را ببینید</button></div>';
      return;
    }
    body.innerHTML = state.wish.map(id => lineHTML(byId.get(id), 'wish')).join('') +
      '<button class="btn btn--dark btn--block" type="button" id="wishAll">' + icon('ic-cart') + 'افزودن همه به سبد خرید</button>';
  }

  /* ══ QUICK VIEW ═══════════════════════════════════════════════════════ */
  function openQuickView(id) {
    const p = byId.get(id);
    if (!p) return;
    const host = $('#quickViewPanel');
    const stockCls = p.stock === 'in' ? 'qv__stock--in' : p.stock === 'order' ? 'qv__stock--order' : 'qv__stock--out';
    const d = discountOf(p);
    const inWish = state.wish.indexOf(p.id) > -1;
    const inCmp = state.compare.indexOf(p.id) > -1;
    host.innerHTML =
      '<header class="modal__head">' +
      '<h2 class="modal__title" id="qvTitle">' + escapeHTML(p.name) + '</h2>' +
      '<button class="icon-btn" type="button" data-close aria-label="بستن">' + icon('ic-close') + '</button>' +
      '</header>' +
      '<div class="modal__body qv">' +
      '<div class="qv__top">' +
      '<div class="qv__art has-mark">' + art(p.art) + '</div>' +
      '<div class="qv__meta">' +
      '<p class="qv__brand">' + escapeHTML(p.brand) + ' <b>' + escapeHTML(catOf(p.cat).fa) + '</b> · ' + escapeHTML(p.id) + '</p>' +
      '<h3 style="font-size:1.05rem;font-weight:700;line-height:1.6">' + escapeHTML(p.name) + '</h3>' +
      '<p class="qv__tagline">' + escapeHTML(p.tagline) + '</p>' +
      '<div class="qv__chips">' +
      (p.energy ? '<span class="chip chip--static mono" dir="ltr">' + p.energy + '</span>' : '') +
      (p.noise ? '<span class="chip chip--static mono" dir="ltr">' + fa(p.noise) + ' dB</span>' : '') +
      (p.dims ? '<span class="chip chip--static mono" dir="ltr">' + fa(p.dims.w) + '×' + fa(p.dims.h) + '×' + fa(p.dims.d) + '</span>' : '') +
      '<span class="chip chip--static">' + escapeHTML(stockText(p)) + '</span>' +
      '</div>' +
      '<div class="qv__price">' +
      '<strong>' + money(p.price) + ' <small style="font-size:.7em">تومان</small></strong>' +
      (p.oldPrice ? '<s>' + money(p.oldPrice) + '</s><span class="qv__save">٪' + fa(d) + ' تخفیف</span>' : '') +
      '</div>' +
      '<p class="qv__stock ' + stockCls + '">' + escapeHTML(stockText(p)) + ' · گارانتی ' + fa(p.warranty || SITE.shipping.warrantyMonths) + ' ماه</p>' +
      '<div class="qv__actions">' +
      '<button class="btn btn--primary btn--lg" type="button" data-add="' + p.id + '"' + (p.stock === 'out' ? ' disabled' : '') + '>' + icon('ic-plus') + 'افزودن به سبد خرید</button>' +
      '<button class="btn btn--ghost" type="button" data-wish="' + p.id + '" aria-pressed="' + inWish + '">' + icon('ic-heart') + 'علاقه‌مندی</button>' +
      '<button class="btn btn--ghost" type="button" data-cmp="' + p.id + '" aria-pressed="' + inCmp + '">' + icon('ic-compare') + 'مقایسه</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="qv__grid">' +
      '<div>' +
      '<table class="spec-table"><caption>// مشخصات فنی</caption><tbody>' +
      (p.specs || []).map(s => '<tr><th scope="row">' + escapeHTML(s.k) + '</th><td>' + escapeHTML(s.v) + '</td></tr>').join('') +
      '</tbody></table>' +
      '</div>' +
      '<div>' +
      '<h4 style="font-size:.86rem;font-weight:700;margin-bottom:.6rem">چرا این مدل؟</h4>' +
      '<ul class="qv__usps">' + (p.usps || []).map(u => '<li>' + icon('ic-check') + '<span>' + escapeHTML(u) + '</span></li>').join('') + '</ul>' +
      '<div class="fit" style="margin-top:1rem">' +
      '<h4 class="fit__title">' + icon('ic-truck') + 'ارسال، نصب و مرجوعی</h4>' +
      '<p class="fit__hint">' + escapeHTML(SITE.shipping.delivery) + ' · ' + escapeHTML(SITE.shipping.returns) + ' · گارانتی رسمی ' + fa(SITE.shipping.warrantyMonths) + ' ماه.</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';
    pushLayer($('#quickView'), { focus: '[data-close]' });
  }

  /* ══ COMPARE ══════════════════════════════════════════════════════════ */
  function toggleCompare(id) {
    const i = state.compare.indexOf(id);
    const p = byId.get(id);
    if (i > -1) { state.compare.splice(i, 1); toast('از جدول مقایسه حذف شد.', 'ic-compare'); }
    else {
      if (state.compare.length >= CONFIG.compareMax) { toast('حداکثر ' + fa(CONFIG.compareMax) + ' کالا را می‌توانید هم‌زمان مقایسه کنید.', 'ic-compare', 'accent'); return; }
      state.compare.push(id);
      toast('«' + p.name + '» به مقایسه اضافه شد.', 'ic-compare');
    }
    persist.compare(); updateCounts(); renderTray(); syncToolButtons();
  }

  function renderTray() {
    const tray = $('#compareTray'), items = $('#trayItems');
    if (!tray || !items) return;
    const on = state.compare.length > 0;
    if (on && !isOpen(tray)) { tray.hidden = false; requestAnimationFrame(() => tray.classList.add('is-open')); }
    if (!on) { tray.classList.remove('is-open'); setTimeout(() => { if (!state.compare.length) tray.hidden = true; }, 320); }
    items.innerHTML = state.compare.map(id => {
      const p = byId.get(id);
      return '<span class="tray__chip"><b>' + escapeHTML(p.name) + '</b><button type="button" data-cmp="' + id + '" aria-label="حذف از مقایسه">✕</button></span>';
    }).join('');
  }

  function compareRowBest(vals, dir) {
    if (!dir) return -1;
    const nums = vals.filter(v => typeof v === 'number');
    if (nums.length < 2) return -1;
    return dir > 0 ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
  }

  function openCompare() {
    const body = $('#compareBody');
    if (!body) return;
    const items = state.compare.map(id => byId.get(id)).filter(Boolean);
    if (items.length < 2) {
      body.innerHTML = '<div class="cmp__empty">' + icon('ic-compare') +
        '<h3 style="font-size:1rem;font-weight:700">برای مقایسه حداقل دو کالا لازم است</h3>' +
        '<p style="font-size:.82rem;color:var(--color-muted);max-width:44ch">روی آیکن مقایسه روی کارت کالاها بزنید (تا ' + fa(CONFIG.compareMax) + ' کالا). پیشنهاد می‌کنیم کالاهای هم‌دسته را انتخاب کنید تا ردیف‌های فنی بیشتری کنار هم قرار بگیرد.</p>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-compare-demo>نمایش یک مقایسه‌ی نمونه</button>' +
        '</div>';
      pushLayer($('#compareModal'), { focus: '[data-close]' });
      return;
    }
    const rows = [];
    rows.push({ k: 'برند', vals: items.map(p => p.brand) });
    rows.push({ k: 'دسته‌بندی', vals: items.map(p => catOf(p.cat).fa) });
    rows.push({ k: 'امتیاز خریداران', vals: items.map(p => fa(p.rating) + ' از ۵'), nums: items.map(p => p.rating), dir: 1 });
    rows.push({ k: 'تعداد نظر', vals: items.map(p => fa(p.reviews)), nums: items.map(p => p.reviews), dir: 1 });
    rows.push({ k: 'راندمان انرژی', vals: items.map(p => p.energy || '—'), nums: items.map(p => p.energy ? energyRank(p.energy) : null), dir: 1 });
    rows.push({ k: 'سطح صدا', vals: items.map(p => p.noise ? fa(p.noise) + ' دسی‌بل' : '—'), nums: items.map(p => p.noise || null), dir: -1 });
    rows.push({ k: 'ابعاد (ع×ا×ع)', vals: items.map(p => p.dims ? fa(p.dims.w) + '×' + fa(p.dims.h) + '×' + fa(p.dims.d) : '—') });
    rows.push({ k: 'گارانتی', vals: items.map(p => p.warranty ? fa(p.warranty) + ' ماه' : '—') });
    const keys = [];
    items.forEach(p => (p.specs || []).forEach(s => { if (keys.indexOf(s.k) === -1) keys.push(s.k); }));
    keys.forEach(function (k) {
      if (rows.some(r => r.k === k)) return;
      const found = items.map(p => specBy(p, k) || null);
      if (found.filter(Boolean).length < 2) return;
      const dir = (found.find(Boolean) || {}).dir || 0;
      rows.push({ k: k, vals: found.map(s => s ? s.v : '—'), nums: found.map(s => s && typeof s.n === 'number' ? s.n : null), dir: dir });
    });
    rows.push({ k: 'موجودی', vals: items.map(stockText) });
    rows.push({ k: 'قیمت', vals: items.map(p => money(p.price) + ' تومان'), nums: items.map(p => p.price), dir: -1, strong: true });

    body.innerHTML =
      '<div class="cmp__scroll"><table class="cmp-table"><thead><tr><th scope="col">مشخصه</th>' +
      items.map(function (p) {
        return '<th scope="col"><div class="cmp-head">' +
          '<span class="cmp-head__art has-mark">' + art(p.art) + '</span>' +
          '<span class="cmp-head__n">' + escapeHTML(p.name) + '</span>' +
          '<span class="cmp-head__b">' + escapeHTML(p.brand) + ' · ' + escapeHTML(p.id) + '</span>' +
          '<button class="cmp-head__rm" type="button" data-cmp="' + p.id + '">حذف از مقایسه ✕</button>' +
          '</div></th>';
      }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        const best = compareRowBest(r.nums || [], r.dir);
        return '<tr><th scope="row">' + escapeHTML(r.k) + '</th>' + r.vals.map(function (v, i) {
          const n = r.nums ? r.nums[i] : null;
          const isBest = best !== -1 && n !== null && n === best;
          const missing = v === '—';
          return '<td class="' + (isBest ? 'is-best' : '') + (missing ? ' is-missing' : '') + (r.strong && isBest ? ' is-best' : '') + '">' + escapeHTML(v) + '</td>';
        }).join('') + '</tr>';
      }).join('') +
      '</tbody></table></div>' +
      '<p class="cmp__note">' + icon('ic-check') + '<span>سلول‌های سبز، مقدار بهتر در آن ردیف را نشان می‌دهند (صدای کمتر، مصرف کمتر و ظرفیت بیشتر «بهتر» حساب شده است). داده‌ها نمایشی‌اند.</span></p>' +
      '<div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem">' +
      '<button class="btn btn--primary btn--sm" type="button" data-add-best>افزودن کالای برتر ردیف قیمت به سبد</button>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-print>چاپ جدول</button>' +
      '</div>';
    pushLayer($('#compareModal'), { focus: '[data-close]' });
    const entry = layers[layers.length - 1];
    if (entry) entry.onClose = function () { syncToolButtons(); if (isOpen($('#quickView'))) { } };
    const print = $('[data-print]', body);
    if (print) print.addEventListener('click', () => window.print());
    const bestBtn = $('[data-add-best]', body);
    if (bestBtn) bestBtn.addEventListener('click', function () {
      const priceRow = rows[rows.length - 1];
      const best = compareRowBest(priceRow.nums, -1);
      const idx = priceRow.nums.indexOf(best);
      if (idx > -1) addToCart(items[idx].id);
    });
  }

  /* ══ SEARCH OVERLAY + ASSISTANT ═══════════════════════════════════════ */
  const searchModal = $('#searchModal');
  function saveRecent(q) {
    q = q.trim();
    if (q.length < 2) return;
    state.recent = [q].concat(state.recent.filter(x => x !== q)).slice(0, 5);
    store.set('volta.recent', state.recent);
  }
  function renderRecent() {
    const block = $('#searchRecentBlock'), host = $('#searchRecent');
    if (!block || !host) return;
    block.hidden = state.recent.length === 0;
    host.innerHTML = state.recent.map(q => '<button class="chip chip--light" type="button" data-sq="' + escapeHTML(q) + '">' + escapeHTML(q) + '</button>').join('');
  }
  function assistantReply(q) {
    const n = norm(q);
    const has = arr => arr.some(w => n.indexOf(w) > -1);
    if (has(['گارانتی', 'نصب', 'ارسال', 'تحویل', 'مرجوع', 'پرداخت', 'قسط']))
      return { t: 'ارسال، نصب و گارانتی', p: 'ارسال و نصب تخصصی در ۳۱ استان؛ تهران ۲۴ تا ۴۸ ساعت کاری و سایر شهرها ۲ تا ۴ روز کاری. سفارش بالای ۲۰ میلیون تومان ارسال و نصب رایگان دارد، ۷ روز مهلت بازگشت بدون قید و شرط و گارانتی رسمی ۱۸ ماهه.' };
    if (has(['قیمت', 'بودجه', 'ارزان', 'گران', 'تخفیف', 'اقساط']))
      return { t: 'درباره‌ی بودجه', p: 'در کاتالوگ می‌توانید سقف قیمت را با فیلتر «محدوده‌ی قیمت» تنظیم کنید یا از انتخابگر هوشمند استفاده کنید؛ انتخابگر فقط کالاهای داخل بودجه‌ی شما را با ذکر دلیل پیشنهاد می‌دهد.' };
    if (has(['جا', 'ابعاد', 'اندازه', 'متراژ', 'فیت', 'عرض', 'ارتفاع', 'عمق']))
      return { t: 'اندازه و فضای نصب', p: 'در صفحه‌ی هر کالا ابعاد سه‌جهته (عرض × ارتفاع × عمق) آمده است. ابزار «جا می‌شود؟» در بخش کالای ویژه یا فیلتر ابعاد در کاتالوگ، فقط کالاهایی را نشان می‌دهد که در فضای شما جا می‌شوند.' };
    if (has(['صدا', 'دسیبل', 'کم صدا', 'سایلنت', 'سروصدا']))
      return { t: 'سطح صدا', p: 'برای آشپزخانه‌ی باز یا آپارتمان کوچک، زیر ۴۰ دسی‌بل مناسب است. با مرتب‌سازی «کم‌صدا‌ترین» در کاتالوگ، کالاها از کم‌صدا به پرصدا فهرست می‌شوند.' };
    if (has(['برق', 'انرژی', 'مصرف', 'راندمان', 'کیلووات']))
      return { t: 'مصرف انرژی', p: 'رده‌ی A+++ کم‌مصرف‌ترین گزینه است و تفاوت آن با A++ در برخی دسته‌ها تا حدود ۲۰ درصد مصرف سالانه است. در جدول مقایسه، ردیف «مصرف سالانه» را به کیلووات‌ساعت ببینید.' };
    if (has(['چی بخرم', 'کدام', 'پیشنهاد', 'انتخاب', 'مشاوره']))
      return { t: 'پیشنهاد گام‌به‌گام', p: 'اگر فضا، تعداد نفرات و بودجه را بگویید، انتخابگر هوشمند همین صفحه سه گزینه با دلیل پیشنهاد می‌دهد. اگر ترجیح می‌دهید با انسان صحبت کنید، فرم مشاوره‌ی فنی پایین صفحه را پر کنید.' };
    return { t: 'دستیار ولتا (نمایشی)', p: ASSISTANT[0].s + ' ' + ASSISTANT[1].s };
  }

  function searchResultsHTML(q) {
    const nq = norm(q);
    if (!nq) return '';
    const tokens = queryTokens(q);
    const prods = PRODUCTS
      .map(p => ({ p: p, s: matchScore(p, tokens) }))
      .filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s || (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || b.p.rating - a.p.rating)
      .slice(0, 6).map(x => x.p);
    const cats = CATEGORIES.filter(c => norm(c.fa + ' ' + c.en + ' ' + (c.search || []).join(' ')).indexOf(nq) > -1).slice(0, 4);
    const faqs = FAQ.filter(f => norm(f.q + ' ' + f.a).indexOf(nq) > -1).slice(0, 2);
    const isQuestion = /[؟?]/.test(q) || /^(چه|چی|چطور|چگونه|کدام|آیا|چقدر|کجا)/.test(nq);
    let out = '';
    if (isQuestion) {
      const a = assistantReply(q);
      out += '<div class="review" style="border-color:var(--color-primary-50);background:var(--color-primary-50)">' +
        '<p class="review__meta">' + icon('ic-bolt') + ' دستیار ولتا · پاسخ نمایشی</p>' +
        '<h3 style="font-size:.95rem;font-weight:700">' + escapeHTML(a.t) + '</h3>' +
        '<p class="review__text">' + escapeHTML(a.p) + '</p>' +
        '</div>';
    }
    if (prods.length) {
      out += '<p class="searchbox__group mono" dir="ltr">// products</p>' + prods.map(function (p) {
        return '<button class="sres" type="button" role="option" data-quick="' + p.id + '">' +
          '<span class="sres__art">' + art(p.art) + '</span>' +
          '<span><span class="sres__n">' + escapeHTML(p.name) + '</span>' +
          '<span class="sres__m">' + escapeHTML(p.brand) + ' · ' + escapeHTML(catOf(p.cat).fa) + (p.noise ? ' · ' + fa(p.noise) + ' dB' : '') + (p.energy ? ' · ' + p.energy : '') + '</span></span>' +
          '<span class="sres__p">' + money(p.price) + ' ت</span>' +
          '</button>';
      }).join('');
    }
    if (cats.length) {
      out += '<p class="searchbox__group mono" dir="ltr">// categories</p>' + cats.map(function (c) {
        return '<button class="sres" type="button" role="option" data-goto="' + c.key + '">' +
          '<span class="sres__art">' + art(c.art) + '</span>' +
          '<span><span class="sres__n">' + escapeHTML(c.fa) + '</span><span class="sres__m">' + escapeHTML(c.desc) + '</span></span>' +
          '<span class="sres__p">' + fa(PRODUCTS.filter(p => p.cat === c.key).length) + ' کالا</span></button>';
      }).join('');
    }
    if (faqs.length) {
      out += '<p class="searchbox__group mono" dir="ltr">// faq</p>' + faqs.map(function (f) {
        return '<button class="sres" type="button" role="option" data-faq="' + escapeHTML(f.q) + '">' +
          '<span class="sres__art">' + icon('ic-chat') + '</span>' +
          '<span><span class="sres__n">' + escapeHTML(f.q) + '</span><span class="sres__m">' + escapeHTML(f.a.slice(0, 82)) + '…</span></span>' +
          '<span class="sres__p">FAQ</span></button>';
      }).join('');
    }
    if (!out) {
      out = '<div class="res__empty" style="border-color:var(--color-border)">' + icon('ic-search') +
        '<p>چیزی پیدا نشد. مثلاً «ساید ۶۲۰»، «لباسشویی ۸ کیلویی»، «هود ۹۰» یا «کم‌صدا» را امتحان کنید.</p></div>';
    }
    return out;
  }

  function initSearch() {
    const input = $('#searchInput'), results = $('#searchResults');
    if (!input || !results) return;
    const popular = $('#searchPopular'), catsHost = $('#searchCats');
    if (popular) popular.innerHTML = POPULAR_SEARCHES.map(q => '<button class="chip chip--light" type="button" data-sq="' + escapeHTML(q) + '">' + escapeHTML(q) + '</button>').join('');
    if (catsHost) catsHost.innerHTML = CATEGORIES.map(c => '<button class="chip chip--light" type="button" data-goto="' + c.key + '">' + escapeHTML(c.fa) + '</button>').join('');
    renderRecent();

    const run = debounce(function () {
      const q = input.value.trim();
      if (!q) {
        results.innerHTML = '<div class="res__empty" style="border-color:var(--color-border)">' + icon('ic-compass') +
          '<p>نام کالا، برند یا یک مشخصه را بنویسید — مثلاً «۸ کیلویی»، «A+++» یا «۳۹ دسی‌بل». حتی می‌توانید سؤال بپرسید.</p></div>';
        return;
      }
      results.innerHTML = searchResultsHTML(q);
    }, 160);
    input.addEventListener('input', run);
    input.addEventListener('keydown', function (e) {
      const items = $$('.sres', results);
      const active = results.querySelector('.sres.is-active');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        let i = items.indexOf(active);
        i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i <= 0 ? items.length - 1 : i - 1);
        items.forEach(x => x.classList.remove('is-active'));
        items[i].classList.add('is-active');
        if (items[i].scrollIntoView) items[i].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        saveRecent(input.value);
        const target = active || items[0];
        if (target) target.click();
      }
    });
    // closing after choosing a suggestion / search term
    searchModal.addEventListener('click', function (e) {
      const sq = e.target.closest('[data-sq]');
      if (sq) { input.value = sq.getAttribute('data-sq'); saveRecent(input.value); run(); input.focus(); }
    });
    results.addEventListener('click', function (e) { if (e.target.closest('.sres')) saveRecent(input.value); });
    run();
  }

  function openSearch(prefill) {
    const input = $('#searchInput');
    renderRecent();
    const entry = pushLayer(searchModal, { focus: '#searchInput' });
    if (prefill && input) { input.value = prefill; input.dispatchEvent(new Event('input')); }
    return entry;
  }

  /* ══ REVIEWS ══════════════════════════════════════════════════════════ */
  let revFilter = 'all';
  function initReviews() {
    const list = $('#revList'), bars = $('#revBars'), filters = $('#revFilters');
    if (!list) return;
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    REVIEWS.forEach(r => dist[r.stars]++);
    const total = REVIEWS.length;
    const avg = total ? REVIEWS.reduce((s, r) => s + r.stars, 0) / total : 0;
    const avgEl = $('[data-rev-avg]'); if (avgEl) avgEl.textContent = fa(avg.toFixed(1));
    const cEl = $('[data-rev-count]'); if (cEl) cEl.textContent = fa(314);
    const stars = $('[data-stars]'); if (stars) stars.innerHTML = '';
    const scoreStars = $('.score .stars');
    if (scoreStars) scoreStars.outerHTML = starsHTML(avg);
    if (bars) bars.innerHTML = [5, 4, 3, 2, 1].map(s => {
      const pct = (dist[s] / total) * 100;
      return '<li><span>' + fa(s) + ' ستاره</span><span class="bars__track"><i class="bars__fill" style="width:' + pct.toFixed(0) + '%"></i></span><span class="mono">٪' + fa(Math.round(pct)) + '</span></li>';
    }).join('');
    const usedCats = [];
    REVIEWS.forEach(r => { if (usedCats.indexOf(r.cat) === -1) usedCats.push(r.cat); });
    if (filters) {
      filters.innerHTML = '<button class="chip" type="button" data-revf="all" aria-pressed="true">همه <span class="chip__n">' + fa(REVIEWS.length) + '</span></button>' +
        usedCats.map(c => '<button class="chip" type="button" data-revf="' + c + '" aria-pressed="false">' + escapeHTML(catOf(c).fa) + ' <span class="chip__n">' + fa(REVIEWS.filter(r => r.cat === c).length) + '</span></button>').join('');
      filters.addEventListener('click', function (e) {
        const b = e.target.closest('[data-revf]');
        if (!b) return;
        revFilter = b.getAttribute('data-revf');
        $$('[data-revf]', filters).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        renderReviews();
      });
    }
    renderReviews();
  }
  let revShown = 6;
  function renderReviews() {
    const list = $('#revList');
    if (!list) return;
    const items = REVIEWS.filter(r => revFilter === 'all' || r.cat === revFilter);
    const shown = items.slice(0, revShown);
    list.innerHTML = shown.map(function (r) {
      const p = byId.get(r.id);
      return '<article class="review reveal">' +
        '<div class="review__head">' +
        '<span class="review__who"><span class="review__avatar">' + escapeHTML(r.name.slice(0, 1)) + '</span>' + escapeHTML(r.name) + '</span>' +
        '<span class="review__meta">' + starsHTML(r.stars) + '<span>' + escapeHTML(r.city) + '</span><span aria-hidden="true">·</span><span class="mono" dir="ltr">' + escapeHTML(r.date) + '</span></span>' +
        '</div>' +
        '<p class="review__text">' + escapeHTML(r.text) + '</p>' +
        (p ? '<p class="review__about">درباره‌ی <button type="button" data-quick="' + p.id + '">' + escapeHTML(p.name) + '</button> — خرید تأییدشده</p>' : '') +
        '</article>';
    }).join('');
    observeNew(list);
    let more = $('.rev__more');
    if (items.length > revShown) {
      if (!more) {
        more = document.createElement('div');
        more.className = 'rev__more';
        list.parentNode.insertBefore(more, list.nextSibling);
      }
      more.innerHTML = '<button class="btn btn--ghost" type="button" id="revMore">نمایش نظرهای بیشتر (' + fa(items.length - revShown) + ')</button>';
      const btn = $('#revMore');
      if (btn) btn.addEventListener('click', function () { revShown = items.length; renderReviews(); });
    } else if (more) more.innerHTML = '';
  }

  /* ══ FAQ ══════════════════════════════════════════════════════════════ */
  function initFaq() {
    const host = $('#faqList');
    if (!host) return;
    host.innerHTML = '<div class="acc">' + FAQ.map(function (f, i) {
      return '<div class="acc__item reveal">' +
        '<h3><button class="acc__btn" type="button" aria-expanded="false" aria-controls="faqp' + i + '" id="faqb' + i + '">' +
        '<span class="acc__q">' + escapeHTML(f.q) + '</span>' +
        '<span class="acc__sign" aria-hidden="true">' + icon('ic-plus') + '</span>' +
        '</button></h3>' +
        '<div class="acc__panel" id="faqp' + i + '" role="region" aria-labelledby="faqb' + i + '"><div><p class="acc__a">' + escapeHTML(f.a) + '</p></div></div>' +
        '</div>';
    }).join('') + '</div>';
    host.addEventListener('click', function (e) {
      const b = e.target.closest('.acc__btn');
      if (!b) return;
      const open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
    });
    observeNew(host);
  }
  function openFaq(q) {
    const idx = FAQ.findIndex(f => f.q === q);
    if (idx === -1) return;
    const btn = $('#faqb' + idx);
    openInfo('guide');
    if (btn) { btn.setAttribute('aria-expanded', 'true'); setTimeout(() => scrollToEl(btn, 'center'), 200); }
  }

  /* ══ INFO MODALS ══════════════════════════════════════════════════════ */
  function openInfo(key) {
    const data = INFO[key];
    if (!data) return;
    $('#infoTitle').textContent = data.title;
    $('#infoBody').innerHTML = '<div class="info">' + data.body.map(function (b) {
      return '<div class="info__block"><h3>' + escapeHTML(b.t) + '</h3><p>' + escapeHTML(b.p) + '</p></div>';
    }).join('') + '</div>' +
      '<p class="cmp__note" style="margin-top:1rem">' + icon('ic-shield') + '<span>این صفحه بخشی از یک نمونه‌ی نمایشی طراحی است؛ هیچ اطلاعات واقعی کسب‌وکار در آن ادعا نشده.</span></p>';
    pushLayer($('#infoModal'), { focus: '[data-close]' });
  }

  /* ══ CONSULT FORM ═════════════════════════════════════════════════════ */
  function initForm() {
    const form = $('#consultForm');
    if (!form) return;
    const catSel = $('[data-select-cats]');
    if (catSel) catSel.innerHTML = '<option value="">انتخاب کنید…</option>' + CATEGORIES.map(c => '<option value="' + c.key + '">' + escapeHTML(c.fa) + '</option>').join('');
    const note = $('#cNote'), noteCount = $('[data-note-count]');
    if (note && noteCount) note.addEventListener('input', function () { noteCount.textContent = fa(note.value.length); });

    const fields = {
      name: { el: $('#cName'), err: $('#cNameErr'), test: v => v.trim().length >= 3, msg: 'نام را کامل بنویسید (حداقل ۳ حرف).' },
      phone: { el: $('#cPhone'), err: $('#cPhoneErr'), test: v => /^0?9\d{9}$/.test(pnum(v)), msg: 'شماره‌ی موبایل معتبر وارد کنید؛ مثلاً ۰۹۱۲۳۴۵۶۷۸۹.' },
      cat: { el: $('#cCat'), err: $('#cCatErr'), test: v => !!v, msg: 'دسته‌ی مورد نظر را انتخاب کنید.' }
    };
    Object.keys(fields).forEach(function (k) {
      const f = fields[k];
      if (!f.el) return;
      f.el.addEventListener('blur', function () { validateOne(k); });
      f.el.addEventListener('input', function () { if (f.el.getAttribute('aria-invalid') === 'true') validateOne(k); });
    });
    const consent = $('#cConsent'), consentErr = $('#cConsentErr');
    if (consent) consent.addEventListener('change', function () { if (consent.checked && consentErr) consentErr.textContent = ''; });

    function validateOne(k) {
      const f = fields[k];
      if (!f || !f.el) return true;
      const ok = f.test(f.el.value);
      f.el.setAttribute('aria-invalid', String(!ok));
      if (f.err) f.err.textContent = ok ? '' : f.msg;
      return ok;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let firstBad = null;
      Object.keys(fields).forEach(function (k) {
        const ok = validateOne(k);
        if (!ok && !firstBad) firstBad = fields[k].el;
      });
      if (consent && !consent.checked) {
        if (consentErr) consentErr.textContent = 'برای ثبت درخواست، تأیید تماس کارشناس لازم است.';
        if (!firstBad) firstBad = consent;
      }
      if (firstBad) {
        firstBad.focus();
        toast('فرم کامل نیست؛ موارد مشخص‌شده را اصلاح کنید.', 'ic-chat', 'accent');
        return;
      }
      const code = 'VLT-' + fa(String(Math.floor(100000 + Math.random() * 899999)));
      const codeEl = $('#consultCode');
      if (codeEl) codeEl.textContent = code;
      $$('.form__grid, .check, .form__actions', form).forEach(el => { el.hidden = true; });
      const done = $('#consultDone');
      if (done) { done.hidden = false; setTimeout(() => scrollToEl(done, 'center'), 40); }
      toast('درخواست مشاوره ثبت شد (نمایشی).', 'ic-check');
    });
    const again = $('#consultAgain');
    if (again) again.addEventListener('click', function () {
      form.reset();
      if (noteCount) noteCount.textContent = '۰';
      Object.keys(fields).forEach(k => { const f = fields[k]; if (f.el) { f.el.setAttribute('aria-invalid', 'false'); } if (f.err) f.err.textContent = ''; });
      if (consentErr) consentErr.textContent = '';
      $$('.form__grid, .check, .form__actions', form).forEach(el => { el.hidden = false; });
      const done = $('#consultDone'); if (done) done.hidden = true;
      const n = $('#cName'); if (n) n.focus();
    });
  }

  /* ══ FEATURED RAIL ════════════════════════════════════════════════════ */
  function initRail() {
    const rail = $('#rail');
    if (!rail || !PRODUCTS.length) return;
    const items = PRODUCTS.filter(p => p.featured).slice(0, 8).concat(PRODUCTS.filter(p => !p.featured).slice(0, 3));
    rail.innerHTML = items.map(p => cardHTML(p)).join('');
    observeNew(rail);
    $$('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        const dir = b.getAttribute('data-rail') === 'next' ? -1 : 1;
        rail.scrollBy({ left: dir * Math.min(rail.clientWidth * .8, 640), behavior: REDUCED ? 'auto' : 'smooth' });
      });
    });
  }

  /* ══ GLOBAL PRODUCT ACTIONS ═══════════════════════════════════════════ */
  document.addEventListener('click', function (e) {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.getAttribute('data-add')); return; }
    const wish = e.target.closest('[data-wish]');
    if (wish) { toggleWish(wish.getAttribute('data-wish')); return; }
    const cmp = e.target.closest('[data-cmp]');
    if (cmp) { toggleCompare(cmp.getAttribute('data-cmp')); return; }
    const quick = e.target.closest('[data-quick]');
    if (quick) { openQuickView(quick.getAttribute('data-quick')); return; }
    const qty = e.target.closest('[data-qty]');
    if (qty) {
      const id = qty.getAttribute('data-qty');
      const step = Number(qty.getAttribute('data-step'));
      setQty(id, (state.cart[id] || 1) + step);
      return;
    }
    const rmLine = e.target.closest('[data-remove-line]');
    if (rmLine) {
      const id = rmLine.getAttribute('data-remove-line');
      const mode = rmLine.getAttribute('data-mode');
      if (mode === 'wish') { state.wish = state.wish.filter(x => x !== id); persist.wish(); updateCounts(); renderWish(); syncToolButtons(); }
      else { setQty(id, 0); }
      toast('حذف شد.', 'ic-trash');
      return;
    }
    if (e.target.closest('#checkoutBtn')) {
      toast('نمونه‌ی نمایشی: درگاه پرداخت واقعی وجود ندارد. سفارش ثبت نشد.', 'ic-shield', 'accent');
      return;
    }
    if (e.target.closest('#wishAll')) {
      const ids = state.wish.slice();
      ids.forEach(id => { if ((byId.get(id) || {}).stock !== 'out') state.cart[id] = (state.cart[id] || 0) + 1; });
      persist.cart(); updateCounts(); renderCart(); syncToolButtons();
      toast(fa(ids.length) + ' کالا از علاقه‌مندی‌ها به سبد اضافه شد.', 'ic-cart');
      return;
    }
    if (e.target.closest('[data-close-drawer]')) { closeTop(); }
    const faqHit = e.target.closest('[data-faq]');
    if (faqHit) { openFaq(faqHit.getAttribute('data-faq')); return; }
    if (e.target.closest('[data-compare-demo]')) {
      const demo = ['WM118', 'AR142'];
      state.compare = demo.slice(); persist.compare(); updateCounts(); renderTray(); syncToolButtons();
      openCompare();
      return;
    }
  });

  /* ══ HEADER / MOBILE NAV WIRING ═══════════════════════════════════════ */
  function initChrome() {
    const map = [
      ['#searchBtn', () => openSearch('')],
      ['#bnavSearch', () => openSearch('')],
      ['#compareBtn', () => openCompare()],
      ['#trayOpen', () => openCompare()],
      ['#compareOpen', () => openCompare()],
      ['#compareDemo', () => { state.compare = ['WM118', 'AR142']; persist.compare(); updateCounts(); renderTray(); syncToolButtons(); openCompare(); }],
      ['#cartBtn', () => pushLayer($('#cartDrawer'), { focus: '[data-close]' })],
      ['#bnavCart', () => pushLayer($('#cartDrawer'), { focus: '[data-close]' })],
      ['#wishBtn', () => pushLayer($('#wishDrawer'), { focus: '[data-close]' })],
      ['#bnavCompare', () => openCompare()],
      ['#trayClear', () => { state.compare = []; persist.compare(); updateCounts(); renderTray(); syncToolButtons(); toast('جدول مقایسه خالی شد.', 'ic-compare'); }]
    ];
    map.forEach(function (pair) {
      const el = $(pair[0]);
      if (el) el.addEventListener('click', pair[1]);
    });

    // mobile menu
    const burger = $('#burger'), drawer = $('#menuDrawer'), body = $('#menuBody');
    function buildMenu() {
      body.innerHTML =
        '<div class="filters__group"><h4 class="filters__label">دسته‌بندی‌ها</h4><div class="chips">' +
        CATEGORIES.map(c => '<button class="chip" type="button" data-goto="' + c.key + '">' + escapeHTML(c.fa) + ' <span class="chip__n">' + fa(PRODUCTS.filter(p => p.cat === c.key).length) + '</span></button>').join('') +
        '</div></div>' +
        '<div class="filters__group"><h4 class="filters__label">بخش‌های سایت</h4><div class="chips">' +
        [['#matchmaker', 'انتخابگر هوشمند'], ['#featured', 'پرفروش‌ها'], ['#spotlight', 'کالای ویژه'], ['#compare', 'مقایسه‌ی فنی'], ['#services', 'خدمات'], ['#reviews', 'نظرها'], ['#faq', 'پرسش‌ها'], ['#consult', 'مشاوره']]
          .map(x => '<button class="chip" type="button" data-scroll="' + x[0] + '" data-close-drawer>' + x[1] + '</button>').join('') +
        '</div></div>' +
        '<div class="filters__group"><h4 class="filters__label">راهنما</h4><div class="chips">' +
        [['guide', 'راهنمای خرید'], ['shipping', 'ارسال و مرجوعی'], ['about', 'درباره‌ی ولتا'], ['terms', 'شرایط استفاده'], ['privacy', 'حریم خصوصی']]
          .map(x => '<button class="chip" type="button" data-info="' + x[0] + '" data-close-drawer>' + x[1] + '</button>').join('') +
        '</div></div>' +
        '<a class="btn btn--primary btn--block" href="tel:' + SITE.contact.phoneRaw + '">' + icon('ic-phone') + 'تماس با کارشناس فنی</a>' +
        '<p class="drawer__note">' + icon('ic-pin') + '<span>' + escapeHTML(SITE.contact.address) + '</span></p>';
    }
    if (burger) burger.addEventListener('click', function () {
      buildMenu();
      pushLayer(drawer, { focus: '[data-close]' });
      burger.setAttribute('aria-expanded', 'true');
      const entry = layers[layers.length - 1];
      if (entry) { const prev = entry.onClose; entry.onClose = function () { burger.setAttribute('aria-expanded', 'false'); if (prev) prev(); }; }
    });
    const bnavCats = $('#bnavCats');
    if (bnavCats) bnavCats.addEventListener('click', function () { if (burger) burger.click(); });

    // keyboard shortcuts
    document.addEventListener('keydown', function (e) {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        if (!isOpen(searchModal)) openSearch('');
      }
    });

    // consultation shortcuts from FAQ CTA
    // reduced-motion preference is honoured by scrollToEl()
    setupScrollHelper();
  }

  /* ══ DEEP LINKS ═══════════════════════════════════════════════════════ */
  function applyHash() {
    const m = /cat=([a-z]+)/.exec(location.hash || '');
    if (m && CATEGORIES.some(c => c.key === m[1])) {
      state.filters.cats = [m[1]];
      state.page = 1;
      renderCatalog(false);
    }
  }

  function initDeepLinks() {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat'), q = params.get('q'), sort = params.get('sort');
    if (cat && CATEGORIES.some(c => c.key === cat)) state.filters.cats = [cat];
    if (q) { state.q = q; const s = $('#catalogSearch'); if (s) s.value = q; }
    if (sort && $('#sortBy')) { state.sort = sort; $('#sortBy').value = sort; }
  }

  /* ══ BOOT ═════════════════════════════════════════════════════════════ */
  function boot() {
    document.body.classList.remove('no-js');
    setTimeout(function () { document.documentElement.classList.add('is-ready'); }, 120);
    buildMega();
    buildFooter();
    buildCats();
    setCounters();
    initScroll();
    initReveal();
    initChrome();
    buildMatcher();
    initFit();
    initSpotlight();
    initCatalog();
    initSearch();
    initReviews();
    initFaq();
    initForm();
    initRail();
    initDeepLinks();
    renderCatalog(false);
    renderWish();
    renderCart();
    renderTray();
    updateCounts();
    syncToolButtons();
    // hash-based deep link for category (#cat=laundry) — also reacts to later hash changes
    applyHash();
    window.addEventListener('hashchange', applyHash);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
