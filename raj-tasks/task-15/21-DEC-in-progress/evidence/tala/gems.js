window.ZarnegarPage = {
  init() {
    const start = new URLSearchParams(location.search).get("id") || GEMS[0].id;
    this.id = start;
    this.paintNav();
    this.paint(start);
  },
  paintNav() {
    const nav = document.getElementById("gem-nav");
    nav.innerHTML = GEMS.map((g) => `
      <button data-gem="${g.id}" class="${g.id === this.id ? "is-on" : ""}">
        <span class="gem-swatch" style="background:${g.color}"></span>${g.fa}
      </button>`).join("");
    nav.querySelectorAll("[data-gem]").forEach((b) => {
      b.onclick = () => {
        this.id = b.dataset.gem;
        history.replaceState(null, "", "gems.html?id=" + this.id);
        this.paintNav();
        this.paint(this.id);
      };
    });
  },
  paint(id) {
    const g = GEMS.find((x) => x.id === id);
    const related = PRODUCTS.filter((p) => p.gem && p.gem.id === id);
    const img = {
      turquoise: "assets/gems/turquoise.jpg",
      ruby: "assets/gems/ruby.jpg",
      diamond: "assets/gems/diamond.jpg",
      agate: "assets/gems/agate.jpg"
    }[id];
    document.getElementById("gem-detail").innerHTML = `
      <div class="kicker">${g.en}</div>
      <h2>${g.fa}</h2>
      <p>${g.description}</p>
      <div class="gem-facts">
        <div><span>سختی موس</span><b>${Gold.faNum(g.mohs, 1)}</b></div>
        <div><span>خانواده</span><b>${g.family}</b></div>
        <div><span>خاستگاه</span><b>${g.origin}</b></div>
        <div><span>معنا</span><b>${g.meaning}</b></div>
      </div>
      <div class="live-box">
        <div class="label">قیمت نمایشی هر قیراط</div>
        <div class="big">${Gold.toman(g.pricePerCarat)}</div>
        <p class="hint" style="margin-top:8px;color:var(--muted);font-size:12px">نرخ سنگ در دمو ثابت است؛ قیمت قطعه با وزن طلا نوسان می‌کند.</p>
      </div>
      ${img ? `<img src="${img}" alt="${g.fa}" style="margin-top:18px;width:100%;max-height:320px;object-fit:cover;border:1px solid var(--line)">` : ""}
      <p style="margin-top:16px;color:var(--muted);font-size:14px"><b>نگهداری:</b> ${g.care}</p>
      <h3 style="margin:24px 0 12px">قطعات با ${g.fa}</h3>
      <div class="prod-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
        ${related.length ? related.map((p) => App.cardHTML(p, Gold.get())).join("") : '<p class="empty">در این دمو قطعه‌ای با این سنگ نیست.</p>'}
      </div>`;
  }
};
