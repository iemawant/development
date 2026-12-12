/* ==========================================================================
   APP — chrome, advisor, made-to-order, cart, search, forms, chrome motion.
   ========================================================================== */
(() => {
  const { $, $$, toFa, toEn, money, faNum, esc, toast, open, close, closeTop, isOpen, debounce,
          clamp, store, initReveal, initCounters, REDUCE } = UI;
  const DATA = window.ANILINE;
  const SITE = window.SITE;

  /* =========================================================== CART ===== */
  const CART = (() => {
    let lines = store.get('cart', []);   // { id, qty, mode:'whole'|'cut', sqft }
    let code = null;

    const byId = id => DATA.hides.concat(DATA.swatchPack).find(h => h.id === id);
    const unitPrice = l => {
      const h = byId(l.id);
      if (!h) return 0;
      if (h.isPack) return h.price;
      const sqft = l.mode === 'cut' ? clamp(l.sqft || 4, 4, h.avgSqft) : h.avgSqft;
      return h.price * sqft;
    };
    const lineTotal = l => unitPrice(l) * l.qty;
    const lineSqft = l => {
      const h = byId(l.id);
      if (!h || h.isPack) return 0;
      return (l.mode === 'cut' ? clamp(l.sqft || 4, 4, h.avgSqft) : h.avgSqft) * l.qty;
    };

    function totals() {
      const sub = lines.reduce((s, l) => s + lineTotal(l), 0);
      const sqft = lines.reduce((s, l) => s + lineSqft(l), 0);
      const discount = code === 'ANILINE10' ? sub * .1 : 0;
      return { sub, sqft, discount, total: sub - discount, freeShip: code === 'FREESHIP' };
    }

    function add(id, qty = 1) {
      const h = byId(id);
      if (!h) return;
      const found = lines.find(l => l.id === id && l.mode === 'whole');
      if (found) found.qty += qty;
      else lines.push({ id, qty, mode: 'whole', sqft: h.isPack ? 0 : h.avgSqft });
      store.set('cart', lines); paintCount(); render(); open('cart-drawer');
      toast('به سبد اضافه شد: ' + h.name);
    }

    function render() {
      const body = $('#cart-body'), foot = $('#cart-foot');
      if (!lines.length) {
        foot.hidden = true;
        body.innerHTML = `<div class="empty">
          <h3>سبد خرید خالی است</h3>
          <p>پوست‌ها به تفکیک فوت مربع فروخته می‌شوند؛ می‌توانید پوست کامل بردارید یا برش سفارشی از ۴ فوت مربع بگیرید.</p>
          <button class="btn btn--primary" data-close-sheet>دیدن کتابخانه‌ی پوست‌ها</button>
        </div>`;
        return;
      }
      foot.hidden = false;
      body.innerHTML = lines.map((l, i) => {
        const h = byId(l.id);
        if (!h) return '';
        const cut = l.mode === 'cut';
        return `<div class="cart-line">
          <span class="cart-line__im" style="background-image:url('${window.HIDES.imgFor(h)}')" role="img" aria-label="${esc(h.name)}"></span>
          <div>
            <h4>${esc(h.name)}</h4>
            <p class="meta">${h.isPack ? 'پک نمونه · ۸ بافت' : money(h.price) + ' هر فوت مربع'}</p>
            ${h.isPack ? '' : `
              <div class="viewtog" style="margin-block-start:.5rem;display:inline-flex" role="group" aria-label="نوع برش">
                <button data-mode="whole" data-i="${i}" aria-pressed="${!cut}" style="font-size:.72rem;padding:.35rem .6rem">پوست کامل</button>
                <button data-mode="cut" data-i="${i}" aria-pressed="${cut}" style="font-size:.72rem;padding:.35rem .6rem">برش سفارشی</button>
              </div>
              ${cut ? `<label class="meta" style="display:flex;align-items:center;gap:.4rem;margin-block-start:.5rem">
                <span>فوت مربع:</span>
                <input class="input" data-sqft="${i}" type="number" min="4" max="${h.avgSqft}" step="1" value="${l.sqft || 4}"
                  style="width:74px;padding:.3rem .5rem;text-align:center">
                <span class="dim">حداقل ۴ · حداکثر ${toFa(h.avgSqft)}</span></label>` : ''}
              <div class="qty">
                <button data-q="-" data-i="${i}" aria-label="کمتر">−</button>
                <input data-qi="${i}" value="${toFa(l.qty)}" inputmode="numeric" aria-label="تعداد">
                <button data-q="+" data-i="${i}" aria-label="بیشتر">+</button>
              </div>`}
          </div>
          <div class="cart-line__end">
            <b>${money(lineTotal(l))}</b>
            <span class="meta">${h.isPack ? toFa(l.qty) + ' پک' : toFa(lineSqft(l)) + ' فوت مربع'}</span>
            <button class="rm" data-rm="${i}">حذف</button>
          </div>
        </div>`;
      }).join('');

      const t = totals();
      $('#cart-sum').innerHTML = `
        <div><span>جمع پوست‌ها (${faNum(t.sqft)} فوت مربع)</span><span>${money(t.sub)}</span></div>
        ${t.discount ? `<div class="ochre"><span>کد ANILINE10 (۱۰٪)</span><span>− ${money(t.discount)}</span></div>` : ''}
        <div><span>ارسال</span><span>${t.freeShip ? 'رایگان با کد شما' : 'پس از تأیید آدرس محاسبه می‌شود'}</span></div>
        <div class="total"><span>مبلغ قابل پرداخت</span><span>${money(t.total)}</span></div>`;
    }

    function paintCount() {
      const n = lines.reduce((s, l) => s + l.qty, 0);
      const c = $('#cart-count');
      c.textContent = toFa(n); c.classList.toggle('is-on', n > 0);
      const mb = $('#mbar-cart-n');
      if (mb) { mb.textContent = toFa(n); mb.hidden = n === 0; }
    }

    function bind() {
      $('#btn-cart')?.addEventListener('click', () => { render(); open('cart-drawer'); });
      $('#mbar-cart')?.addEventListener('click', () => { render(); open('cart-drawer'); });

      $('#cart-body')?.addEventListener('click', ev => {
        const t = ev.target.closest('[data-q],[data-rm],[data-mode]');
        if (!t) return;
        if (t.dataset.rm !== undefined) { lines.splice(+t.dataset.rm, 1); }
        else if (t.dataset.mode) {
          const l = lines[+t.dataset.i];
          const h = byId(l.id);
          l.mode = t.dataset.mode;
          if (l.mode === 'cut') l.sqft = clamp(l.sqft || 4, 4, h.avgSqft);
        } else {
          const l = lines[+t.dataset.i];
          l.qty = clamp(l.qty + (t.dataset.q === '+' ? 1 : -1), 1, 9);
        }
        store.set('cart', lines); paintCount(); render();
      });

      $('#cart-body')?.addEventListener('change', ev => {
        const inp = ev.target.closest('[data-sqft]');
        if (!inp) return;
        const l = lines[+inp.dataset.sqft], h = byId(l.id);
        const v = clamp(Math.round(+toEn(inp.value) || 4), 4, h.avgSqft);
        if (+toEn(inp.value) < 4) toast('حداقل برش سفارشی ۴ فوت مربع است؛ به ۴ فوت گرد شد.', 'err');
        l.sqft = v; store.set('cart', lines); render();
      });

      $('#btn-apply-code')?.addEventListener('click', () => {
        const v = toEn($('#cart-code').value || '').trim().toUpperCase();
        if (v === 'ANILINE10') { code = v; toast('کد تخفیف ۱۰٪ اعمال شد.'); }
        else if (v === 'FREESHIP') { code = v; toast('ارسال رایگان برای این سفارش فعال شد.'); }
        else { code = null; toast('این کد شناخته نشد. برای نمایش، ANILINE10 را امتحان کنید.', 'err'); }
        render();
      });

      $('#btn-checkout')?.addEventListener('click', () => {
        const t = totals();
        if (!lines.length) return;
        if (t.sqft > 0 && t.sqft < 4) { toast('حداقل سفارش برای پوست‌های معمول ۴ فوت مربع است.', 'err'); return; }
        toast('این نسخه‌ی نمایشی است: سفارش ثبت نمی‌شود و پرداختی انجام نخواهد شد.', 'err', 4200);
        setTimeout(() => toast(`برآورد سفارش شما: ${money(t.total)} · ${faNum(t.sqft)} فوت مربع`), 500);
      });
    }

    return { init() { bind(); paintCount(); render(); }, add, render, totals, get lines() { return lines; } };
  })();
  window.CART = CART;

  /* ================================================== ADVISOR (3 steps) = */
  const ADVISOR = (() => {
    const Q = [
      {
        key: 'use', title: 'این چرم برای چه کاری لازم است؟',
        hint: 'کاربرد، اول تعیین‌کننده‌ی ضخامت و کشش است.',
        opts: [
          { k: 'bag', fa: 'کیف دستی و کوله' }, { k: 'shoe', fa: 'کفش' },
          { k: 'apparel', fa: 'پوشاک و دستکش' }, { k: 'saddlery', fa: 'کمربند، تسمه و زین' },
          { k: 'upholstery', fa: 'روکش و مبلمان' }, { k: 'small', fa: 'لوازم کوچک' }
        ]
      },
      {
        key: 'condition', title: 'کدام ویژگی برایتان مهم‌تر است؟',
        hint: 'بین دوام، نرمی و بافتِ چشمگیر، معمولاً یکی مهم‌تر است.',
        opts: [
          { k: 'hard', fa: 'سال‌ها دوام بیاورد' },
          { k: 'soft', fa: 'نرمی و راحتی' },
          { k: 'look', fa: 'بافتِ چشمگیر و لوکس' }
        ]
      },
      {
        key: 'budget', title: 'سقف بودجه بر هر فوت مربع؟',
        hint: 'قیمت‌ها در داده‌ی نمایشی به تومان و بر فوت مربع است.',
        opts: [
          { k: 'low', fa: 'تا ۴۰۰ هزار تومان' },
          { k: 'mid', fa: '۴۰۰ تا ۸۰۰ هزار' },
          { k: 'high', fa: 'بالای ۸۰۰ هزار — محدودیتی نیست' }
        ]
      }
    ];
    const ans = { use: null, condition: null, budget: null };
    let step = 0;

    const score = h => {
      let s = 0;
      s += (h.usesKey || []).includes(ans.use) ? 40 : 0;
      if (ans.condition === 'hard') s += h.thicknessMm >= 1.6 ? 30 : h.thicknessMm >= 1.3 ? 18 : 6;
      if (ans.condition === 'soft') s += (h.stretch === 'زیاد' || h.stretch === 'متوسط') ? 30 : 10;
      if (ans.condition === 'look') s += h.score * .3 + (h.tier === 'exotic' ? 6 : 0);
      if (ans.budget === 'low') s += h.price <= 400000 ? 30 : h.price <= 550000 ? 12 : 0;
      if (ans.budget === 'mid') s += h.price > 400000 && h.price <= 800000 ? 30 : h.price <= 400000 ? 16 : 8;
      if (ans.budget === 'high') s += 24;
      s += (h.rating - 4.3) * 18;
      return s;
    };

    function renderSteps() {
      $('#advisor-steps').innerHTML = [
        { n: '۱', fa: 'کاربرد' }, { n: '۲', fa: 'شرایط استفاده' }, { n: '۳', fa: 'بودجه' }, { n: '۴', fa: 'پیشنهاد' }
      ].map((s, i) => `<span class="step-dot ${step === i ? 'is-on' : ''} ${step > i ? 'is-done' : ''}"><i>${s.n}</i> ${s.fa}</span>`).join('');
    }

    function render() {
      const body = $('#advisor-body');
      renderSteps();
      if (step < Q.length) {
        const q = Q[step];
        body.innerHTML = `
          <p class="q-label">پرسش ${toFa(step + 1)} از ${toFa(Q.length)} — ${esc(q.hint)}</p>
          <h3 class="q-title">${esc(q.title)}</h3>
          <div class="opts" role="group" aria-label="${esc(q.title)}">
            ${q.opts.map(o => `<button class="opt" data-adv="${q.key}" data-k="${o.k}" aria-pressed="${ans[q.key] === o.k}">${esc(o.fa)}</button>`).join('')}
          </div>
          <div class="advisor__nav">
            <button class="btn btn--ghost" data-adv-nav="prev" ${step === 0 ? 'disabled' : ''}>مرحله‌ی قبل</button>
            <button class="btn btn--dark" data-adv-nav="next" ${ans[Q[step].key] ? '' : 'disabled'}>${step === Q.length - 1 ? 'دیدن پیشنهاد' : 'مرحله‌ی بعد'}</button>
            <span class="dim" style="font-size:.78rem;margin-inline-start:auto">پیشنهاد بر پایه‌ی داده‌ی فنی همین پوست‌هاست.</span>
          </div>`;
      } else {
        const ranked = DATA.hides.map(h => ({ h, s: score(h) })).sort((a, b) => b.s - a.s);
        const top = ranked[0].h, alts = ranked.slice(1, 3).map(r => r.h);
        const why = [
          `برای ${esc(DATA.uses[ans.use])} انتخاب شده است؛ کاربرد ثبت‌شده‌ی این پوست: ${esc(top.usesFa)}.`,
          ans.condition === 'hard' ? `ضخامت ${toFa(top.thicknessMm)} میلی‌متر و دباغی ${esc(top.tanning)}، یعنی دوام بالا.`
            : ans.condition === 'soft' ? `کشش ${esc(top.stretch)} و پرداخت ${esc(top.finish)}، یعنی نرمی در دست.`
            : `امتیاز بافت ${toFa(top.score)} از ۱۰۰ و بافت «${esc(top.grain)}» — همان چیزی که در نگاه اول دیده می‌شود.`,
          ans.budget === 'high' ? 'قیمت در محاسبه‌ی شما محدودیت نبود، پس روی کیفیت بافت سرمایه‌گذاری شد.'
            : `قیمت ${money(top.price)} بر فوت مربع، داخل بودجه‌ی اعلام‌شده (${esc(Q[2].opts.find(o => o.k === ans.budget).fa)}).`
        ];
        body.innerHTML = `
          <div class="result">
            <p class="q-label">پیشنهاد کارگاه</p>
            <div class="result__card">
              <span class="im" style="background-image:url('${window.HIDES.imgFor(top)}')" role="img" aria-label="${esc(top.name)}"></span>
              <div>
                <h4>${esc(top.name)}</h4>
                <p>${esc(top.latin)} · ${esc(top.origin)} · ${toFa(top.thicknessMm)} میلی‌متر</p>
              </div>
            </div>
            <ul class="inline-list">
              ${why.map(w => `<li>${w}</li>`).join('')}
            </ul>
            <div style="display:flex;gap:.6rem;flex-wrap:wrap">
              <button class="btn btn--dark" data-add="${top.id}">افزودن «${esc(top.name)}» به سبد</button>
              <button class="btn btn--ghost" data-qv="${top.id}">مشخصات کامل</button>
              <button class="btn btn--ghost" data-stage="${top.id}">دیدن بافت سه‌بعدی</button>
            </div>

            <p class="q-label" style="margin-block-start:1.2rem">دو گزینه‌ی دیگر، اگر اولویت شما جابه‌جا شود</p>
            <div class="result__alts">
              ${alts.map(a => `<button class="result__alt" data-qv="${a.id}">
                <span class="im" style="background-image:url('${window.HIDES.imgFor(a)}')" role="img" aria-label="${esc(a.name)}"></span>
                <span><b>${esc(a.name)}</b><br><span>${esc(a.grain)}</span></span>
                <span class="num">${money(a.price)}</span>
              </button>`).join('')}
            </div>

            <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-block-start:.4rem">
              <button class="btn btn--ghost" data-adv-nav="restart">شروع دوباره</button>
              <a class="btn btn--ghost" href="#made">دیدن الگوهای دوخت</a>
            </div>
          </div>`;
      }
    }

    function bind() {
      document.addEventListener('click', ev => {
        const opt = ev.target.closest('[data-adv]');
        if (opt) {
          ans[opt.dataset.adv] = opt.dataset.k;
          render();
          return;
        }
        const nav = ev.target.closest('[data-adv-nav]');
        if (nav) {
          const dir = nav.dataset.advNav;
          if (dir === 'restart') { step = 0; Object.keys(ans).forEach(k => ans[k] = null); }
          else if (dir === 'next' && ans[Q[step].key]) step = Math.min(step + 1, Q.length);
          else if (dir === 'prev') step = Math.max(step - 1, 0);
          render();
        }
      });
    }
    return { init() { bind(); render(); } };
  })();

  /* ============================================= PATTERNS (made to order) */
  const ART = {
    tote: `<svg viewBox="0 0 220 170" role="img" aria-label="نقشه‌ی فنی کیف دستی ساختاری">
      <path class="fillc" d="M55 56h110l7 92H48Z"/>
      <path class="draw" d="M55 56h110l7 92H48Z"/>
      <path class="draw" d="M78 56c0-26 64-26 64 0"/>
      <path class="draw" opacity=".45" d="M110 56v92"/>
      <path class="stitchline" d="M61 66h98M56 139h108"/>
      <path class="draw-b" d="M203 56v92M198 56h10M198 148h10"/>
    </svg>`,
    jacket: `<svg viewBox="0 0 220 170" role="img" aria-label="نقشه‌ی فنی کاپشن چرم">
      <path class="draw" d="M110 22 95 32 70 30 62 46 66 150h88l4-104-8-16-25 2Z"/>
      <path class="draw" d="M70 30 44 44 36 92l18 6 8-36M150 30l26 14 8 48-18 6-8-36"/>
      <path class="draw" d="M95 32l15 18 15-18"/>
      <path class="stitchline" d="M74 143h72"/>
      <path class="draw-b" d="M78 96h18v16H78zM124 96h18v16h-18z"/>
    </svg>`,
    wallet: `<svg viewBox="0 0 220 170" role="img" aria-label="نقشه‌ی فنی کیف پول جیبی">
      <path class="fillc" d="M45 34h130a8 8 0 0 1 8 8v90a8 8 0 0 1-8 8H45a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8Z"/>
      <path class="draw" d="M45 34h130a8 8 0 0 1 8 8v90a8 8 0 0 1-8 8H45a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8Z"/>
      <path class="draw" opacity=".5" d="M110 34v106"/>
      <path class="draw-b" d="M52 52h50M52 68h50M52 84h50"/>
      <path class="stitchline" d="M53 42h114v90H53z"/>
    </svg>`,
    belt: `<svg viewBox="0 0 220 170" role="img" aria-label="نقشه‌ی فنی کمربند چرم">
      <path class="fillc" d="M34 62h124v16H34z"/>
      <path class="draw" d="M34 62h124v16H34zM158 62l18 8-18 8"/>
      <path class="draw-b" d="M18 54h22v32H18zM29 54v32"/>
      <path class="draw" opacity=".6" d="M108 70h2M120 70h2M132 70h2M144 70h2"/>
      <path class="stitchline" d="M40 66h112M40 74h112"/>
    </svg>`
  };

  const MADE = (() => {
    function render() {
      const host = $('#patterns');
      if (!host) return;
      host.setAttribute('data-reveal', '');
      host.innerHTML = DATA.patterns.map(p => {
        const h = DATA.hides.find(x => x.id === p.hides);
        return `<article class="pcard" role="listitem" data-pat="${p.key}">
          <div class="pcard__art">${ART[p.key] || ''}</div>
          <div class="pcard__body">
            <p class="hcard__latin en">${esc(p.latin)}<i aria-hidden="true"></i><span>${toFa(p.hours)}</span></p>
            <h3 style="font-size:1.12rem">${esc(p.fa)}</h3>
            <p class="hcard__desc">${esc(p.note)}</p>
            <ul class="pcard__meta">
              <li>${esc(p.pieces)}</li>
              <li>${esc(p.stitch.split('،')[0])}</li>
              <li>پوست پیشنهادی: ${esc(h ? h.animal : '—')}</li>
            </ul>
            <div class="pcard__foot">
              <div class="price"><b>از ${money(p.from)}</b><small>اجرت دوخت، بدون چرم</small></div>
              <button class="btn btn--primary btn--sm" data-req="${p.key}">سفارش دوخت</button>
            </div>
          </div>
        </article>`;
      }).join('');
    }
    return { render };
  })();

  /* ================================================ REQUEST MODAL ======= */
  function openRequest(key) {
    const p = DATA.patterns.find(x => x.key === key) || DATA.patterns[0];
    const h = DATA.hides.find(x => x.id === p.hides);
    $('#req-body').innerHTML = `
      <p class="q-label">${esc(p.latin)} · ${esc(p.hours)} · ${esc(p.pieces)}</p>
      <h3 style="margin-block:.3rem .8rem;font-size:1.3rem">${esc(p.fa)}</h3>
      <ul class="inline-list">
        <li><b>پوست پیشنهادی:</b> ${esc(h.name)} (${toFa(h.thicknessMm)} میلی‌متر، کشش ${esc(h.stretch)})</li>
        <li><b>دوخت:</b> ${esc(p.stitch)}</li>
        <li><b>لبه:</b> ${esc(p.edge)}</li>
        <li><b>برآورد اجرت:</b> از ${money(p.from)} — بدون بهای چرم</li>
      </ul>
      <hr class="stitch stitch--soft" style="margin-block:1.2rem">
      <form id="req-form" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="r-name">نام <span class="req" aria-hidden="true">*</span></label>
            <input class="input" id="r-name" required>
            <span class="field-err" data-err-for="r-name"></span>
          </div>
          <div class="field">
            <label for="r-phone">موبایل <span class="req" aria-hidden="true">*</span></label>
            <input class="input" id="r-phone" inputmode="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required>
            <span class="field-err" data-err-for="r-phone"></span>
          </div>
          <div class="field">
            <label for="r-hide">پوست انتخابی</label>
            <select class="select" id="r-hide">
              ${DATA.hides.map(x => `<option value="${x.id}" ${x.id === p.hides ? 'selected' : ''}>${esc(x.name)} — ${money(x.price)} بر فوت</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="r-qty">تعداد</label>
            <input class="input" id="r-qty" type="number" min="1" max="20" value="1">
          </div>
          <div class="field field--wide">
            <label for="r-note">توضیح سفارش</label>
            <textarea class="textarea" id="r-note" placeholder="اندازه، رنگ، بند، جیب داخلی…"></textarea>
          </div>
        </div>
        <button class="btn btn--primary btn--block btn--lg" type="submit" style="margin-block-start:1.1rem">ثبت درخواست دوخت</button>
        <p class="cta__note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 8.5v4M12 16h.01" stroke-linecap="round"/><circle cx="12" cy="12" r="8.2"/></svg>
          نمونه‌ی نمایشی: این درخواست جایی فرستاده نمی‌شود.
        </p>
      </form>`;
    document.getElementById('req-title').textContent = 'سفارش دوخت سفارشی';
    open('req-modal', { focus: '#r-name' });
  }

  /* ========================================================== QUOTES ==== */
  const QUOTES = (() => {
    let i = 0, timer = null;
    const N = DATA.quotes.length;
    function render() {
      const track = $('#quote-track');
      if (!track) return;
      track.innerHTML = DATA.quotes.map(q => {
        const h = DATA.hides.concat(DATA.swatchPack).find(x => x.id === q.hide);
        return `<figure class="quote">
          <span class="quote__mark" aria-hidden="true">”</span>
          <blockquote><p>${esc(q.text)}</p></blockquote>
          <figcaption>
            <footer><b>${esc(q.name)}</b><span class="sep" aria-hidden="true"></span><span>${esc(q.role)}</span></footer>
            <span class="dim" style="font-size:.78rem">خرید: ${esc(h ? h.name : '—')}</span>
          </figcaption>
        </figure>`;
      }).join('');
      $('#quote-dots').innerHTML = DATA.quotes.map((q, k) =>
        `<button role="tab" aria-label="نظر ${toFa(k + 1)}" aria-current="${k === 0}" data-q="${k}"></button>`).join('');
      go(0);
    }
    function go(n) {
      i = (n + N) % N;
      // RTL: the track is laid out right-to-left, so each step shifts left
      $('#quote-track').style.transform = `translateX(${-(i * 100) / N}%)`;
      $$('#quote-dots button').forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
      DATA.quotes.forEach(() => {});
    }
    function auto() {
      if (REDUCE) return;
      clearInterval(timer);
      timer = setInterval(() => { if (!document.hidden) go(i + 1); }, 7000);
    }
    function bind() {
      $('#quote-next')?.addEventListener('click', () => { go(i + 1); auto(); });
      $('#quote-prev')?.addEventListener('click', () => { go(i - 1); auto(); });
      $('#quote-dots')?.addEventListener('click', ev => {
        const b = ev.target.closest('[data-q]');
        if (b) { go(+b.dataset.q); auto(); }
      });
    }
    return { init() { render(); bind(); auto(); } };
  })();

  /* ========================================================= JOURNAL ==== */
  function renderJournal() {
    const host = $('#journal-grid');
    if (!host) return;
    const ART = {
      patina:   { img: 'assets/img/hides/cow-vegtan.webp',  pos: '50% 40%' },
      thickness:{ img: 'assets/img/hides/buffalo.webp',     pos: '50% 55%' },
      winter:   { img: 'assets/img/hides/cow-aniline.webp', pos: '50% 45%' }
    };
    host.innerHTML = DATA.posts.map(p => {
      const art = ART[p.key] || {};
      return `
      <button class="jcard" data-post="${p.key}">
        <span class="jcard__art" style="--tint:${p.tint}">
          <img src="${art.img}" alt="" width="760" height="470" loading="lazy" decoding="async">
          <span class="jcard__veil" aria-hidden="true"></span>
          <span class="jcard__no en">No.${toFa(DATA.posts.indexOf(p) + 1)} — ${esc(p.latin)}</span>
        </span>
        <span class="jcard__t">${esc(p.fa)}</span>
        <span class="jcard__m"><span class="tag">${esc(p.tag)}</span><span>${toFa(p.mins)} دقیقه مطالعه</span></span>
      </button>`;
    }).join('');
  }

  function openPost(key) {
    const p = DATA.posts.find(x => x.key === key);
    if (!p) return;
    document.getElementById('art-title').textContent = p.tag;
    $('#art-body').innerHTML = `
      <p class="hcard__latin en">${esc(p.latin)}<i aria-hidden="true"></i><span>${toFa(p.mins)} MIN</span></p>
      <h3 style="margin-block:.6rem .9rem;font-size:1.35rem">${esc(p.fa)}</h3>
      ${p.body.map(b => `<p style="margin-block-end:1rem;font-size:.95rem">${esc(b)}</p>`).join('')}
      <hr class="stitch" style="margin-block:1.2rem">
      <p class="dim" style="font-size:.85rem">این یادداشت بخشی از «دفتر کارگاه آنیلین» است — نمونه‌ی نمایشی.</p>
      <button class="btn btn--ghost" data-close-sheet style="margin-block-start:1rem">بستن</button>`;
    open('art-modal');
  }

  /* ============================================================= FAQ ==== */
  function renderFaq() {
    const host = $('#faq-list');
    if (!host) return;
    host.innerHTML = `<div class="acc">${DATA.faqs.map((f, i) => `
      <div class="acc__item">
        <h3 style="margin:0">
          <button class="acc__btn" id="acc-b-${i}" aria-expanded="false" aria-controls="acc-p-${i}">
            <i aria-hidden="true"></i> ${esc(f.q)}
          </button>
        </h3>
        <div class="acc__panel" id="acc-p-${i}" role="region" aria-labelledby="acc-b-${i}"><div>${esc(f.a)}</div></div>
      </div>`).join('')}</div>`;
  }

  function bindFaq() {
    $('#faq-list')?.addEventListener('click', ev => {
      const btn = ev.target.closest('.acc__btn');
      if (!btn) return;
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const openNow = btn.getAttribute('aria-expanded') === 'true';
      $$('.acc__btn').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(b.getAttribute('aria-controls'));
        p.style.height = '0px';
      });
      if (!openNow) {
        btn.setAttribute('aria-expanded', 'true');
        panel.style.height = panel.scrollHeight + 'px';
      }
    });
  }

  /* ========================================================== SEARCH ==== */
  const SEARCH = (() => {
    const SECTIONS = [
      { fa: 'کتابخانه‌ی پوست‌ها', tag: 'بخش', anchor: '#hides', kw: 'پوست چرم کتابخانه فیلتر قیمت' },
      { fa: 'مشاور انتخاب چرم', tag: 'بخش', anchor: '#guide', kw: 'مشاور انتخاب راهنما ضخامت کشش' },
      { fa: 'کارگاه برش و پرداخت', tag: 'بخش', anchor: '#craft', kw: 'کارگاه برش لبه دوخت پرداخت' },
      { fa: 'دوخت سفارشی و الگوها', tag: 'بخش', anchor: '#made', kw: 'دوخت سفارشی الگو کیف کاپشن کمربند' },
      { fa: 'دفتر کارگاه', tag: 'بخش', anchor: '#journal', kw: 'مقاله دفتر پتینه نگهداری' },
      { fa: 'پرسش‌های پرتکرار', tag: 'بخش', anchor: '#faq', kw: 'سوال ارسال مرجوعی حداقل سفارش' },
      { fa: 'درخواست پک نمونه', tag: 'بخش', anchor: '#cta', kw: 'پک نمونه تماس فرم ارسال رایگان' }
    ];
    let tab = 'all', cursor = -1, results = [];

    function search(q) {
      const term = (q || '').trim();
      results = [];
      if (term) {
        DATA.hides.concat(DATA.swatchPack).forEach(h => {
          const hay = [h.name, h.latin, h.animal, h.origin, h.tanning, h.usesFa, h.grain, h.desc, ...(h.badges || [])].join(' ');
          if (hay.includes(term)) results.push({ type: 'hide', fa: h.name, sub: `${h.latin} · ${money(h.price)} ${h.isPack ? '' : 'بر فوت مربع'}`, id: h.id, im: window.HIDES.imgFor(h) });
        });
        DATA.patterns.forEach(p => {
          if ([p.fa, p.latin, p.note, p.stitch].join(' ').includes(term)) results.push({ type: 'pattern', fa: p.fa, sub: 'دوخت سفارشی · ' + p.pieces, key: p.key });
        });
        DATA.posts.forEach(p => {
          if ([p.fa, p.latin, p.tag, ...(p.body || [])].join(' ').includes(term)) results.push({ type: 'post', fa: p.fa, sub: 'دفتر کارگاه · ' + toFa(p.mins) + ' دقیقه', key: p.key });
        });
        DATA.faqs.forEach((f, i) => {
          if ((f.q + ' ' + f.a).includes(term)) results.push({ type: 'faq', fa: f.q, sub: 'پرسش پرتکرار', i });
        });
        if (tab === 'all' || tab === 'craft') SECTIONS.forEach(s => {
          if ((s.fa + ' ' + s.kw).includes(term)) results.push({ type: 'section', fa: s.fa, sub: s.tag, anchor: s.anchor });
        });
      } else {
        SECTIONS.forEach(s => results.push({ type: 'section', fa: s.fa, sub: s.tag, anchor: s.anchor }));
        DATA.hides.slice(0, 4).forEach(h => results.push({ type: 'hide', fa: h.name, sub: `${h.latin} · ${money(h.price)} بر فوت مربع`, id: h.id, im: window.HIDES.imgFor(h) }));
      }
      if (tab === 'hides') results = results.filter(r => r.type === 'hide');
      if (tab === 'craft') results = results.filter(r => r.type !== 'hide');
      cursor = -1;
      paint();
    }

    function paint() {
      const host = $('#search-results');
      if (!results.length) {
        host.innerHTML = `<div class="empty" style="padding:2.5rem 1rem">
          <h3>نتیجه‌ای پیدا نشد</h3>
          <p>«شترمرغ»، «دباغی گیاهی»، «کیف دستی» یا «کمربند» را امتحان کنید.</p>
        </div>`;
        return;
      }
      host.innerHTML = results.slice(0, 9).map((r, i) => `
        <button class="res-item" data-res="${i}">
          ${r.im ? `<span class="im" style="background-image:url('${r.im}')" aria-hidden="true"></span>` : `<span class="im" style="background:linear-gradient(150deg,#8A4B24,#2a1d13)" aria-hidden="true"></span>`}
          <span><b>${esc(r.fa)}</b><span>${esc(r.sub)}</span></span>
          <span class="p">${r.type === 'hide' ? 'نمای سریع' : 'رفتن'} ›</span>
        </button>`).join('');
    }

    function run(r) {
      if (!r) return;
      close('search-modal');
      if (r.type === 'hide') window.HIDES.quickView(r.id);
      else if (r.type === 'pattern') openRequest(r.key);
      else if (r.type === 'post') openPost(r.key);
      else if (r.type === 'faq') {
        document.querySelector('#faq')?.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
        setTimeout(() => {
          const b = document.getElementById('acc-b-' + r.i);
          if (b && b.getAttribute('aria-expanded') !== 'true') b.click();
        }, 420);
      } else if (r.type === 'section') document.querySelector(r.anchor)?.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
    }

    function bind() {
      const openSearch = () => { open('search-modal', { focus: '#search-input' }); search($('#search-input').value); };
      $('#btn-search')?.addEventListener('click', openSearch);
      document.addEventListener('keydown', ev => {
        if (ev.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
          ev.preventDefault(); openSearch();
        }
      });
      const inp = $('#search-input');
      inp?.addEventListener('input', debounce(() => search(toEn(inp.value)), 160));
      inp?.addEventListener('keydown', ev => {
        const items = $$('#search-results .res-item');
        if (!items.length) return;
        if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          cursor = clamp(cursor + (ev.key === 'ArrowDown' ? 1 : -1), 0, items.length - 1);
          items.forEach((el, i) => el.classList.toggle('is-cursor', i === cursor));
          items[cursor].scrollIntoView({ block: 'nearest' });
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          run(results[cursor > -1 ? cursor : 0]);
        }
      });
      $('#search-tabs')?.addEventListener('click', ev => {
        const b = ev.target.closest('[data-tab]');
        if (!b) return;
        tab = b.dataset.tab;
        $$('#search-tabs [role=tab]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
        search(toEn($('#search-input').value));
      });
      $('#search-results')?.addEventListener('click', ev => {
        const b = ev.target.closest('[data-res]');
        if (b) run(results[+b.dataset.res]);
      });
    }
    return { init: bind, open: () => { open('search-modal', { focus: '#search-input' }); search(''); } };
  })();

  /* ================================================ STAGE STRIP (hero) == */
  function buildStrip() {
    const host = $('#stage-strip');
    if (!host) return;
    const items = DATA.hides.map(h => ({ slug: h.slug, fa: h.animal, im: window.HIDES.imgFor(h), meta: {
      slug: h.slug, name: h.name, spec: `${toFa(h.thicknessMm)} میلی‌متر · ${h.origin}`, tint: h.tint, tex: h.tex
    } }));
    items.push({ slug: 'swatch-pack', fa: 'پک ۸ بافت', im: 'assets/img/hero.webp',
      meta: { slug: 'swatch-pack', name: 'پک نمونه‌ی ۸ بافت', spec: 'هشت بافت در یک نگاه', tint: '#8A4B24', tex: 'cow-vegtan', mosaic: true } });
    host.innerHTML = items.map((it, i) => `
      <button class="swatch" data-slug="${it.slug}" aria-pressed="${i === 0}" title="${esc(it.meta.name)}">
        <span class="swatch__im" style="background-image:url('${it.im}')" role="img" aria-label="${esc(it.meta.name)}"></span>
        <span class="swatch__lb">${esc(it.fa)}</span>
      </button>`).join('');
    host.addEventListener('click', ev => {
      const b = ev.target.closest('.swatch');
      if (!b) return;
      host.querySelectorAll('.swatch').forEach(s => s.setAttribute('aria-pressed', String(s === b)));
      const it = items.find(x => x.slug === b.dataset.slug);
      if (window.GRAIN_STUDIO && it) GRAIN_STUDIO.set(it.meta);
    });
  }

  /* ============================================================ FORMS === */
  const PHONE_RE = /^0?9\d{9}$/;
  function setErr(field, msg) {
    const wrap = field.closest('.field');
    if (!wrap) return !msg;
    wrap.classList.toggle('is-invalid', !!msg);
    const slot = wrap.querySelector('[data-err-for]');
    if (slot) slot.textContent = msg || '';
    return !msg;
  }

  function validate(form, rules) {
    let ok = true, first = null;
    rules.forEach(({ id, test, msg }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const valid = test(toEn(el.value).trim());
      if (!setErr(el, valid ? '' : msg)) { ok = false; first = first || el; }
    });
    if (first) first.focus();
    return ok;
  }

  function success(form, label) {
    const btn = form.querySelector('[type=submit]');
    if (!btn) return;
    const old = btn.innerHTML;
    btn.innerHTML = 'درخواست ثبت شد ✓ (نمایشی)';
    btn.disabled = true;
    setTimeout(() => { btn.innerHTML = old; btn.disabled = false; }, 2600);
    form.reset();
    toast(label);
  }

  function bindForms() {
    const sample = $('#sample-form');
    sample?.addEventListener('submit', ev => {
      ev.preventDefault();
      const ok = validate(sample, [
        { id: 'f-name', test: v => v.length >= 3, msg: 'نام را کامل بنویسید (حداقل ۳ حرف).' },
        { id: 'f-phone', test: v => PHONE_RE.test(v.replace(/[\s-]/g, '')), msg: 'شماره‌ی موبایل معتبر نیست؛ مثل ۰۹۱۲۳۴۵۶۷۸۹.' }
      ]);
      if (!ok) { toast('چند فیلد نیاز به اصلاح دارد.', 'err'); return; }
      success(sample, 'پک نمونه ثبت شد — در نسخه‌ی واقعی، پک تا ۲ روز کاری ارسال می‌شود.');
    });

    const news = $('#news-form');
    news?.addEventListener('submit', ev => {
      ev.preventDefault();
      const email = news.querySelector('#news-email');
      const v = toEn(email.value).trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { toast('ایمیل معتبر نیست.', 'err'); email.focus(); return; }
      success(news, 'عضویت ثبت شد — از پوست‌های تازه باخبر می‌شوید. (نمایشی)');
    });

    document.addEventListener('submit', ev => {
      const req = ev.target.closest('#req-form');
      if (!req) return;
      ev.preventDefault();
      const ok = validate(req, [
        { id: 'r-name', test: v => v.length >= 3, msg: 'نام را کامل بنویسید.' },
        { id: 'r-phone', test: v => PHONE_RE.test(v.replace(/[\s-]/g, '')), msg: 'شماره‌ی موبایل معتبر نیست.' }
      ]);
      if (!ok) return;
      const hide = document.getElementById('r-hide');
      const h = DATA.hides.find(x => x.id === hide.value);
      success(req, `درخواست دوخت ثبت شد: ${h.name} · ${money(h.price)} بر فوت مربع (نمایشی)`);
    });
  }

  /* ============================================================ CHROME == */
  function bindChrome() {
    const head = $('#head');
    const mbar = $('#mbar');
    const onScroll = () => {
      const y = window.scrollY;
      if (head) head.classList.toggle('is-stuck', y > 12);
      if (mbar) mbar.classList.toggle('is-on', y > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const mnav = $('#mnav');
    $('#btn-menu')?.addEventListener('click', () => { mnav.hidden = false; requestAnimationFrame(() => mnav.classList.add('is-open')); document.body.classList.add('is-locked'); $('#btn-menu-close').focus(); });
    const closeNav = () => { mnav.classList.remove('is-open'); document.body.classList.remove('is-locked'); setTimeout(() => mnav.hidden = true, 260); };
    $('#btn-menu-close')?.addEventListener('click', closeNav);
    mnav?.addEventListener('click', ev => { if (ev.target.closest('a')) closeNav(); });

    $('#btn-wish')?.addEventListener('click', () => window.HIDES.openWish());
    document.addEventListener('click', ev => {
      const p = ev.target.closest('[data-post]');
      if (p) openPost(p.dataset.post);
      const r = ev.target.closest('[data-req]');
      if (r) openRequest(r.dataset.req);
      const a = ev.target.closest('a[href^="#"]');
      if (a && !a.closest('.mnav') && !a.hasAttribute('data-add-pack')) {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { ev.preventDefault(); t.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' }); history.replaceState(null, '', a.getAttribute('href')); }
      }
    });
    // mobile bar "پوستها" → scroll to library (native anchor is fine, keep default)
    $('#mbar-hides')?.addEventListener('click', ev => {
      ev.preventDefault();
      document.querySelector('#hides')?.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
    });
  }

  /* ======================================================== DEEP LINK === */
  /* sharable state: ?hide=croc  or  #stage-croc  -> loads that grain in the studio */
  function deepLink() {
    const m = location.search.match(/[?&]hide=([^&]+)/) || location.hash.match(/#stage-([\w-]+)/);
    if (!m) return;
    const key = decodeURIComponent(m[1]).toLowerCase();
    const h = DATA.hides.concat(DATA.swatchPack)
      .find(x => x.slug === key || x.id.toLowerCase() === key || x.animalKey === key);
    if (!h || !window.GRAIN_STUDIO) return;
    setTimeout(() => {
      GRAIN_STUDIO.set({
        slug: h.slug, name: h.name,
        spec: h.isPack ? 'هشت بافت در یک نگاه' : `${toFa(h.thicknessMm)} میلی‌متر · ${h.origin}`,
        tint: h.tint, tex: h.tex, mosaic: h.isPack
      });
      $$('#stage-strip .swatch').forEach(s => s.setAttribute('aria-pressed', String(s.dataset.slug === h.slug)));
      document.getElementById('top')?.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
      toast('بافت «' + h.name + '» از لینک بارگذاری شد.');
    }, 700);
  }

  /* ============================================================= INIT === */
  function init() {
    if (document.getElementById('year')) document.getElementById('year').textContent = toFa(1405);
    buildStrip();
    HIDES.init();
    ADVISOR.init();
    MADE.render();
    QUOTES.init();
    renderJournal();
    renderFaq();
    bindFaq();
    SEARCH.init();
    CART.init();
    bindForms();
    bindChrome();
    initReveal();
    initCounters();
    if (window.GRAIN_STUDIO) GRAIN_STUDIO.boot();
    deepLink();
    // second pass for elements injected after first paint
    requestAnimationFrame(() => { initReveal(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
