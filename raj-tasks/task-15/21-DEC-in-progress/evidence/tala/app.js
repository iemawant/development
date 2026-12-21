const App = (() => {
  const CART_KEY = "zarnegar-cart";
  const WISH_KEY = "zarnegar-wish";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function load(key) {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
  }
  function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

  function cart() { return load(CART_KEY); }
  function wish() { return load(WISH_KEY); }

  function toast(msg) {
    const wrap = $(".toast-wrap") || document.body.appendChild(Object.assign(document.createElement("div"), { className: "toast-wrap", id: "toast-wrap" }));
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function addToCart(id, qty = 1) {
    const c = cart();
    const i = c.findIndex((x) => x.id === id);
    if (i >= 0) c[i].qty += qty;
    else c.push({ id, qty });
    save(CART_KEY, c);
    syncBadges();
    renderCart();
    toast("به سبد افزوده شد");
  }

  function setQty(id, qty) {
    let c = cart();
    if (qty <= 0) c = c.filter((x) => x.id !== id);
    else {
      const i = c.findIndex((x) => x.id === id);
      if (i >= 0) c[i].qty = qty;
    }
    save(CART_KEY, c);
    syncBadges();
    renderCart();
  }

  function toggleWish(id) {
    let w = wish();
    if (w.includes(id)) {
      w = w.filter((x) => x !== id);
      toast("از علاقه‌مندی حذف شد");
    } else {
      w.push(id);
      toast("به علاقه‌مندی اضافه شد");
    }
    save(WISH_KEY, w);
    syncBadges();
    $$(".prod-wish[data-id='" + id + "']").forEach((b) => b.classList.toggle("is-on", w.includes(id)));
  }

  function productById(id) { return PRODUCTS.find((p) => p.id === id); }
  function catFa(id) { return (CATEGORIES.find((c) => c.id === id) || {}).fa || id; }
  function styleFa(id) { return (STYLES.find((s) => s.id === id) || {}).fa || id; }

  function svg(name) {
    const icons = {
      search: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l5 5"/></svg>',
      bag: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h12l-1 10H5L4 7z"/><path d="M7 7V5a3 3 0 016 0v2"/></svg>',
      heart: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 15s-6-3.6-6-7.2A3.3 3.3 0 019 5a3.3 3.3 0 016 2.8C15 11.4 9 15 9 15z"/></svg>',
      menu: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h14M4 11h14M4 15h14"/></svg>',
      close: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l10 10M15 5L5 15"/></svg>',
      user: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="7" r="3"/><path d="M4 17c1.4-3 10.6-3 12 0"/></svg>'
    };
    return icons[name] || "";
  }

  function mountChrome() {
    const page = document.body.dataset.page || "";
    const header = $("#site-header");
    if (header) {
      header.className = "header";
      header.innerHTML = `
        <div class="header-inner">
          <a class="brand" href="index.html">
            <img src="assets/logo.svg" alt="">
            <span class="brand-text"><strong>زرنگار</strong><span>ZARNEGAR</span></span>
          </a>
          <nav class="nav" aria-label="اصلی">
            <a href="index.html" class="${page === "home" ? "is-active" : ""}">خانه</a>
            <a href="shop.html" class="${page === "shop" ? "is-active" : ""}">گالری</a>
            <a href="gems.html" class="${page === "gems" ? "is-active" : ""}">سنگ‌های قیمتی</a>
            <a href="about.html" class="${page === "about" ? "is-active" : ""}">آتلیه</a>
            <a href="contact.html" class="${page === "contact" ? "is-active" : ""}">مشاوره</a>
          </nav>
          <div class="header-actions">
            <a class="header-cta" href="shop.html">ورود به گالری</a>
            <button class="icon-btn" data-open="search" aria-label="جستجو">${svg("search")}</button>
            <button class="icon-btn" data-open="wish" aria-label="علاقه‌مندی">${svg("heart")}<span class="badge" data-badge="wish">0</span></button>
            <button class="icon-btn" data-open="cart" aria-label="سبد">${svg("bag")}<span class="badge" data-badge="cart">0</span></button>
            <button class="icon-btn burger" data-open="menu" aria-label="منو">${svg("menu")}</button>
          </div>
        </div>`;
    }

    const footer = $("#site-footer");
    if (footer) {
      footer.className = "footer";
      footer.innerHTML = `
        <div class="wrap footer-grid">
          <div class="footer-brand">
            <strong>زرنگار</strong>
            <em>ZARNEGAR ATELIER</em>
            <p style="margin-top:12px">${SITE.slogan}</p>
            <p style="margin-top:8px">${SITE.contact.address}</p>
          </div>
          <div>
            <h4>گالری</h4>
            <ul>${CATEGORIES.map((c) => `<li><a href="shop.html?cat=${c.id}">${c.fa}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>زرنگار</h4>
            <ul>
              <li><a href="about.html">داستان آتلیه</a></li>
              <li><a href="gems.html">دانشنامه سنگ</a></li>
              <li><a href="contact.html">وقت مشاوره</a></li>
              <li><a href="shop.html?style=heritage">کالکشن میراث</a></li>
            </ul>
          </div>
          <div>
            <h4>ارتباط</h4>
            <ul>
              <li><a href="tel:${SITE.contact.phoneRaw}">${SITE.contact.phone}</a></li>
              <li><a href="https://instagram.com/${SITE.contact.instagram}" rel="noopener">اینستاگرام</a></li>
              <li><a href="mailto:${SITE.contact.email}">${SITE.contact.email}</a></li>
              <li>${SITE.contact.hours}</li>
            </ul>
          </div>
        </div>
        <div class="wrap footer-bottom">
          <span>نسخهٔ دموی پرتفولیو — فروش واقعی انجام نمی‌شود.</span>
          <span>© ${new Date().getFullYear()} ${SITE.brandEn}</span>
        </div>`;
    }

    if (!$(".mobile-nav")) {
      const bar = document.createElement("nav");
      bar.className = "mobile-nav";
      bar.innerHTML = `
        <a href="index.html" class="${page === "home" ? "is-on" : ""}">خانه</a>
        <a href="shop.html" class="${page === "shop" ? "is-on" : ""}">گالری</a>
        <a href="gems.html" class="${page === "gems" ? "is-on" : ""}">سنگ‌ها</a>
        <a href="#" data-open="cart">سبد</a>`;
      document.body.appendChild(bar);
    }

    mountOverlays();
    bindChrome();
    mountTicker();
    syncBadges();
  }

  function mountOverlays() {
    if ($("#overlays")) return;
    const el = document.createElement("div");
    el.id = "overlays";
    el.innerHTML = `
      <div class="overlay" data-overlay></div>
      <aside class="drawer" id="cart-drawer" role="dialog" aria-label="سبد خرید">
        <div class="drawer-head"><strong>سبد</strong><button class="icon-btn" data-close>${svg("close")}</button></div>
        <div class="cart-list" id="cart-list"></div>
        <div class="cart-foot">
          <div class="calc-row"><span>جمع لحظه‌ای</span><b id="cart-total">۰</b></div>
          <p class="demo-note" style="margin:8px 0">پرداخت در نسخهٔ دمو فعال نیست.</p>
          <button class="btn btn-gold btn-block" data-checkout>ثبت سفارش نمایشی</button>
        </div>
      </aside>
      <div class="search-modal" id="search-modal">
        <input type="search" id="search-input" placeholder="جستجوی قطعه، سنگ، کالکشن…" aria-label="جستجو">
        <div class="search-results" id="search-results"></div>
      </div>
      <div class="mobile-menu" id="mobile-menu">
        <a href="index.html">خانه</a>
        <a href="shop.html">گالری</a>
        <a href="gems.html">سنگ‌های قیمتی</a>
        <a href="about.html">آتلیه</a>
        <a href="contact.html">مشاوره</a>
        <button class="icon-btn" data-close style="margin-top:20px">${svg("close")} بستن</button>
      </div>
      <div class="quick" id="quick" role="dialog" aria-label="مشاهده سریع"></div>
      <div class="toast-wrap" id="toast-wrap"></div>`;
    document.body.appendChild(el);
  }

  function bindChrome() {
    document.addEventListener("click", (e) => {
      const open = e.target.closest("[data-open]");
      if (open) {
        e.preventDefault();
        openOverlay(open.dataset.open);
      }
      if (e.target.closest("[data-close]") || e.target.matches("[data-overlay]")) closeOverlays();
      const add = e.target.closest("[data-add]");
      if (add) { e.preventDefault(); addToCart(add.dataset.add); }
      const wishBtn = e.target.closest("[data-wish]");
      if (wishBtn) { e.preventDefault(); toggleWish(wishBtn.dataset.wish); }
      const quick = e.target.closest("[data-quick]");
      if (quick) { e.preventDefault(); openQuick(quick.dataset.quick); }
      const chk = e.target.closest("[data-checkout]");
      if (chk) { toast("این یک دمو است؛ سفارشی ثبت نشد."); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeOverlays();
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        openOverlay("search");
      }
    });
    const si = $("#search-input");
    if (si) si.addEventListener("input", () => renderSearch(si.value));
  }

  function openOverlay(name) {
    $(".overlay]")?.classList.add("is-open");
    if (name === "cart") {
      renderCart();
      $("#cart-drawer")?.classList.add("is-open");
    } else if (name === "search") {
      $("#search-modal")?.classList.add("is-open");
      setTimeout(() => $("#search-input")?.focus(), 50);
    } else if (name === "menu") {
      $("#mobile-menu")?.classList.add("is-open");
    } else if (name === "wish") {
      const w = wish();
      if (!w.length) toast("علاقه‌مندی خالی است");
      else location.href = "shop.html?wish=1";
      closeOverlays();
    }
  }

  function closeOverlays() {
    $$(".overlay, .drawer, .search-modal, .mobile-menu, .quick").forEach((n) => n.classList.remove("is-open"));
  }

  function mountTicker() {
    const el = $("#ticker");
    if (!el) return;
    el.className = "ticker";
    const paint = (s) => {
      const item = (label, val, dir) =>
        `<span class="ticker-item"><i class="ticker-dot"></i>${label} <b>${Gold.toman(val)}</b> <span class="dir-${dir}">${dir === "up" ? "▲" : "▼"} ${Gold.faNum(Math.abs(s.changePct), 2)}٪</span></span>`;
      const row = item("طلای ۱۸ عیار", s.p18, s.dir) + item("طلای ۲۴ عیار", s.p24, s.dir) +
        `<span class="ticker-item">انس جهانی — نمایش دمو</span>` +
        `<span class="ticker-item">هر مثقال ≈ ${Gold.toman(s.p18 * 4.3318)}</span>`;
      el.innerHTML = `<div class="ticker-track">${row}${row}</div>`;
    };
    Gold.on(paint);
  }

  function syncBadges() {
    const c = cart().reduce((n, x) => n + x.qty, 0);
    const w = wish().length;
    $$("[data-badge=cart]").forEach((b) => { b.textContent = Gold.faNum(c); b.style.display = c ? "grid" : "none"; });
    $$("[data-badge=wish]").forEach((b) => { b.textContent = Gold.faNum(w); b.style.display = w ? "grid" : "none"; });
  }

  function renderCart() {
    const list = $("#cart-list");
    if (!list) return;
    const s = Gold.get();
    const items = cart();
    if (!items.length) {
      list.innerHTML = '<p class="empty">سبد خالی است. قطعه‌ای از گالری انتخاب کنید.</p>';
      $("#cart-total").textContent = Gold.toman(0);
      return;
    }
    let total = 0;
    list.innerHTML = items.map((it) => {
      const p = productById(it.id);
      if (!p) return "";
      const pr = Gold.productPrice(p, s);
      total += pr.total * it.qty;
      return `<div class="cart-item">
        <img src="${p.image}" alt="">
        <div>
          <b>${p.name}</b>
          <div class="prod-meta">${Gold.gram(p.weight)} × ${Gold.faNum(it.qty)}</div>
          <div class="prod-price"><span class="now">${Gold.toman(pr.total)}</span></div>
        </div>
        <div>
          <div class="qty">
            <button data-qty="${p.id}" data-d="-1">−</button>
            <input value="${it.qty}" readonly>
            <button data-qty="${p.id}" data-d="1">+</button>
          </div>
        </div>
      </div>`;
    }).join("");
    $("#cart-total").textContent = Gold.toman(total);
    list.querySelectorAll("[data-qty]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.qty;
        const cur = cart().find((x) => x.id === id);
        setQty(id, (cur?.qty || 1) + Number(btn.dataset.d));
      };
    });
  }

  function renderSearch(q) {
    const box = $("#search-results");
    if (!box) return;
    q = (q || "").trim();
    if (!q) { box.innerHTML = '<p class="empty">نام قطعه، سنگ یا سبک را بنویسید</p>'; return; }
    const hits = PRODUCTS.filter((p) =>
      [p.name, p.nameEn, p.sku, p.description, ...(p.tags || [])].join(" ").includes(q) ||
      catFa(p.category).includes(q)
    ).slice(0, 8);
    box.innerHTML = hits.length
      ? hits.map((p) => `<a class="search-hit" href="product.html?id=${p.id}"><img src="${p.image}" alt=""><div><b>${p.name}</b><div class="prod-meta">${catFa(p.category)} · ${Gold.gram(p.weight)}</div></div></a>`).join("")
      : '<p class="empty">چیزی پیدا نشد</p>';
  }

  function cardHTML(p, s) {
    const pr = Gold.productPrice(p, s);
    const on = wish().includes(p.id);
    return `<article class="prod-card" data-card="${p.id}">
      <a class="prod-media" href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="prod-badges">
          <span class="chip">${styleFa(p.style)}</span>
          ${p.gem ? `<span class="chip">${p.gem.name}</span>` : ""}
        </div>
      </a>
      <button class="prod-wish ${on ? "is-on" : ""}" data-wish="${p.id}" aria-label="علاقه‌مندی">${svg("heart")}</button>
      <div class="prod-body">
        <div class="prod-cat">${catFa(p.category)} · ${p.karat} عیار</div>
        <a class="prod-name" href="product.html?id=${p.id}">${p.name}</a>
        <div class="prod-meta"><span>${Gold.gram(p.weight)}</span><span>اجرت ${Gold.faNum(p.wage * 100)}٪</span></div>
        <div class="prod-price" data-price="${p.id}">
          <div class="now">${Gold.toman(pr.total)}</div>
          <div class="hint">الان قیمت این است · ارزش طلا ${Gold.toman(pr.goldValue)}</div>
        </div>
      </div>
      <div class="prod-quick">
        <button class="btn btn-ghost btn-block" data-quick="${p.id}">مشاهده سریع</button>
      </div>
    </article>`;
  }

  function bindLivePrices() {
    Gold.on((s) => {
      $$("[data-price]").forEach((el) => {
        const p = productById(el.dataset.price);
        if (!p) return;
        const pr = Gold.productPrice(p, s);
        const now = el.querySelector(".now");
        if (now && now.textContent !== Gold.toman(pr.total)) {
          now.textContent = Gold.toman(pr.total);
          el.classList.add("flash");
          setTimeout(() => el.classList.remove("flash"), 700);
        }
        const hint = el.querySelector(".hint");
        if (hint) hint.textContent = `الان قیمت این است · ارزش طلا ${Gold.toman(pr.goldValue)}`;
      });
      $$("[data-live18]").forEach((n) => { n.textContent = Gold.toman(s.p18); });
      $$("[data-live24]").forEach((n) => { n.textContent = Gold.toman(s.p24); });
      renderCart();
      if (window.ZarnegarPage && ZarnegarPage.onGold) ZarnegarPage.onGold(s);
    });
  }

  function openQuick(id) {
    const p = productById(id);
    if (!p) return;
    const s = Gold.get();
    const pr = Gold.productPrice(p, s);
    const q = $("#quick");
    q.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="quick-body">
        <button class="icon-btn" data-close style="float:left">${svg("close")}</button>
        <div class="prod-cat">${catFa(p.category)}</div>
        <h3>${p.name}</h3>
        <p class="pd-story">${p.description}</p>
        <div class="prod-meta">${Gold.gram(p.weight)} · اجرت ${Gold.faNum(p.wage * 100)}٪</div>
        <div class="live-box">
          <div class="label"><span class="live-tag"><i></i> قیمت لحظه‌ای</span></div>
          <div class="big" data-price="${p.id}"><span class="now">${Gold.toman(pr.total)}</span></div>
        </div>
        <div class="pd-actions">
          <button class="btn btn-gold" data-add="${p.id}">افزودن به سبد</button>
          <a class="btn btn-ghost" href="product.html?id=${p.id}">صفحه محصول</a>
        </div>
      </div>`;
    $("[data-overlay]").classList.add("is-open");
    q.classList.add("is-open");
  }

  function reveal() {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.12 });
    $$("[data-reveal]").forEach((n) => io.observe(n));
  }

  function init() {
    mountChrome();
    Gold.start();
    bindLivePrices();
    reveal();
    if (window.ZarnegarPage && ZarnegarPage.init) ZarnegarPage.init();
  }

  return {
    init, cardHTML, addToCart, toggleWish, productById, catFa, styleFa,
    toast, cart, wish, Gold, $$, $, openQuick
  };
})();

document.addEventListener("DOMContentLoaded", App.init);
