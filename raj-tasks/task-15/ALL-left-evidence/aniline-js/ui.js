/* ==========================================================================
   UI — small, dependency-free helpers shared by every module.
   ========================================================================== */
window.UI = (() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('no-anim', REDUCE);

  /* ---------------------------------------------------------- numbers ---- */
  const faMap = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  const toFa = v => String(v).replace(/\d/g, d => faMap[+d]);
  const toEn = v => String(v).replace(/[۰-۹]/g, d => faMap.indexOf(d));
  const faNum = n => toFa(Number(n).toLocaleString('en-US').replace(/,/g, '٬'));
  const money = n => faNum(Math.round(n)) + ' تومان';
  const compactMoney = n => {
    if (n >= 1000000) {
      const m = n / 1000000;
      return toFa(m.toFixed(m < 10 ? 1 : 0).replace(/\.0$/, '')) + ' میلیون';
    }
    return faNum(n);
  };

  /* ------------------------------------------------------------ sheets --- */
  const PAIRS = {
    'search-modal': 'search-veil',
    'cart-drawer': 'cart-veil',
    'wish-drawer': 'wish-veil',
    'cmp-drawer': 'cmp-veil',
    'qv-modal': 'qv-veil',
    'req-modal': 'req-veil',
    'art-modal': 'art-veil'
  };
  const stack = [];

  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', root)
      .filter(el => el.offsetParent !== null || el === document.activeElement);
  }

  function open(id, opts = {}) {
    const sheet = typeof id === 'string' ? document.getElementById(id) : id;
    if (!sheet) return null;
    const focusTarget = () => {
      const t = opts.focus ? $(opts.focus, sheet) : focusables(sheet)[0];
      if (t) setTimeout(() => t.focus({ preventScroll: true }), 60);
    };
    if (!sheet.hidden) {          // already open — just re-focus
      focusTarget();
      return sheet;
    }
    const veil = document.getElementById(PAIRS[sheet.id]);
    sheet.hidden = false;
    if (veil) veil.hidden = false;
    requestAnimationFrame(() => {
      sheet.classList.add('is-open');
      if (veil) veil.classList.add('is-open');
    });
    document.body.classList.add('is-locked');
    stack.push({ sheet, veil, trigger: document.activeElement });
    focusTarget();
    return sheet;
  }

  function close(sheet) {
    const target = typeof sheet === 'string' ? document.getElementById(sheet) : sheet;
    const entry = [...stack].reverse().find(e => !target || e.sheet === target);
    if (!entry) return;
    stack.splice(stack.indexOf(entry), 1);
    entry.sheet.classList.remove('is-open');
    if (entry.veil) entry.veil.classList.remove('is-open');
    setTimeout(() => {
      entry.sheet.hidden = true;
      if (entry.veil) entry.veil.hidden = true;
    }, REDUCE ? 0 : 320);
    if (!stack.length) document.body.classList.remove('is-locked');
    if (entry.trigger && entry.trigger.isConnected) entry.trigger.focus({ preventScroll: true });
  }

  const closeTop = () => { if (stack.length) close(stack[stack.length - 1].sheet); };
  const isOpen = id => stack.some(e => e.sheet.id === id);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeTop(); return; }
    if (e.key !== 'Tab' || !stack.length) return;
    const root = stack[stack.length - 1].sheet;
    const f = focusables(root);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.addEventListener('click', e => {
    if (e.target.closest('[data-close-sheet]')) { close(e.target.closest('.sheet')); }
    if (e.target.classList && e.target.classList.contains('veil')) closeTop();
  });

  /* ------------------------------------------------------------ toasts --- */
  const toastBox = () => $('#toasts');
  function toast(msg, kind = 'ok', ttl = 3200) {
    const box = toastBox();
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast' + (kind === 'err' ? ' toast--err' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = (kind === 'err'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M12 8v4.5M12 16h.01" stroke-linecap="round"/><circle cx="12" cy="12" r="8.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')
      + '<span></span>';
    el.querySelector('span').textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 320);
    }, ttl);
  }

  /* --------------------------------------------------------- utilities --- */
  const debounce = (fn, ms = 200) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const store = {
    get(k, d) {
      try { const v = localStorage.getItem('aniline:' + k); return v ? JSON.parse(v) : d; }
      catch (_) { return d; }
    },
    set(k, v) { try { localStorage.setItem('aniline:' + k, JSON.stringify(v)); } catch (_) {} }
  };

  /* ------------------------------------------------------- reveal & IO --- */
  function initReveal(root = document) {
    const targets = $$('[data-reveal], [data-reveal-stagger]', root);
    if (REDUCE || !('IntersectionObserver' in window)) {
      targets.forEach(t => t.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        const kids = en.target.hasAttribute('data-reveal-stagger') ? Array.from(en.target.children) : [];
        kids.forEach((k, i) => { k.style.transitionDelay = Math.min(i * 70, 420) + 'ms'; });
        obs.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    targets.forEach(t => io.observe(t));
  }

  function initCounters(root = document) {
    const nodes = $$('[data-count]', root);
    if (!nodes.length) return;
    const run = el => {
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      if (REDUCE) { el.textContent = toFa(target) + suffix; return; }
      const t0 = performance.now(), dur = 1100;
      const tick = now => {
        const p = clamp((now - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = toFa(Math.round(target * e)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) return nodes.forEach(run);
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { run(en.target); obs.unobserve(en.target); } });
    }, { threshold: .5 });
    nodes.forEach(n => io.observe(n));
  }

  /* -------------------------------------------------- product card image -- */
  function mountImage(wrap, src, alt, opts = {}) {
    const img = document.createElement('img');
    if (opts.width) img.width = opts.width;
    if (opts.height) img.height = opts.height;
    img.loading = opts.eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.alt = alt;
    img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    img.src = src;
    if (img.complete) img.classList.add('is-loaded');
    wrap.appendChild(img);
    return img;
  }

  return { $, $$, REDUCE, toFa, toEn, faNum, money, compactMoney, open, close, closeTop, isOpen,
           toast, debounce, clamp, esc, store, initReveal, initCounters, mountImage };
})();
