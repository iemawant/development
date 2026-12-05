/* ==========================================================================
   ایوان کهن — منطق نمایشی (بدون بک‌اند)
   مسیریابی هش، سبد، علاقه‌مندی‌ها، فیلتر، گاه‌شمار، جست‌وجو و فرم‌ها.
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- ابزارها ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const nf = new Intl.NumberFormat('fa-IR');
  const fa = (n) => nf.format(n);
  const nfYear = new Intl.NumberFormat('fa-IR', { useGrouping: false });
  const faYear = (n) => nfYear.format(n);
  const money = (n) => `${fa(n)} ${SITE.currency}`;
  const yearFa = (y) => `${faYear(y)} ش`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\u200b\u064b-\u065f]/g, ' ').toLowerCase().trim();
  const latin = (s) => String(s || '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.1C4.5 7.6 6.5 5.5 9 5.5c1.4 0 2.4.7 3 1.7.6-1 1.6-1.7 3-1.7 2.5 0 4.5 2.1 4.5 4.9 0 5.5-7.5 10.1-7.5 10.1z"/></svg>';

  const KEY = { cart: 'ik_cart_v1', wish: 'ik_wish_v1' };
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* حافظه در دسترس نیست */ } },
  };

  /* ---------- داده‌های مشتق‌شده ---------- */
  const MAX_PRICE = 50000000;
  const eraOfYear = (y) => (y < TIMELINE.eras[1].from ? 'qajar' : 'pahlavi');
  PRODUCTS.forEach((p) => { p.era = eraOfYear((p.yearStart + p.yearEnd) / 2); });

  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const bySlug = (s) => PRODUCTS.find((p) => p.slug === s);
  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || '';
  const matLabel = (id) => (MATERIALS.find((m) => m.id === id) || {}).label || '';
  const eraLabel = (key) => (TIMELINE.eras.find((e) => e.key === key) || {}).label || '';
  const pct = (y) => ((y - TIMELINE.min) / (TIMELINE.max - TIMELINE.min)) * 100;
  const discountPct = (p) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
  const inWindow = (p, y) => y >= p.yearStart - TIMELINE.window && y <= p.yearEnd + TIMELINE.window;
  const distance = (p, y) => (y < p.yearStart ? p.yearStart - y : y > p.yearEnd ? y - p.yearEnd : 0);
  const searchable = (p) => norm([p.name, p.materialFa, p.workshop, p.origin, p.dating, catName(p.category), p.technique, ...p.tags].join(' '));

  /* ---------- وضعیت ---------- */
  const state = {
    view: null,
    cat: 'all',
    eras: new Set(),
    mats: new Set(),
    maxPrice: MAX_PRICE,
    inStock: false,
    q: '',
    sort: 'featured',
    timeOn: false,
    wishOnly: false,
    year: TIMELINE.defaultYear,
    cart: store.get(KEY.cart, []).filter((l) => byId(l.id)),
    wish: store.get(KEY.wish, []).filter((id) => byId(id)),
    testi: 0,
    pendingScroll: null,
  };

  /* ---------- اعلان‌ها ---------- */
  const toastsEl = $('#toasts');
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastsEl.appendChild(el);
    while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 400);
    }, 2800);
  }
  function bump(el) {
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }

  /* ---------- سبد و علاقه‌مندی ---------- */
  const cartLines = () => state.cart.map((l) => ({ p: byId(l.id), qty: l.qty })).filter((l) => l.p);
  const cartCount = () => cartLines().reduce((s, l) => s + l.qty, 0);
  const cartTotal = () => cartLines().reduce((s, l) => s + l.p.price * l.qty, 0);

  function renderCounts() {
    const c = cartCount();
    const w = state.wish.length;
    const cc = $('#cartCount');
    const wc = $('#wishCount');
    if (cc.textContent !== fa(c)) { cc.textContent = c ? fa(c) : ''; bump(cc); }
    if (wc.textContent !== fa(w)) { wc.textContent = w ? fa(w) : ''; bump(wc); }
    $$('[data-count="cart"]').forEach((el) => { el.textContent = c ? fa(c) : ''; el.dataset.zero = String(!c); });
    $$('[data-count="wish"]').forEach((el) => { el.textContent = w ? fa(w) : ''; el.dataset.zero = String(!w); });
  }
  function saveCart() {
    store.set(KEY.cart, state.cart);
    renderCounts();
  }
  function saveWish() {
    store.set(KEY.wish, state.wish);
    renderCounts();
  }

  function addToCart(id, qty = 1) {
    const p = byId(id);
    if (!p) return;
    if (p.stock <= 0) { toast('این شیء فعلاً موجود نیست.'); return; }
    const line = state.cart.find((l) => l.id === id);
    const current = line ? line.qty : 0;
    if (current + qty > p.stock) {
      toast(current >= p.stock ? 'تعداد این شیء در سبد به موجودی رسیده است.' : `از این شیء فقط ${fa(p.stock)} قطعه موجود است.`);
      return;
    }
    if (line) line.qty += qty; else state.cart.push({ id, qty });
    saveCart();
    renderCartBody();
    toast(`«${p.name}» به سبد اضافه شد.`);
  }
  function setQty(id, qty) {
    const p = byId(id);
    const line = state.cart.find((l) => l.id === id);
    if (!p || !line) return;
    if (qty < 1) { removeLine(id); return; }
    if (qty > p.stock) { toast(`حداکثر موجودی این شیء ${fa(p.stock)} قطعه است.`); return; }
    line.qty = qty;
    saveCart();
    renderCartBody();
  }
  function removeLine(id) {
    state.cart = state.cart.filter((l) => l.id !== id);
    saveCart();
    renderCartBody();
  }
  function toggleWish(id) {
    const p = byId(id);
    if (!p) return;
    const i = state.wish.indexOf(id);
    if (i > -1) { state.wish.splice(i, 1); toast('از علاقه‌مندی‌ها حذف شد.'); }
    else { state.wish.push(id); toast('به علاقه‌مندی‌ها اضافه شد.'); }
    saveWish();
    refreshWishButtons();
    if (state.view === 'shop') renderShop();
  }
  function refreshWishButtons() {
    $$('[data-wish]').forEach((btn) => {
      const id = btn.dataset.wish;
      const p = byId(id);
      const on = state.wish.includes(id);
      btn.setAttribute('aria-pressed', String(on));
      if (btn.classList.contains('wish-btn') && p) {
        btn.setAttribute('aria-label', `${on ? 'حذف از' : 'افزودن به'} علاقه‌مندی‌ها: ${p.name}`);
      }
      const label = btn.querySelector('.wish-label');
      if (label) label.textContent = on ? 'در علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی';
    });
  }

  /* ---------- قالب کارت ---------- */
  function cardHTML(p) {
    const wished = state.wish.includes(p.id);
    const off = discountPct(p);
    const badges = [];
    if (off) badges.push(`<span class="badge badge-off">−${fa(off)}٪</span>`);
    if (p.stock === 0) badges.push('<span class="badge badge-out">ناموجود</span>');
    else if (p.stock === 1) badges.push('<span class="badge badge-low">آخرین قطعه</span>');
    const url = `#/product/${p.slug}`;
    return `
      <article class="card" data-card="${p.id}">
        <div class="card-media">
          <a class="card-img-link" href="${url}" tabindex="-1" aria-hidden="true"><img src="${p.image}" width="800" height="800" loading="lazy" decoding="async" alt=""></a>
          <div class="badges">${badges.join('')}</div>
          <button class="btn btn-ghost btn-sm card-quick" type="button" data-quick="${p.id}">نمای سریع</button>
        </div>
        <div class="card-body">
          <p class="card-meta">${esc(catName(p.category))} · ${esc(p.dating)}</p>
          <h3 class="card-title"><a href="${url}">${esc(p.name)}</a></h3>
          <p class="card-sub">${esc(p.materialFa)}</p>
          <p class="price"><span class="now">${money(p.price)}</span>${p.oldPrice ? `<s class="old">${money(p.oldPrice)}</s>` : ''}</p>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" type="button" data-add="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>${p.stock === 0 ? 'ناموجود' : 'افزودن به سبد'}</button>
            <button class="wish-btn" type="button" data-wish="${p.id}" aria-pressed="${wished}" aria-label="${wished ? 'حذف از' : 'افزودن به'} علاقه‌مندی‌ها: ${esc(p.name)}">${HEART}</button>
          </div>
        </div>
      </article>`;
  }

  /* ---------- گاه‌شمار ---------- */
  function timelineHTML(id) {
    const eraBands = TIMELINE.eras.map((e) => {
      const left = pct(e.from), width = pct(e.to) - pct(e.from);
      return `<div class="tl-band b-${e.key}" style="left:${left}%;width:${width}%"><span class="band-label">${esc(e.label)}</span></div>`;
    }).join('');
    const ticks = TIMELINE.ticks.map((y) => `<span class="tl-tick" style="left:${pct(y)}%">${faYear(y)}</span>`).join('');
    const toggle = id === 'shop'
      ? `<label class="tl-toggle"><input type="checkbox" data-tl-toggle> <span>فقط اشیای نزدیک به این سال</span></label>`
      : '';
    return `
      <div class="tl" data-tl="${id}">
        <div class="tl-readout">
          <span class="tl-year-fa" data-tl-year aria-hidden="true"></span>
          <div class="tl-meta">
            <span class="tl-era" data-tl-era></span>
            <span class="tl-count" data-tl-count></span>
          </div>
        </div>
        <div class="tl-track" data-tl-track role="slider" tabindex="0"
             aria-label="انتخاب سال ساخت تقریبی شیء" aria-valuemin="${TIMELINE.min}" aria-valuemax="${TIMELINE.max}" aria-valuenow="${TIMELINE.defaultYear}">
          <div class="tl-rail"></div>
          ${eraBands}
          <div class="tl-thumb" data-tl-thumb></div>
        </div>
        <div class="tl-ticks" aria-hidden="true">${ticks}</div>
        <p class="tl-hint">با ماوس یا لمس، نوار را بکشید؛ با صفحه‌کلید از کلیدهای جهت‌دار استفاده کنید.</p>
        ${toggle}
      </div>`;
  }

  function initTimelines() {
    $$('[data-timeline]').forEach((host) => {
      host.innerHTML = timelineHTML(host.dataset.timeline);
      const track = host.querySelector('[data-tl-track]');
      let dragging = false;

      const yearFromX = (clientX) => {
        const r = track.getBoundingClientRect();
        const ratio = clamp((clientX - r.left) / r.width, 0, 1);
        return Math.round(TIMELINE.min + ratio * (TIMELINE.max - TIMELINE.min));
      };
      track.addEventListener('pointerdown', (e) => {
        dragging = true;
        track.classList.add('dragging');
        track.setPointerCapture(e.pointerId);
        setYear(yearFromX(e.clientX));
      });
      track.addEventListener('pointermove', (e) => { if (dragging) setYear(yearFromX(e.clientX)); });
      const end = () => { dragging = false; track.classList.remove('dragging'); };
      track.addEventListener('pointerup', end);
      track.addEventListener('pointercancel', end);
      track.addEventListener('keydown', (e) => {
        const map = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
        if (e.key in map) { e.preventDefault(); setYear(state.year + map[e.key]); }
        else if (e.key === 'Home') { e.preventDefault(); setYear(TIMELINE.min); }
        else if (e.key === 'End') { e.preventDefault(); setYear(TIMELINE.max); }
      });
      const toggle = host.querySelector('[data-tl-toggle]');
      if (toggle) {
        toggle.checked = state.timeOn;
        toggle.addEventListener('change', () => {
          state.timeOn = toggle.checked;
          renderShop();
        });
      }
    });
    syncTimelines();
  }

  function setYear(y) {
    state.year = clamp(Math.round(y), TIMELINE.min, TIMELINE.max);
    syncTimelines();
    renderTimeResults();
    if (state.view === 'shop' && state.timeOn) renderShop();
  }

  function syncTimelines() {
    const y = state.year;
    const n = PRODUCTS.filter((p) => inWindow(p, y)).length;
    const eraKey = eraOfYear(y);
    $$('[data-tl]').forEach((root) => {
      root.querySelector('[data-tl-thumb]').style.left = `${pct(y)}%`;
      const track = root.querySelector('[data-tl-track]');
      track.setAttribute('aria-valuenow', String(y));
      track.setAttribute('aria-valuetext', `${yearFa(y)}، ${eraLabel(eraKey)}`);
      root.querySelector('[data-tl-year]').textContent = faYear(y);
      root.querySelector('[data-tl-era]').textContent = `دوره‌ی ${eraLabel(eraKey)}`;
      root.querySelector('[data-tl-count]').textContent = n ? `${fa(n)} شیء در این بازه‌ی زمانی` : 'در این بازه شیئی نداریم';
      const tg = root.querySelector('[data-tl-toggle]');
      if (tg) tg.checked = state.timeOn;
    });
  }

  function renderTimeResults() {
    const box = $('#timeResults');
    if (!box) return;
    const y = state.year;
    let list = PRODUCTS.filter((p) => inWindow(p, y)).sort((a, b) => distance(a, y) - distance(b, y));
    let note = '';
    if (!list.length) {
      list = [...PRODUCTS].sort((a, b) => distance(a, y) - distance(b, y)).slice(0, 1);
      note = `در ${yearFa(y)} شیئی در مجموعه نداریم؛ نزدیک‌ترین شیء به این سال نشان داده شده است.`;
    }
    box.innerHTML = `
      <div class="time-results-head">
        <h3>در حدود ${yearFa(y)} چه داریم؟</h3>
        <p>${note || `${fa(list.length)} شیء در بازه‌ی ±${fa(TIMELINE.window)} سال`}</p>
      </div>
      <div class="time-list">${list.slice(0, 4).map(cardHTML).join('')}</div>
      <p style="margin-top:var(--space-6)"><a class="text-link" href="#/shop?time=1">همه‌ی اشیای نزدیک به این سال در فروشگاه</a></p>`;
    refreshWishButtons();
    observeReveal(box);
  }

  /* ---------- فیلترها (فروشگاه) ---------- */
  function buildFilters() {
    const counts = (fn) => PRODUCTS.filter(fn).length;
    $('#fCats').innerHTML = `
      <label class="check"><input type="radio" name="cat" value="all"> <span>همه‌ی دسته‌ها</span><span class="n">${fa(PRODUCTS.length)}</span></label>
      ${CATEGORIES.map((c) => `<label class="check"><input type="radio" name="cat" value="${c.id}"> <span>${esc(c.name)}</span><span class="n">${fa(counts((p) => p.category === c.id))}</span></label>`).join('')}`;
    $('#fEras').innerHTML = TIMELINE.eras.map((e) => `
      <label class="check"><input type="checkbox" value="${e.key}"> <span>${esc(e.label)} (${faYear(e.from)} تا ${faYear(e.to)})</span><span class="n">${fa(counts((p) => p.era === e.key))}</span></label>`).join('');
    $('#fMats').innerHTML = MATERIALS.map((m) => {
      const n = counts((p) => p.material === m.id);
      return `<label class="check${n ? '' : ' is-disabled'}"><input type="checkbox" value="${m.id}" ${n ? '' : 'disabled'}> <span>${esc(m.label)}</span><span class="n">${fa(n)}</span></label>`;
    }).join('');
    $('#fPrice').value = MAX_PRICE;
  }

  function filtered() {
    const q = norm(state.q);
    let list = PRODUCTS.filter((p) => {
      if (state.cat !== 'all' && p.category !== state.cat) return false;
      if (state.eras.size && !state.eras.has(p.era)) return false;
      if (state.mats.size && !state.mats.has(p.material)) return false;
      if (p.price > state.maxPrice) return false;
      if (state.inStock && p.stock <= 0) return false;
      if (state.wishOnly && !state.wish.includes(p.id)) return false;
      if (state.timeOn && !inWindow(p, state.year)) return false;
      if (q && !searchable(p).includes(q)) return false;
      return true;
    });
    const sorters = {
      featured: (a, b) => (b.featured - a.featured) || (PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b)),
      newest: (a, b) => b.yearStart - a.yearStart,
      oldest: (a, b) => a.yearStart - b.yearStart,
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };
    list = list.sort(sorters[state.sort] || sorters.featured);
    return list;
  }

  function syncShopControls() {
    $$('#fCats input').forEach((i) => { i.checked = i.value === state.cat; });
    $$('#fEras input').forEach((i) => { i.checked = state.eras.has(i.value); });
    $$('#fMats input').forEach((i) => { i.checked = state.mats.has(i.value); });
    $('#fPrice').value = state.maxPrice;
    $('#fPriceOut').textContent = state.maxPrice >= MAX_PRICE ? 'بدون محدودیت' : money(state.maxPrice);
    $('#fStock').checked = state.inStock;
    if (document.activeElement !== $('#shopQ')) $('#shopQ').value = state.q;
    $('#sortSelect').value = state.sort;
  }

  function renderChips() {
    const chips = [];
    if (state.cat !== 'all') chips.push({ k: 'cat', label: catName(state.cat) });
    state.eras.forEach((e) => chips.push({ k: `era:${e}`, label: eraLabel(e) }));
    state.mats.forEach((m) => chips.push({ k: `mat:${m}`, label: matLabel(m) }));
    if (state.q) chips.push({ k: 'q', label: `جست‌وجو: ${state.q}` });
    if (state.inStock) chips.push({ k: 'stock', label: 'فقط موجود' });
    if (state.maxPrice < MAX_PRICE) chips.push({ k: 'price', label: `تا ${money(state.maxPrice)}` });
    if (state.wishOnly) chips.push({ k: 'wish', label: 'علاقه‌مندی‌ها' });
    if (state.timeOn) chips.push({ k: 'time', label: `نزدیک ${yearFa(state.year)}` });
    $('#chips').innerHTML = chips.map((c) => `<button class="chip" type="button" data-chip="${c.k}">${esc(c.label)}</button>`).join('');
  }

  function clearChip(k) {
    if (k === 'cat') state.cat = 'all';
    else if (k.startsWith('era:')) state.eras.delete(k.slice(4));
    else if (k.startsWith('mat:')) state.mats.delete(k.slice(4));
    else if (k === 'q') state.q = '';
    else if (k === 'stock') state.inStock = false;
    else if (k === 'price') state.maxPrice = MAX_PRICE;
    else if (k === 'wish') state.wishOnly = false;
    else if (k === 'time') state.timeOn = false;
    syncHeaderSearch();
    renderShop();
  }

  function resetFilters() {
    state.cat = 'all'; state.eras.clear(); state.mats.clear(); state.maxPrice = MAX_PRICE;
    state.inStock = false; state.q = ''; state.timeOn = false; state.wishOnly = false;
    syncHeaderSearch();
    renderShop();
  }

  function renderShop() {
    if (state.view !== 'shop') return;
    syncShopControls();
    renderChips();
    const list = filtered();
    const title = state.wishOnly ? 'علاقه‌مندی‌ها' : state.cat !== 'all' ? catName(state.cat) : 'مجموعه‌ی اشیاء';
    $('#shopTitle').textContent = title;
    $('#shopLead').textContent = state.wishOnly
      ? 'اشیایی که برای بعد نگه داشته‌اید.'
      : 'هر شیء با گزارش، تاریخ تقریبی و شرح کارگاه.';
    $('#grid').innerHTML = list.map(cardHTML).join('');
    $('#resultCount').textContent = `${fa(list.length)} شیء از ${fa(PRODUCTS.length)}`;
    $('#empty').hidden = list.length > 0;
    $('#grid').hidden = list.length === 0;
    refreshWishButtons();
    syncTimelines();
    observeReveal($('#view-shop'));
    document.title = `${title} | ${SITE.brandFa}`;
  }

  /* ---------- جست‌وجو و پیشنهادها ---------- */
  const sInput = $('#searchInput');
  const sList = $('#suggestList');
  const sForm = $('#searchForm');
  let activeIdx = -1;

  function renderSuggest() {
    const q = norm(sInput.value);
    if (!q) { hideSuggest(); return; }
    const all = PRODUCTS.filter((p) => searchable(p).includes(q));
    const top = all.slice(0, 5);
    sList.innerHTML = top.map((p, i) => `
      <li role="option" id="sg-${i}" aria-selected="false" data-go="${p.slug}">
        <img src="${p.image}" width="44" height="44" alt="" loading="lazy">
        <div><div class="s-name">${esc(p.name)}</div><div class="s-meta">${esc(catName(p.category))}</div></div>
        <span class="s-price">${money(p.price)}</span>
      </li>`).join('')
      + (all.length
        ? `<li role="option" id="sg-all" class="s-all" aria-selected="false" data-all>همه‌ی نتایج (${fa(all.length)})</li>`
        : '<li class="s-empty" role="presentation">موردی با این عبارت پیدا نشد.</li>');
    sList.hidden = false;
    sInput.setAttribute('aria-expanded', 'true');
    activeIdx = -1;
  }
  function hideSuggest() {
    sList.hidden = true;
    sInput.setAttribute('aria-expanded', 'false');
    sInput.removeAttribute('aria-activedescendant');
    activeIdx = -1;
  }
  function moveActive(delta) {
    const opts = $$('[role="option"]', sList);
    if (!opts.length) return;
    activeIdx = (activeIdx + delta + opts.length) % opts.length;
    opts.forEach((o, i) => o.setAttribute('aria-selected', String(i === activeIdx)));
    sInput.setAttribute('aria-activedescendant', opts[activeIdx].id);
    opts[activeIdx].scrollIntoView({ block: 'nearest' });
  }
  function syncHeaderSearch() {
    sInput.value = state.q;
    $('#shopQ').value = state.q;
  }

  sInput.addEventListener('input', () => { renderSuggest(); });
  sInput.addEventListener('focus', () => { if (sInput.value) renderSuggest(); });
  sInput.addEventListener('keydown', (e) => {
    if (sList.hidden) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
    else if (e.key === 'Escape') { hideSuggest(); }
    else if (e.key === 'Enter' && activeIdx > -1) {
      e.preventDefault();
      const opt = $$('[role="option"]', sList)[activeIdx];
      if (opt.dataset.go) location.hash = `#/product/${opt.dataset.go}`;
      else submitSearch();
      hideSuggest();
    }
  });
  sForm.addEventListener('submit', (e) => { e.preventDefault(); submitSearch(); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#searchForm')) hideSuggest();
  });
  function submitSearch() {
    state.q = sInput.value.trim();
    hideSuggest();
    go('#/shop');
  }

  /* ---------- مسیریابی ---------- */
  function go(hash) {
    if (location.hash === hash) route(); else location.hash = hash;
  }
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs = ''] = raw.split('?');
    return { path: path.replace(/\/+$/, '') || '/', params: new URLSearchParams(qs) };
  }

  function setNavCurrent(view, path) {
    $$('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', false));
    const shopLink = $('[data-nav="shop"]');
    if (view === 'shop' && shopLink) shopLink.setAttribute('aria-current', 'page');
    $$('[data-bnav]').forEach((a) => a.removeAttribute('aria-current'));
    const key = view === 'home' ? 'home' : view === 'shop' ? (path === '/wishlist' ? 'wish' : 'shop') : 'shop';
    const b = $(`[data-bnav="${key}"]`);
    if (b) b.setAttribute('aria-current', 'page');
  }

  function route() {
    const { path, params } = parseHash();
    let view = 'home';
    if (path === '/shop') {
      view = 'shop';
      state.wishOnly = false;
      if (params.has('cat')) { state.cat = params.get('cat'); state.q = ''; }
      if (params.get('time') === '1') state.timeOn = true;
    } else if (path === '/wishlist') {
      view = 'shop';
      state.wishOnly = true;
    } else if (path.startsWith('/product/')) {
      view = 'product';
    }
    const changed = view !== state.view;
    state.view = view;

    $('#view-home').hidden = view !== 'home';
    $('#view-shop').hidden = view !== 'shop';
    $('#view-product').hidden = view !== 'product';
    setNavCurrent(view, path);

    if (view === 'home') {
      document.title = SITE.seo.title;
      renderTimeResults();
      refreshWishButtons();
    } else if (view === 'shop') {
      syncHeaderSearch();
      renderShop();
    } else {
      renderProduct(decodeURIComponent(path.slice('/product/'.length)));
    }

    if (state.pendingScroll && view === 'home') {
      const id = state.pendingScroll;
      state.pendingScroll = null;
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    } else if (changed) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (changed) $('#main').focus({ preventScroll: true });
    renderCounts();
    observeReveal(document.getElementById(`view-${view}`));
  }

  /* ---------- صفحه‌ی محصول ---------- */
  let pdpQty = 1;
  let pdpId = null;
  function renderProduct(slug) {
    const p = bySlug(slug);
    pdpId = p ? p.id : null;
    const pdp = $('#pdp');
    if (!p) {
      $('#crumbs').innerHTML = '<li><a href="#/">خانه</a></li><li aria-current="page">یافت نشد</li>';
      pdp.innerHTML = `<div class="not-found"><p class="h2">این شیء پیدا نشد.</p><p class="muted">ممکن است لینک قدیمی باشد یا شیء از مجموعه خارج شده باشد.</p><a class="btn btn-primary" href="#/shop">بازگشت به مجموعه</a></div>`;
      $('#related').innerHTML = '';
      document.title = `یافت نشد | ${SITE.brandFa}`;
      return;
    }
    pdpQty = 1;
    const off = discountPct(p);
    const availText = p.stock === 0 ? 'این شیء فعلاً ناموجود است.'
      : p.stock === 1 ? 'فقط یک قطعه باقی مانده است.'
      : `${fa(p.stock)} قطعه موجود در نمایشگاه`;
    const wished = state.wish.includes(p.id);
    const shipping = SITE.policy.shipping;

    $('#crumbs').innerHTML = `
      <li><a href="#/">خانه</a></li>
      <li><a href="#/shop">مجموعه</a></li>
      <li><a href="#/shop?cat=${p.category}">${esc(catName(p.category))}</a></li>
      <li aria-current="page">${esc(p.name)}</li>`;

    pdp.innerHTML = `
      <figure class="pdp-media">
        <img src="${p.image}" width="800" height="800" fetchpriority="high" alt="${esc(p.name)}">
        <figcaption>عکس‌ها برای نمایش دمو هستند؛ شیء واقعی را در نمایشگاه ببینید.</figcaption>
      </figure>
      <div class="pdp-info">
        <span class="pdp-cat">${esc(catName(p.category))} · ${esc(p.dating)}</span>
        <h1 class="pdp-title" id="pdpTitle" tabindex="-1">${esc(p.name)}</h1>
        <p class="pdp-lead">${esc(p.short)}</p>
        <div class="pdp-facts">
          <span>${esc(p.dating)}</span><span>${esc(p.origin)}</span><span>${esc(p.materialFa)}</span><span>${esc(p.dimensions)}</span>
        </div>
        <div class="pdp-price">
          <span class="now">${money(p.price)}</span>
          ${p.oldPrice ? `<s class="old">${money(p.oldPrice)}</s><span class="off">−${fa(off)}٪</span>` : ''}
        </div>
        <div class="pdp-cond ${p.condition === 'minor' ? 'minor' : ''}">
          <span class="dot" aria-hidden="true"></span>
          <span><b>وضعیت:</b> ${esc(p.conditionFa)}</span>
        </div>
        <p class="pdp-avail ${p.stock === 1 ? 'low' : ''}">${availText}</p>
        <div class="buy-row">
          <div class="qty" role="group" aria-label="تعداد">
            <button type="button" data-pdp-qty="-1" aria-label="کم کردن تعداد" ${p.stock === 0 ? 'disabled' : ''}>−</button>
            <output class="qty-val" id="pdpQtyVal" aria-live="polite">${fa(1)}</output>
            <button type="button" data-pdp-qty="1" aria-label="اضافه کردن تعداد" ${p.stock <= 1 ? 'disabled' : ''}>+</button>
          </div>
          <button class="btn btn-primary" type="button" data-add="${p.id}" data-with-qty ${p.stock === 0 ? 'disabled' : ''}>${p.stock === 0 ? 'ناموجود' : 'افزودن به سبد'}</button>
          <button class="btn btn-ghost" type="button" data-wish="${p.id}" aria-pressed="${wished}">${HEART}<span class="wish-label">${wished ? 'در علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی'}</span></button>
        </div>
        <div class="pdp-trust">
          <div><b>گزارش کارشناسی</b>برای این شیء نوشته شده است</div>
          <div><b>ارسال بیمه‌شده</b>${esc(shipping)}</div>
          <div><b>بازگشت هفت‌روزه</b>با شرط سالم بودن شیء</div>
        </div>
        <div class="tabs">
          <div class="tablist" role="tablist" aria-label="جزئیات شیء">
            <button class="tab" role="tab" id="tab-spec" aria-controls="tp-spec" aria-selected="true" tabindex="0" type="button">مشخصات</button>
            <button class="tab" role="tab" id="tab-story" aria-controls="tp-story" aria-selected="false" tabindex="-1" type="button">داستان و سند</button>
            <button class="tab" role="tab" id="tab-care" aria-controls="tp-care" aria-selected="false" tabindex="-1" type="button">نگهداری و بازگشت</button>
          </div>
          <div role="tabpanel" id="tp-spec" aria-labelledby="tab-spec" class="tabpanel">
            <table class="spec">
              <tbody>
                <tr><th scope="row">کارگاه</th><td>${esc(p.workshop)}</td></tr>
                <tr><th scope="row">منشأ</th><td>${esc(p.origin)}</td></tr>
                <tr><th scope="row">تاریخ تقریبی</th><td>${esc(p.dating)}</td></tr>
                <tr><th scope="row">جنس</th><td>${esc(p.materialFa)}</td></tr>
                <tr><th scope="row">تکنیک</th><td>${esc(p.technique)}</td></tr>
                <tr><th scope="row">ابعاد</th><td>${esc(p.dimensions)}</td></tr>
                <tr><th scope="row">وضعیت</th><td>${esc(p.conditionFa)}</td></tr>
              </tbody>
            </table>
          </div>
          <div role="tabpanel" id="tp-story" aria-labelledby="tab-story" class="tabpanel" hidden>
            <p>${esc(p.description)}</p>
            <p><b>منشأ و سند:</b> ${esc(p.provenance)}</p>
          </div>
          <div role="tabpanel" id="tp-care" aria-labelledby="tab-care" class="tabpanel" hidden>
            <p>${esc(SITE.policy.returns)}. ${esc(SITE.policy.appraisal)}.</p>
            <p>برای نگهداری، از نور مستقیم خورشید دور نگه دارید و با پارچه‌ی خشک گرد بگیرید. از مواد شوینده‌ی قوی استفاده نکنید؛ پاتینه بخشی از هویت شیء است.</p>
          </div>
        </div>
      </div>
      <div class="mobile-buy" role="region" aria-label="خرید سریع">
        <span class="mb-price">${money(p.price)}</span>
        <button class="btn btn-primary" type="button" data-add="${p.id}" data-with-qty ${p.stock === 0 ? 'disabled' : ''}>${p.stock === 0 ? 'ناموجود' : 'افزودن به سبد'}</button>
      </div>`;

    bindTabs(pdp);

    // شیء‌های مرتبط: اول هم‌دسته، بعد هم‌دوره
    const rel = PRODUCTS
      .filter((x) => x.id !== p.id)
      .map((x) => ({ x, score: (x.category === p.category ? 2 : 0) + (x.era === p.era ? 1 : 0) }))
      .filter((o) => o.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((o) => o.x);
    $('#related').innerHTML = rel.map(cardHTML).join('');
    $('#related').closest('.related').hidden = rel.length === 0;

    // داده‌ی ساختاریافته‌ی محصول
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: p.short,
      image: `https://rajtm.ir/demos/ivan-kohan/${p.image}`,
      sku: p.id,
      category: catName(p.category),
      itemCondition: 'https://schema.org/UsedCondition',
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'تاریخ تقریبی', value: p.dating },
        { '@type': 'PropertyValue', name: 'جنس', value: p.materialFa },
        { '@type': 'PropertyValue', name: 'منشأ', value: p.origin },
      ],
      offers: {
        '@type': 'Offer',
        url: `https://rajtm.ir/demos/ivan-kohan/#/product/${p.slug}`,
        // قیمت به ریال (هر تومان = ۱۰ ریال)
        price: String(p.price * 10),
        priceCurrency: 'IRR',
        availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: { '@type': 'Organization', name: SITE.brandFa },
      },
    };
    $('#ld-product').textContent = JSON.stringify(ld);
    document.title = `${p.name} | ${SITE.brandFa}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', p.short);
    refreshWishButtons();
    observeReveal(pdp);
  }

  function bindTabs(root) {
    const tabs = $$('[role="tab"]', root);
    const select = (t) => {
      tabs.forEach((x) => { x.setAttribute('aria-selected', 'false'); x.tabIndex = -1; });
      t.setAttribute('aria-selected', 'true');
      t.tabIndex = 0;
      t.focus();
      $$('[role="tabpanel"]', root).forEach((panel) => { panel.hidden = panel.id !== t.getAttribute('aria-controls'); });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          const d = e.key === 'ArrowLeft' ? 1 : -1;
          select(tabs[(i + d + tabs.length) % tabs.length]);
        }
      });
    });
  }

  /* ---------- سبد (کشو) و پرداخت نمایشی ---------- */
  const dlgCart = $('#dlgCart');
  const dlgQuick = $('#dlgQuick');
  const dlgCheckout = $('#dlgCheckout');
  const dlgVisit = $('#dlgVisit');

  function renderCartBody() {
    const lines = cartLines();
    const body = $('#cartBody');
    const foot = $('#cartFoot');
    if (!lines.length) {
      body.innerHTML = `<div class="cart-empty"><p class="h3">سبد شما خالی است.</p><p>اشیایی که دوست دارید را اینجا نگه دارید تا بعداً تصمیم بگیرید.</p><a class="btn btn-primary" href="#/shop" data-close-link>دیدن مجموعه</a></div>`;
      foot.innerHTML = '';
    } else {
      body.innerHTML = lines.map(({ p, qty }) => `
        <div class="cart-item">
          <img src="${p.image}" width="84" height="84" alt="" loading="lazy">
          <div class="cart-info">
            <a class="cart-name" href="#/product/${p.slug}" data-close-link>${esc(p.name)}</a>
            <span class="muted small">${esc(p.dating)} · ${money(p.price)}</span>
            <div class="cart-row">
              <div class="stepper" role="group" aria-label="تعداد ${esc(p.name)}">
                <button type="button" data-cart-qty="${p.id}" data-delta="-1" aria-label="کم کردن">−</button>
                <span aria-live="polite">${fa(qty)}</span>
                <button type="button" data-cart-qty="${p.id}" data-delta="1" aria-label="اضافه کردن" ${qty >= p.stock ? 'disabled' : ''}>+</button>
              </div>
              <span class="cart-line">${money(p.price * qty)}</span>
            </div>
            <button class="cart-remove" type="button" data-cart-remove="${p.id}">حذف از سبد</button>
          </div>
        </div>`).join('');
      foot.innerHTML = `
        <div class="sum-row"><span>جمع اقلام (${fa(cartCount())})</span><span>${money(cartTotal())}</span></div>
        <div class="sum-row"><span>ارسال</span><span>در مرحله‌ی بعد محاسبه می‌شود</span></div>
        <div class="sum-total"><span>جمع کل</span><span>${money(cartTotal())}</span></div>
        <button class="btn btn-primary btn-lg" type="button" data-checkout>ادامه‌ی ثبت سفارش نمونه</button>
        <p class="note">${esc(SITE.policy.returns)}</p>`;
    }
    renderCounts();
  }

  function openCart() {
    renderCartBody();
    if (!dlgCart.open) dlgCart.showModal();
    const first = dlgCart.querySelector('button, a');
    if (first) first.focus();
  }

  function openQuick(id) {
    const p = byId(id);
    if (!p) return;
    const off = discountPct(p);
    $('#quickBody').innerHTML = `
      <div class="qv">
        <div class="qv-media"><img src="${p.image}" width="800" height="800" alt="${esc(p.name)}"></div>
        <div class="qv-body">
          <p class="card-meta">${esc(catName(p.category))} · ${esc(p.dating)}</p>
          <h2 id="quickTitle" class="h2">${esc(p.name)}</h2>
          <p>${esc(p.short)}</p>
          <div class="qv-specs">
            <div><span>کارگاه</span><b>${esc(p.workshop)}</b></div>
            <div><span>جنس</span><b>${esc(p.materialFa)}</b></div>
            <div><span>ابعاد</span><b>${esc(p.dimensions)}</b></div>
          </div>
          <p class="price"><span class="now">${money(p.price)}</span>${off ? `<s class="old">${money(p.oldPrice)}</s>` : ''}</p>
          <div class="qv-actions">
            <button class="btn btn-primary" type="button" data-add="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>${p.stock === 0 ? 'ناموجود' : 'افزودن به سبد'}</button>
            <a class="btn btn-ghost" href="#/product/${p.slug}" data-close-link>مشاهده‌ی کامل</a>
          </div>
        </div>
      </div>`;
    dlgQuick.showModal();
    const btn = dlgQuick.querySelector('[data-add]');
    if (btn) btn.focus();
  }

  function openDialog(d) {
    if (!d.open) d.showModal();
    const first = d.querySelector('input, select, textarea, button:not([data-close])');
    if (first) first.focus();
  }

  /* ---------- اعتبارسنجی فرم‌ها ---------- */
  const rules = {
    name: (v) => v.trim().length >= 3,
    phone: (v) => /^09\d{9}$/.test(latin(v).replace(/\s|-/g, '')),
    text20: (v) => v.trim().length >= 20,
    text10: (v) => v.trim().length >= 10,
    postal: (v) => /^\d{10}$/.test(latin(v).trim()),
    required: (v) => v.trim().length > 0,
  };
  const messages = {
    name: 'نام باید حداقل ۳ حرف باشد.',
    phone: 'شماره‌ی موبایل معتبر نیست؛ مثال: ۰۹۱۲۱۲۳۴۵۶۷',
    text20: 'توضیح باید حداقل ۲۰ حرف باشد تا کارشناس بتواند بررسی کند.',
    text10: 'نشانی باید کامل‌تر باشد (حداقل ۱۰ حرف).',
    postal: 'کد پستی باید ۱۰ رقم باشد.',
    required: 'این فیلد الزامی است.',
  };
  function check(el, errEl, rule) {
    el.dataset.rule = rule;
    const ok = rules[rule](el.value || '');
    el.setAttribute('aria-invalid', String(!ok));
    errEl.textContent = ok ? '' : messages[rule];
    return ok;
  }
  function validate(pairs) {
    let firstBad = null;
    let all = true;
    pairs.forEach(([el, errId, rule]) => {
      const ok = check(el, document.getElementById(errId), rule);
      if (!ok) { all = false; if (!firstBad) firstBad = el; }
    });
    if (firstBad) firstBad.focus();
    return all;
  }
  $$('input, textarea, select').forEach((el) => {
    const recheck = () => {
      if (el.getAttribute('aria-invalid') === 'true' && el.dataset.rule) {
        check(el, document.getElementById(el.getAttribute('aria-describedby')), el.dataset.rule);
      }
    };
    el.addEventListener('blur', recheck);
    el.addEventListener('input', recheck);
  });

  /* ---------- رویدادها ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const el = (sel) => t.closest(sel);

    let node;
    if ((node = el('[data-add]'))) {
      const id = node.dataset.add;
      const qty = node.hasAttribute('data-with-qty') ? pdpQty : 1;
      addToCart(id, qty);
      return;
    }
    if ((node = el('[data-quick]'))) { openQuick(node.dataset.quick); return; }
    if ((node = el('[data-wish]'))) { toggleWish(node.dataset.wish); return; }
    if ((node = el('[data-pdp-qty]'))) {
      const p = byId(pdpId);
      const max = p ? p.stock : 1;
      pdpQty = clamp(pdpQty + Number(node.dataset.pdpQty), 1, Math.max(1, max));
      const out = $('#pdpQtyVal');
      if (out) out.textContent = fa(pdpQty);
      $$('[data-pdp-qty]').forEach((b) => {
        const d = Number(b.dataset.pdpQty);
        b.disabled = (d < 0 && pdpQty <= 1) || (d > 0 && pdpQty >= max);
      });
      return;
    }
    if ((node = el('[data-cart-qty]'))) {
      const id = node.dataset.cartQty;
      const line = state.cart.find((l) => l.id === id);
      if (line) setQty(id, line.qty + Number(node.dataset.delta));
      return;
    }
    if ((node = el('[data-cart-remove]'))) { removeLine(node.dataset.cartRemove); return; }
    if ((node = el('[data-checkout]'))) {
      dlgCart.close();
      openDialog(dlgCheckout);
      return;
    }
    if ((node = el('[data-visit]'))) { openDialog(dlgVisit); return; }
    if ((node = el('[data-chip]'))) { clearChip(node.dataset.chip); return; }
    if ((node = el('[data-close]'))) { node.closest('dialog').close(); return; }
    if ((node = el('[data-close-link]'))) { const d = node.closest('dialog'); if (d) d.close(); return; }
    if ((node = el('[data-go]'))) { hideSuggest(); sInput.value = ''; location.hash = `#/product/${node.dataset.go}`; return; }
    if ((node = el('[data-all]'))) { state.q = sInput.value.trim(); hideSuggest(); go('#/shop'); return; }
    if ((node = el('[data-goto]'))) {
      e.preventDefault();
      const target = node.dataset.goto;
      if (parseHash().path === '/') {
        const sec = document.getElementById(target);
        if (sec) sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      } else {
        state.pendingScroll = target;
        go('#/');
      }
      return;
    }
    if (el('#btnCart') || el('[data-bnav="cart"]')) { openCart(); return; }
    if (el('#btnSearchM')) {
      const f = sForm;
      const open = !f.classList.contains('is-open');
      f.classList.toggle('is-open', open);
      el('#btnSearchM').setAttribute('aria-expanded', String(open));
      if (open) sInput.focus();
      return;
    }
    if (el('#testiPrev')) { state.testi = (state.testi + TESTIMONIALS.length - 1) % TESTIMONIALS.length; renderTesti(); return; }
    if (el('#testiNext')) { state.testi = (state.testi + 1) % TESTIMONIALS.length; renderTesti(); return; }
    if (el('#fReset') || el('#emptyReset')) { resetFilters(); return; }
    if (el('#filterToggle')) {
      const btn = $('#filterToggle');
      const panel = $('#filters');
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
      return;
    }
    // کلیک روی پس‌زمینه‌ی دیالوگ = بستن
    if (t.tagName === 'DIALOG' && t.open) t.close();
  });

  // فیلترها
  $('#fCats').addEventListener('change', (e) => { if (e.target.name === 'cat') { state.cat = e.target.value; renderShop(); } });
  $('#fEras').addEventListener('change', (e) => {
    const v = e.target.value;
    if (e.target.checked) state.eras.add(v); else state.eras.delete(v);
    renderShop();
  });
  $('#fMats').addEventListener('change', (e) => {
    const v = e.target.value;
    if (e.target.checked) state.mats.add(v); else state.mats.delete(v);
    renderShop();
  });
  $('#fPrice').addEventListener('input', (e) => { state.maxPrice = Number(e.target.value); renderShop(); });
  $('#fStock').addEventListener('change', (e) => { state.inStock = e.target.checked; renderShop(); });
  $('#sortSelect').addEventListener('change', (e) => { state.sort = e.target.value; renderShop(); });
  $('#shopQ').addEventListener('input', (e) => { state.q = e.target.value.trim(); renderShop(); });

  // ارسال فرم ارزیابی
  $('#appraisalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const ok = validate([
      [f.elements.name, 'apName-err', 'name'],
      [f.elements.phone, 'apPhone-err', 'phone'],
      [f.elements.category, 'apCat-err', 'required'],
      [f.elements.description, 'apDesc-err', 'text20'],
    ]);
    if (!ok) return;
    toast('درخواست ارزیابی ثبت شد (نمونه). کارشناس ما در بازه‌ی کاری تماس می‌گیرد.');
    f.reset();
    $$('.err', f).forEach((x) => { x.textContent = ''; });
    $$('[aria-invalid]', f).forEach((x) => x.removeAttribute('aria-invalid'));
  });

  $('#visitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const ok = validate([
      [$('#vName'), 'vName-err', 'name'],
      [$('#vPhone'), 'vPhone-err', 'phone'],
      [$('#vDate'), 'vDate-err', 'required'],
    ]);
    if (!ok) return;
    toast('درخواست بازدید ثبت شد (نمونه). تأیید از طریق پیامک خواهد آمد.');
    f.reset();
    dlgVisit.close();
  });

  $('#checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const ok = validate([
      [f.elements.name, 'coName-err', 'name'],
      [f.elements.phone, 'coPhone-err', 'phone'],
      [f.elements.address, 'coAddr-err', 'text10'],
      [f.elements.postal, 'coPost-err', 'postal'],
    ]);
    if (!ok) return;
    const code = `IK-${fa(Math.floor(10000 + Math.random() * 89999))}`;
    state.cart = [];
    saveCart();
    f.reset();
    dlgCheckout.close();
    toast(`سفارش نمونه ثبت شد. کد پیگیری: ${code}`);
  });

  // دیالوگ‌ها: بستن با Escape همان‌طور که مرورگر انجام می‌دهد؛ فوکوس به فعال‌کننده برگردد
  let lastFocus = null;
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('dialog[open]') && e.target !== document.body) lastFocus = e.target;
  });
  [dlgCart, dlgQuick, dlgCheckout, dlgVisit].forEach((d) => {
    d.addEventListener('close', () => { if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true }); });
  });

  /* ---------- نظرات ---------- */
  function renderTesti() {
    const t = TESTIMONIALS[state.testi];
    const stage = $('#testiStage');
    stage.innerHTML = `<p class="quote-text quote-fade">«${esc(t.quote)}»</p><p class="quote-who">${esc(t.who)}</p>`;
    $('#testiIndex').textContent = `${fa(state.testi + 1)} / ${fa(TESTIMONIALS.length)}`;
  }

  /* ---------- بخش‌های خانه ---------- */
  function renderHomeStatic() {
    $('#factCount').textContent = fa(PRODUCTS.length);
    const marqueeItems = ['میناکاری', 'خاتم‌کاری', 'برنج حکاکی', 'کاشی کاشان', 'چینی آبی‌وسفید', 'عکس قاجاری', 'ساعت جیبی نقره', 'مس منبت'];
    const run = marqueeItems.map((t) => `<span>${esc(t)}</span>`).join('');
    $('#marqueeTrack').innerHTML = run + run;
    $('#marqueeTrack').setAttribute('aria-hidden', 'true');

    $('#featGrid').innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map(cardHTML).join('');

    const first = {};
    PRODUCTS.forEach((p) => { if (!first[p.category]) first[p.category] = p; });
    $('#catIndex').innerHTML = CATEGORIES.map((c, i) => {
      const n = PRODUCTS.filter((p) => p.category === c.id).length;
      const img = (first[c.id] || PRODUCTS[0]).image;
      return `
        <li>
          <a href="#/shop?cat=${c.id}" data-cat-img="${img}">
            <span class="cat-no">${fa(i + 1).padStart(2, '۰')}</span>
            <span class="cat-name">${esc(c.name)}<span class="cat-blurb">${esc(c.blurb)}</span></span>
            <span class="cat-count">${fa(n)} شیء</span>
          </a>
        </li>`;
    }).join('');
    const preview = $('#catPreview');
    const swapTo = (src) => {
      if (preview.getAttribute('src') === src) return;
      preview.classList.add('swap');
      setTimeout(() => { preview.src = src; preview.classList.remove('swap'); }, reduced ? 0 : 180);
    };
    $$('[data-cat-img]').forEach((a) => {
      a.addEventListener('mouseenter', () => swapTo(a.dataset.catImg));
      a.addEventListener('focus', () => swapTo(a.dataset.catImg));
    });

    $('#apCat').insertAdjacentHTML('beforeend', CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join(''));
    renderTesti();
  }

  /* ---------- حرکت: ریوایل و پارالاکس ---------- */
  let io = null;
  function observeReveal(root = document) {
    const items = $$('[data-reveal]:not(.is-in)', root);
    if (!items.length) return;
    if (reduced || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return; }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    }
    items.forEach((el) => io.observe(el));
  }

  let ticking = false;
  function onScroll() {
    if (reduced || state.view !== 'home') return;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const fig = $('[data-parallax]');
      if (fig) {
        const y = clamp(window.scrollY * 0.06, -28, 28);
        fig.style.setProperty('--py', `${y.toFixed(1)}px`);
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- تم و سئو ---------- */
  function applyTheme() {
    const r = document.documentElement.style;
    r.setProperty('--color-primary', SITE.theme.primary);
    r.setProperty('--color-secondary', SITE.theme.secondary);
    r.setProperty('--color-accent', SITE.theme.accent);
    r.setProperty('--color-background', SITE.theme.background);
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', SITE.theme.background);
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', SITE.seo.description);
    document.title = SITE.seo.title;
  }

  /* ---------- راه‌اندازی ---------- */
  function init() {
    document.documentElement.classList.replace('no-js', 'js');
    applyTheme();
    renderHomeStatic();
    buildFilters();
    initTimelines();
    renderCounts();
    refreshWishButtons();
    window.addEventListener('hashchange', route);
    route();
    observeReveal(document);
  }

  init();
})();
