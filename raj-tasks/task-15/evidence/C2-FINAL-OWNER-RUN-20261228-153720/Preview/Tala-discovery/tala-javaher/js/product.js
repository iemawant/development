window.ZarnegarPage = {
  init() {
    const id = new URLSearchParams(location.search).get("id") || PRODUCTS[0].id;
    const p = App.productById(id);
    const root = document.getElementById("product");
    if (!p || !root) {
      if (root) root.innerHTML = '<p class="empty">قطعه پیدا نشد.</p>';
      return;
    }
    this.p = p;
    document.title = p.name + " | زرنگار";
    this.render(Gold.get());
  },
  onGold(s) { if (this.p) this.updatePrice(s); },
  updatePrice(s) {
    const p = this.p;
    const pr = Gold.productPrice(p, s);
    const box = document.getElementById("live-price");
    if (!box) return;
    box.innerHTML = `
      <div class="label"><span class="live-tag"><i></i> قیمت لحظه‌ای بر اساس نرخ امروز</span></div>
      <div class="big">${Gold.toman(pr.total)}</div>
      <div class="calc-row"><span>ارزش طلا (${Gold.gram(p.weight)} × ${Gold.toman(pr.gram)})</span><b>${Gold.toman(pr.goldValue)}</b></div>
      <div class="calc-row"><span>اجرت ساخت</span><b>${Gold.toman(pr.wageValue)}</b></div>
      <div class="calc-row"><span>سنگ قیمتی</span><b>${Gold.toman(pr.gemValue)}</b></div>
      <p class="hint" style="margin-top:8px;color:var(--muted);font-size:12px">الان قیمت این است. با نوسان نرخ طلا، عدد بالا عوض می‌شود.</p>`;
  },
  render(s) {
    const p = this.p;
    const gem = p.gem ? GEMS.find((g) => g.id === p.gem.id) : null;
    const related = PRODUCTS.filter((x) => x.id !== p.id && (x.category === p.category || x.style === p.style)).slice(0, 4);
    const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
    document.getElementById("product").innerHTML = `
      <div class="crumbs wrap" style="padding-top:16px">
        <a href="index.html">خانه</a> / <a href="shop.html">گالری</a> / <a href="shop.html?cat=${p.category}">${App.catFa(p.category)}</a> / ${p.name}
      </div>
      <div class="pd wrap">
        <div class="pd-gallery">
          <div class="pd-main"><img id="main-img" src="${gallery[0]}" alt="${p.name}"></div>
          <div class="pd-thumbs">${gallery.map((g, i) => `<button class="${i === 0 ? "is-on" : ""}" data-src="${g}"><img src="${g}" alt=""></button>`).join("")}</div>
        </div>
        <div class="pd-info">
          <div class="prod-cat">${App.styleFa(p.style)} · ${p.sku}</div>
          <h1>${p.name}</h1>
          <p class="pd-sku">${p.nameEn} · طلای ${Gold.faNum(p.karat)} عیار · ${p.color}</p>
          <div class="live-box" id="live-price"></div>
          <div class="spec">
            <div><span>وزن</span><b>${Gold.gram(p.weight)}</b></div>
            <div><span>عیار</span><b>${Gold.faNum(p.karat)}</b></div>
            <div><span>اجرت</span><b>${Gold.faNum(p.wage * 100)}٪</b></div>
            <div><span>موجودی</span><b>آمادهٔ نمایش</b></div>
            ${p.gem ? `<div><span>سنگ</span><b>${p.gem.name}</b></div><div><span>وزن سنگ</span><b>${Gold.faNum(p.gem.carat, 2)} قیراط</b></div>` : ""}
          </div>
          ${gem ? `<p class="pd-story"><a href="gems.html?id=${gem.id}" style="color:var(--gold)">${gem.fa}</a> — ${gem.description}</p>` : ""}
          <p class="pd-story">${p.description}</p>
          <p class="pd-story">${p.story}</p>
          <div class="pd-actions">
            <div class="qty">
              <button id="qminus">−</button>
              <input id="qty" value="1" readonly>
              <button id="qplus">+</button>
            </div>
            <button class="btn btn-gold" id="add">افزودن به سبد</button>
            <button class="btn btn-ghost" data-wish="${p.id}">نشان کردن</button>
          </div>
        </div>
      </div>
      <section class="section">
        <div class="wrap">
          <div class="kicker">RELATED</div>
          <h2 class="section-title">قطعات هم‌خانواده</h2>
          <div class="prod-grid" id="related"></div>
        </div>
      </section>`;
    this.updatePrice(s);
    document.getElementById("related").innerHTML = related.map((x) => App.cardHTML(x, s)).join("");
    document.querySelectorAll(".pd-thumbs button").forEach((b) => {
      b.onclick = () => {
        document.getElementById("main-img").src = b.dataset.src;
        document.querySelectorAll(".pd-thumbs button").forEach((x) => x.classList.toggle("is-on", x === b));
      };
    });
    let qty = 1;
    document.getElementById("qplus").onclick = () => { qty++; document.getElementById("qty").value = qty; };
    document.getElementById("qminus").onclick = () => { qty = Math.max(1, qty - 1); document.getElementById("qty").value = qty; };
    document.getElementById("add").onclick = () => App.addToCart(p.id, qty);
  }
};
