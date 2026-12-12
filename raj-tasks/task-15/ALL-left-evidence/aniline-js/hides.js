/* ==========================================================================
   HIDES — hide library: filtering, sorting, product cards, quick view,
   comparison set and wishlist. Pure front-end state, no backend.
   ========================================================================== */
window.HIDES = (() => {
  const { $, $$, toFa, money, faNum, esc, toast, mountImage, store, debounce } = UI;
  const DATA = window.ANILINE;
  const LQIP = window.RAJ_LQIP || {};

  const state = {
    q: '', sort: 'score', view: 'grid',
    family: 'all', tanning: 'all', origin: 'all', use: 'all'
  };
  let wish = new Set(store.get('wish', []));
  let cmp = store.get('cmp', []).slice(0, 3);

  const pack = DATA.swatchPack;
  const all = [...DATA.hides, pack];

  const byId = id => all.find(h => h.id === id);
  const imgFor = h => h.isPack ? 'assets/img/hero.webp' : `assets/img/hides/${h.tex}.webp`;
  const lqipFor = h => (LQIP[h.isPack ? 'hero' : h.tex] || {}).lqip || '';
  const priceLine = h => h.isPack ? money(h.price) + ' / پک' : money(h.price) + ' / فوت مربع';

  /* ======================================================== facets ====== */
  function chip(label, key, group, active) {
    return `<button class="chip" data-facet="${group}" data-key="${esc(key)}" aria-pressed="${active}">${esc(label)}</button>`;
  }

  function buildFacets() {
    const groups = { family: 'facet-family', tanning: 'facet-tanning', origin: 'facet-origin', use: 'facet-use' };
    Object.entries(groups).forEach(([group, id]) => {
      const host = document.getElementById(id);
      if (!host) return;
      host.innerHTML = DATA.FACETS[group].map(f =>
        chip(f.fa, f.key, group, state[group] === f.key)).join('');
    });
  }

  /* ====================================================== filtering ===== */
  function match(h) {
    if (state.family !== 'all') {
      if (h.isPack) { if (state.family !== 'all') return false; }
      else if (h.animalKey !== state.family) return false;
    }
    if (state.tanning !== 'all' && h.tanningKey !== state.tanning) return false;
    if (state.origin !== 'all' && h.originKey !== state.origin) return false;
    if (state.use !== 'all' && !(h.usesKey || []).includes(state.use)) return false;
    if (state.q) {
      const q = state.q.trim();
      const hay = [h.name, h.latin, h.animal, h.origin, h.tanning, h.usesFa, h.grain, h.desc, ...(h.badges || [])].join(' ');
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function sorted(list) {
    const s = [...list];
    const key = {
      score: (a, b) => b.score - a.score,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      'thick-desc': (a, b) => b.thicknessMm - a.thicknessMm,
      'thick-asc': (a, b) => a.thicknessMm - b.thicknessMm,
      rating: (a, b) => b.rating - a.rating
    }[state.sort];
    return s.sort(key);
  }

  /* ========================================================== card ====== */
  const ICON = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.4 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" stroke-linejoin="round"/></svg>',
    cmp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 8h7M8.5 5v6M19 16h-7M15.5 13v6" stroke-linecap="round"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2.6 12S6 6.6 12 6.6 21.4 12 21.4 12 18 17.4 12 17.4 2.6 12 2.6 12Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 6v12M6 12h12" stroke-linecap="round"/></svg>'
  };

  function cardHTML(h) {
    const rating = `<span title="امتیاز کاربران">★ ${toFa(h.rating)}</span>`;
    return `
    <article class="hcard" data-id="${h.id}">
      <div class="hcard__media">
        <span class="hcard__ph" style="background-image:url('${lqipFor(h)}')" aria-hidden="true"></span>
        <div class="hcard__badges">
          ${h.tier === 'exotic' ? '<span class="tag tag--exotic">کمیاب</span>' : ''}
          ${h.oldPrice ? `<span class="tag tag--ochre">${toFa(Math.round((1 - h.price / h.oldPrice) * 100))}٪ تخفیف</span>` : ''}
          ${h.isPack ? '<span class="tag tag--ochre">شروع بی‌ریسک</span>' : ''}
          ${!h.isPack && h.stock <= 8 ? `<span class="tag">تنها ${toFa(h.stock)} فوت در انبار</span>` : ''}
        </div>
        <div class="hcard__acts">
          <button class="hcard__act" data-wish="${h.id}" aria-pressed="${wish.has(h.id)}" aria-label="افزودن ${esc(h.name)} به علاقه‌مندی‌ها">${ICON.heart}</button>
          <button class="hcard__act" data-cmp="${h.id}" aria-pressed="${cmp.includes(h.id)}" aria-label="افزودن ${esc(h.name)} به مقایسه">${ICON.cmp}</button>
          <button class="hcard__act" data-qv="${h.id}" aria-label="نمای سریع ${esc(h.name)}">${ICON.eye}</button>
        </div>
      </div>

      <div class="hcard__body">
        <p class="hcard__latin en">${esc(h.latin)}<i aria-hidden="true"></i><span>${h.id}</span></p>
        <h3><button class="hcard__t" data-qv="${h.id}">${esc(h.name)}</button></h3>
        <p class="hcard__desc">${esc(h.desc)}</p>
        <ul class="hcard__specs">
          ${h.isPack ? '<li>۸ نمونه‌ی ۱۰×۱۰</li><li>ارسال رایگان</li>' : `
            <li>${toFa(h.thicknessMm)} mm</li>
            <li>${esc(h.tanning)}</li>
            <li>${esc(h.origin.split('،')[0])}</li>
            <li>کشش ${esc(h.stretch)}</li>`}
          <li>${rating}</li>
        </ul>
        <div class="hcard__colors" aria-label="رنگ‌های موجود">
          ${h.colors.slice(0, 4).map(c => `<i style="background:${c.hex}" title="${esc(c.fa)}"></i>`).join('')}
          ${h.isPack ? '<span class="dim" style="font-size:.68rem">همه‌ی رنگ‌ها</span>' : ''}
        </div>
        <div class="hcard__foot">
          <div class="price">
            <b>${money(h.price)}</b>
            <small>${h.isPack ? 'برای هشت نمونه' : 'هر فوت مربع'}
              ${h.oldPrice ? ` · <del>${faNum(h.oldPrice)}</del>` : ''}</small>
          </div>
          <button class="btn btn--primary btn--sm hcard__add" data-add="${h.id}">${ICON.plus} افزودن</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const grid = $('#hide-grid');
    const list = sorted(all.filter(match));
    grid.classList.toggle('is-list', state.view === 'list');
    grid.innerHTML = list.map(cardHTML).join('');
    // image mounting: placeholders first, then real pixels
    $$('.hcard', grid).forEach(card => {
      const h = byId(card.dataset.id);
      const media = $('.hcard__media', card);
      mountImage(media, imgFor(h), `${h.isPack ? 'پک نمونه‌ی هشت بافت چرم' : 'پوست ' + h.name + ' — ' + h.grain}`,
        { width: 760, height: 760 });
    });
    $('#hide-count').innerHTML = list.length
      ? `<b>${toFa(list.length)}</b> پوست در نمایش · میانگین امتیاز بافت ${toFa((list.reduce((s, h) => s + h.score, 0) / list.length / 20).toFixed(1))} از ۵`
      : '';
    $('#hide-empty').hidden = list.length > 0;
    $('#btn-reset-filters').hidden = !isFiltered();
    renderCrumbs();
    UI.initReveal(grid);
    syncButtons();
  }

  const isFiltered = () => state.q || ['family', 'tanning', 'origin', 'use'].some(k => state[k] !== 'all');

  /* مسیر صفحه: هرچه فیلتر فعال باشد، به مسیر اضافه می‌شود و با کلیک پاک می‌شود */
  function renderCrumbs() {
    const host = $('#crumbs');
    if (!host) return;
    const parts = [
      { fa: 'خانه', href: '#top', facet: null, key: null },
      { fa: 'کتابخانه‌ی پوست‌ها', href: '#hides', facet: null, key: null }
    ];
    const labels = { family: 'حیوان', tanning: 'دباغی', origin: 'خاستگاه', use: 'کاربرد' };
    ['family', 'tanning', 'origin', 'use'].forEach(g => {
      if (state[g] === 'all') return;
      const f = DATA.FACETS[g].find(x => x.key === state[g]);
      if (f) parts.push({ fa: `${labels[g]}: ${f.fa}`, href: null, facet: g, key: state[g] });
    });
    if (state.q) parts.push({ fa: `جست‌وجو: ${state.q}`, href: null, facet: 'q', key: state.q });
    host.innerHTML = parts.map((p, i) => {
      const sep = i ? '<span class="crumbs__sep" aria-hidden="true">/</span>' : '';
      const last = i === parts.length - 1;
      const label = last ? `<span aria-current="page">${esc(p.fa)}</span>` : `<a href="${p.href || '#hides'}">${esc(p.fa)}</a>`;
      return p.facet
        ? `${sep}<button class="crumbs__x" data-crumb="${p.facet}" aria-label="حذف فیلتر ${esc(p.fa)}">${esc(p.fa)} <i aria-hidden="true">×</i></button>`
        : `${sep}${label}`;
    }).join('');
  }

  function syncButtons() {
    $$('[data-facet]').forEach(b => {
      b.setAttribute('aria-pressed', String(state[b.dataset.facet] === b.dataset.key));
    });
    $$('[data-wish]').forEach(b => b.setAttribute('aria-pressed', String(wish.has(b.dataset.wish))));
    $$('[data-cmp]').forEach(b => b.setAttribute('aria-pressed', String(cmp.includes(b.dataset.cmp))));
  }

  /* ====================================================== quick view ==== */
  let qvTab = 'specs';
  function quickView(id) {
    const h = byId(id);
    if (!h) return;
    const body = $('#qv-body');
    body.innerHTML = `
      <div class="qv">
        <div class="qv__media">
          <span class="hcard__ph" style="background-image:url('${lqipFor(h)}')" aria-hidden="true"></span>
          <img src="${imgFor(h)}" width="760" height="760" alt="${esc(h.name)}">
        </div>
        <div>
          <p class="hcard__latin en">${esc(h.latin)}<i aria-hidden="true"></i><span>${h.id}</span></p>
          <h3 id="qv-head" style="font-size:1.45rem;margin-block:.6rem .4rem">${esc(h.name)}</h3>
          <p class="dim" style="font-size:.9rem">★ ${toFa(h.rating)} از ${toFa(h.reviews)} نظر · ${esc(h.usesFa)}</p>

          <dl class="qv__specs">
            <div><dt>حیوان</dt><dd>${esc(h.animal)}</dd></div>
            <div><dt>خاستگاه</dt><dd>${esc(h.origin)}</dd></div>
            <div><dt>دباغی</dt><dd>${esc(h.tanning)}</dd></div>
            ${h.isPack ? `
              <div><dt>محتوا</dt><dd>هشت نمونه‌ی ۱۰×۱۰ سانتی‌متری از همه‌ی پوست‌ها</dd></div>
              <div><dt>ارسال</dt><dd>رایگان؛ هزینه با اولین سفارش تسویه می‌شود</dd></div>` : `
              <div><dt>ضخامت</dt><dd>${toFa(h.thicknessMm)} میلی‌متر</dd></div>
              <div><dt>کشش</dt><dd>${esc(h.stretch)}</dd></div>
              <div><dt>بافت</dt><dd>${esc(h.grain)}</dd></div>
              <div><dt>پرداخت</dt><dd>${esc(h.finish)} · قابلیت پولیش لبه: ${esc(h.burnish)}</dd></div>
              <div><dt>میانگین مساحت</dt><dd>${toFa(h.avgSqft)} فوت مربع در هر پوست</dd></div>
              <div><dt>موجودی</dt><dd>${toFa(h.stock)} فوت مربع</dd></div>`}
            <div><dt>امتیاز بافت</dt><dd>${toFa(h.score)} از ۱۰۰ <span class="dim">(بافت، دوام، پتینه‌پذیری)</span></dd></div>
          </dl>

          <div class="tabs" role="tablist" aria-label="جزئیات پوست">
            <button role="tab" aria-selected="${qvTab === 'specs'}" data-qvtab="specs">توضیحات</button>
            <button role="tab" aria-selected="${qvTab === 'care'}" data-qvtab="care">نگهداری</button>
            <button role="tab" aria-selected="${qvTab === 'colors'}" data-qvtab="colors">رنگ‌ها</button>
          </div>
          <div id="qv-tabbody" style="min-height:5.5rem">
            ${qvTab === 'specs' ? `<p style="font-size:.92rem">${esc(h.desc)} کاربرد پیشنهادی: ${esc(h.usesFa)}.</p>` :
              qvTab === 'care' ? `<p style="font-size:.92rem">${esc(h.care)}</p>` :
              `<ul class="inline-list" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));display:grid">
                 ${h.colors.map(c => `<li style="display:flex;align-items:center;gap:.5rem;color:inherit">
                   <i style="width:18px;height:18px;border-radius:50%;background:${c.hex};border:1px solid rgba(0,0,0,.4);flex:none"></i>${esc(c.fa)}</li>`).join('')}
               </ul>`}
          </div>

          ${relatedHTML(h)}

          <div class="qv__foot" style="margin-block-start:1.2rem">
            <div class="price">
              <b>${money(h.price)}</b>
              <small>${h.isPack ? 'پک نمونه' : 'هر فوت مربع'}</small>
            </div>
            <button class="btn btn--primary" data-add="${h.id}">${ICON.plus} افزودن به سبد</button>
            <button class="btn btn--ghost" data-stage="${h.id}">دیدن در استودیوی بافت</button>
          </div>
        </div>
      </div>`;
    UI.open('qv-modal', { focus: '#qv-head' });
  }

  /* ------------------------------------------------- پوست‌های مرتبط ---- */
  function relatedHTML(h) {
    if (h.isPack) {
      const top3 = [...DATA.hides].sort((a, b) => b.score - a.score).slice(0, 3);
      return `
        <p class="dim" style="font-size:.72rem;margin-block-start:1.2rem">این پک شامل هر هشت بافت است — از جمله:</p>
        <div class="related">
          ${top3.map(x => `<button class="related__i" data-qv="${x.id}">
            <span class="related__im" style="background-image:url('${imgFor(x)}')" role="img" aria-label="${esc(x.name)}"></span>
            <b>${esc(x.name)}</b>
            <span>${esc(x.grain.split('،')[0])} · یک نمونه‌ی ۱۰×۱۰</span>
          </button>`).join('')}
        </div>`;
    }
    const rel = all.filter(x => !x.isPack && x.id !== h.id)
      .map(x => ({ x, s: (x.animalKey === h.animalKey ? 60 : 0) +
                        (x.usesKey || []).some(u => (h.usesKey || []).includes(u) ? 30 : 0) +
                        (x.tanningKey === h.tanningKey ? 12 : 0) + x.rating * 4 }))
      .sort((a, b) => b.s - a.s).slice(0, 3).map(r => r.x);
    return `
      <p class="dim" style="font-size:.72rem;margin-block-start:1.2rem">پوست‌های مرتبط — انتخاب‌های هم‌کاربرد یا هم‌خانواده</p>
      <div class="related">
        ${rel.map(x => `<button class="related__i" data-qv="${x.id}">
          <span class="related__im" style="background-image:url('${imgFor(x)}')" role="img" aria-label="${esc(x.name)}"></span>
          <b>${esc(x.name)}</b>
          <span>${esc(x.grain.split('،')[0])} · ${money(x.price)}</span>
        </button>`).join('')}
      </div>`;
  }

  /* ======================================================== compare ===== */
  const CMP_ROWS = [
    { k: 'حیوان', f: h => esc(h.animal) },
    { k: 'خاستگاه', f: h => esc(h.origin) },
    { k: 'دباغی', f: h => esc(h.tanning) },
    { k: 'ضخامت', f: h => h.isPack ? '—' : toFa(h.thicknessMm) + ' mm', best: h => h.thicknessMm },
    { k: 'کشش', f: h => esc(h.stretch) },
    { k: 'بافت سطح', f: h => esc(h.grain) },
    { k: 'پرداخت', f: h => esc(h.finish) },
    { k: 'امتیاز بافت', f: h => toFa(h.score) + ' / ۱۰۰', best: h => h.score },
    { k: 'میانگین مساحت', f: h => h.isPack ? '—' : toFa(h.avgSqft) + ' فوت مربع', best: h => h.avgSqft },
    { k: 'کاربرد پیشنهادی', f: h => esc(h.usesFa) },
    { k: 'قیمت هر فوت مربع', f: h => h.isPack ? money(h.price) + ' (پک)' : money(h.price), best: h => -h.price }
  ];

  function toggleCmp(id) {
    const i = cmp.indexOf(id);
    if (i > -1) cmp.splice(i, 1);
    else {
      if (cmp.length >= 3) { toast('برای مقایسه‌ی دقیق‌تر، بیش از سه پوست ممکن نیست. یکی را بردارید.', 'err'); return; }
      cmp.push(id);
      toast('به مقایسه اضافه شد: ' + byId(id).name);
    }
    store.set('cmp', cmp);
    syncButtons(); paintTray();
    if (UI.isOpen('cmp-drawer')) openCompare();
  }

  function paintTray() {
    const tray = $('#cmp-tray');
    $('#tray-n').textContent = toFa(cmp.length);
    $('#tray-thumbs').innerHTML = cmp.map(id => {
      const h = byId(id);
      return `<span class="tray__thumb" style="background-image:url('${lqipFor(h)}')">
        <button data-cmp="${id}" aria-label="حذف ${esc(h.name)} از مقایسه">×</button></span>`;
    }).join('');
    const on = cmp.length > 0;
    tray.classList.toggle('is-on', on);
    tray.setAttribute('aria-hidden', String(!on));
    const mb = $('#mbar-cmp-n');
    if (mb) { mb.textContent = toFa(cmp.length); mb.hidden = !on; }
    syncButtons();
  }

  function openCompare() {
    const body = $('#cmp-body');
    const items = cmp.map(byId).filter(Boolean);
    if (items.length < 2) {
      body.innerHTML = `<div class="empty">
        <h3>برای مقایسه حداقل دو پوست لازم است</h3>
        <p>از کتابخانه‌ی پوست‌ها، نشان مقایسه روی کارت‌ها را بزنید (تا سه پوست). ما ضخامت، کشش، بافت، امتیاز و قیمت را کنار هم می‌گذاریم.</p>
        <button class="btn btn--primary" data-close-sheet>بازگشت به کتابخانه</button>
      </div>`;
      return UI.open('cmp-drawer');
    }
    const bestOf = row => row.best ? items.reduce((a, b) => row.best(a) >= row.best(b) ? a : b).id : null;
    body.innerHTML = `
      <div style="overflow:auto">
        <table class="cmp-table">
          <thead>
            <tr>
              <th scope="col"><span class="en">Compare</span></th>
              ${items.map(h => `<th scope="col">
                <div class="cmp-hide">
                  <span class="cmp-hide__im" style="background-image:url('${imgFor(h)}')" role="img" aria-label="${esc(h.name)}"></span>
                  <b>${esc(h.name)}</b>
                  <button class="btn btn--primary btn--sm" data-add="${h.id}">افزودن به سبد</button>
                  <button class="btn btn--ghost btn--sm" data-qv="${h.id}">نمای سریع</button>
                </div>
              </th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${CMP_ROWS.map(row => {
              const bestId = bestOf(row);
              return `<tr>
                <th scope="row">${row.k}</th>
                ${items.map(h => `<td class="${h.id === bestId ? 'best' : ''}">${row.f(h)}${h.id === bestId ? ' ✓' : ''}</td>`).join('')}
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <p class="cta__note" style="margin-block-start:1rem">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 8.5v4M12 16h.01" stroke-linecap="round"/><circle cx="12" cy="12" r="8.2"/></svg>
        نشانه‌ی ✓ روی بهترین مقدار هر ردیف است، نه لزوماً انتخاب درست برای پروژه‌ی شما.
      </p>`;
    UI.open('cmp-drawer', { focus: '#cmp-title' });
  }

  /* ======================================================= wishlist ===== */
  function toggleWish(id) {
    if (wish.has(id)) { wish.delete(id); toast('از علاقه‌مندی‌ها حذف شد.'); }
    else { wish.add(id); toast('در علاقه‌مندی‌ها ذخیره شد.'); }
    store.set('wish', [...wish]);
    paintWishCount(); syncButtons();
    if (UI.isOpen('wish-drawer')) openWish();
  }

  function paintWishCount() {
    const c = $('#wish-count');
    c.textContent = toFa(wish.size);
    c.classList.toggle('is-on', wish.size > 0);
  }

  function openWish() {
    const body = $('#wish-body');
    const items = [...wish].map(byId).filter(Boolean);
    if (!items.length) {
      body.innerHTML = `<div class="empty">
        <h3>فهرست علاقه‌مندی خالی است</h3>
        <p>روی کارت هر پوست، نشان قلب را بزنید تا این‌جا نگه داشته شود و بعداً مقایسه یا سفارش کنید.</p>
        <button class="btn btn--primary" data-close-sheet>رفتن به کتابخانه</button>
      </div>`;
      return UI.open('wish-drawer');
    }
    body.innerHTML = items.map(h => `
      <div class="cart-line">
        <span class="cart-line__im" style="background-image:url('${imgFor(h)}')" role="img" aria-label="${esc(h.name)}"></span>
        <div>
          <h4>${esc(h.name)}</h4>
          <p class="meta">${esc(h.latin)} · ${priceLine(h)}</p>
          <button class="btn btn--ghost btn--sm" style="margin-block-start:.5rem" data-add="${h.id}">افزودن به سبد</button>
        </div>
        <div class="cart-line__end">
          <b>${money(h.isPack ? h.price : h.price * h.avgSqft)}</b>
          <button class="rm" data-wish="${h.id}">حذف</button>
        </div>
      </div>`).join('');
    UI.open('wish-drawer');
  }

  /* ================================================ stage connection ==== */
  function toStage(id) {
    const h = byId(id);
    if (!h || !window.GRAIN_STUDIO) return;
    UI.close('qv-modal');
    UI.closeTop();
    GRAIN_STUDIO.set({
      slug: h.slug, name: h.name,
      spec: h.isPack ? 'هشت بافت در یک نگاه' : `${toFa(h.thicknessMm)} میلی‌متر · ${h.origin}`,
      tint: h.tint, tex: h.tex, mosaic: h.isPack
    }, { keepView: true });
    const strip = document.getElementById('stage-strip');
    strip?.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.slug === h.slug)));
    document.getElementById('top')?.scrollIntoView({ behavior: UI.REDUCE ? 'auto' : 'smooth', block: 'start' });
    toast('بافت «' + h.name + '» در استودیو بارگذاری شد.');
  }

  /* ======================================================= wiring ======= */
  function bind() {
    document.addEventListener('click', ev => {
      const t = ev.target.closest('[data-facet],[data-wish],[data-cmp],[data-qv],[data-add],[data-qvtab],[data-stage],[data-add-pack],[data-crumb]');
      if (!t) return;

      if (t.dataset.crumb) {
        if (t.dataset.crumb === 'q') { state.q = ''; const i = $('#hide-search'); if (i) i.value = ''; }
        else state[t.dataset.crumb] = 'all';
        render();
        return;
      }

      if (t.dataset.facet) {
        state[t.dataset.facet] = state[t.dataset.facet] === t.dataset.key ? 'all' : t.dataset.key;
        render();
        return;
      }
      if (t.dataset.wish) { toggleWish(t.dataset.wish); return; }
      if (t.dataset.cmp) { toggleCmp(t.dataset.cmp); return; }
      if (t.dataset.qv) { quickView(t.dataset.qv); return; }
      if (t.dataset.qvtab) {
        qvTab = t.dataset.qvtab;
        $$('[data-qvtab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.qvtab === qvTab)));
        const h = byId($('#qv-body').querySelector('[data-add]')?.dataset.add);
        if (h) {
          $('#qv-tabbody').innerHTML = qvTab === 'specs'
            ? `<p style="font-size:.92rem">${esc(h.desc)} کاربرد پیشنهادی: ${esc(h.usesFa)}.</p>`
            : qvTab === 'care'
              ? `<p style="font-size:.92rem">${esc(h.care)}</p>`
              : `<ul style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.5rem">
                   ${h.colors.map(c => `<li style="display:flex;align-items:center;gap:.5rem">
                     <i style="width:18px;height:18px;border-radius:50%;background:${c.hex};border:1px solid rgba(0,0,0,.4);flex:none"></i>${esc(c.fa)}</li>`).join('')}
                 </ul>`;
        }
        return;
      }
      if (t.dataset.stage) { toStage(t.dataset.stage); return; }
      if (t.dataset.add) { window.CART?.add(t.dataset.add, 1); return; }
      if (t.dataset.addPack !== undefined) { window.CART?.add('H-00', 1); return; }
    });

    $('#btn-open-cmp')?.addEventListener('click', openCompare);
    $('#btn-clear-cmp')?.addEventListener('click', () => {
      cmp = []; store.set('cmp', cmp); paintTray(); syncButtons(); toast('مقایسه پاک شد.');
    });
    $('#mbar-cmp')?.addEventListener('click', () => cmp.length ? openCompare() : toast('اول دو پوست را برای مقایسه انتخاب کنید.', 'err'));

    $('#hide-sort')?.addEventListener('change', e => { state.sort = e.target.value; render(); });
    const onSearch = debounce(v => { state.q = v; render(); }, 180);
    $('#hide-search')?.addEventListener('input', e => onSearch(UI.toEn(e.target.value)));
    $('#view-grid')?.addEventListener('click', () => setView('grid'));
    $('#view-list')?.addEventListener('click', () => setView('list'));
    const reset = () => {
      state.q = ''; state.family = 'all'; state.tanning = 'all'; state.origin = 'all'; state.use = 'all';
      const inp = $('#hide-search'); if (inp) inp.value = '';
      render();
    };
    $('#btn-reset-filters')?.addEventListener('click', reset);
    $('#btn-reset-empty')?.addEventListener('click', reset);
  }

  function setView(v) {
    state.view = v;
    $('#view-grid').setAttribute('aria-pressed', String(v === 'grid'));
    $('#view-list').setAttribute('aria-pressed', String(v === 'list'));
    render();
  }

  function init() {
    buildFacets();
    bind();
    render();
    paintTray();
    paintWishCount();
  }

  return { init, render, quickView, openCompare, openWish, byId, imgFor, lqipFor, priceLine,
           get wish() { return [...wish]; } };
})();
