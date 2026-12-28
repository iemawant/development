window.ZarnegarPage = {
  init() {
    const feat = document.getElementById("featured");
    if (feat) {
      const paint = (s) => {
        feat.innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 8).map((p) => App.cardHTML(p, s)).join("");
      };
      paint(Gold.get());
    }

    const gems = document.getElementById("gem-teaser");
    if (gems) {
      gems.innerHTML = GEMS.slice(0, 4).map((g) => `
        <a class="gem-card" href="gems.html?id=${g.id}">
          <span class="gem-swatch" style="background:${g.color}"></span>
          <h3>${g.fa}</h3>
          <p>${g.meaning}</p>
          <span class="prod-cat">هر قیراط از ${Gold.toman(g.pricePerCarat)}</span>
        </a>`).join("");
    }

    const rev = document.getElementById("reviews");
    if (rev) {
      rev.innerHTML = REVIEWS.map((r) => `
        <blockquote class="review">
          <div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
          <p>${r.text}</p>
          <div class="who">${r.name} · ${r.city}</div>
        </blockquote>`).join("");
    }

    this.initCalc();
  },
  initCalc() {
    const root = document.getElementById("gold-calc");
    if (!root) return;
    const state = { weight: 8, karat: 18, wage: 0.12, gem: "" };

    const render = () => {
      const gem = GEMS.find((g) => g.id === state.gem);
      const gemValue = gem ? gem.pricePerCarat * 1 : 0;
      const pr = Gold.calc({ weight: state.weight, wage: state.wage, gemValue, karat: state.karat });
      root.querySelector("[data-wlabel]").textContent = Gold.gram(state.weight);
      root.querySelector("[data-out]").innerHTML = `
        <div class="calc-row"><span>نرخ هر گرم ${state.karat} عیار</span><b>${Gold.toman(pr.gram)}</b></div>
        <div class="calc-row"><span>ارزش طلا</span><b>${Gold.toman(pr.goldValue)}</b></div>
        <div class="calc-row"><span>اجرت ساخت (${Gold.faNum(state.wage * 100)}٪)</span><b>${Gold.toman(pr.wageValue)}</b></div>
        <div class="calc-row"><span>سنگ قیمتی</span><b>${Gold.toman(pr.gemValue)}</b></div>
        <div class="calc-total"><span>الان قیمت این قطعه</span><b>${Gold.toman(pr.total)}</b></div>`;
    };

    root.querySelector("[data-weight]").addEventListener("input", (e) => {
      state.weight = Number(e.target.value);
      render();
    });
    root.querySelectorAll("[data-karat]").forEach((b) => {
      b.onclick = () => {
        state.karat = Number(b.dataset.karat);
        root.querySelectorAll("[data-karat]").forEach((x) => x.classList.toggle("is-on", x === b));
        render();
      };
    });
    root.querySelectorAll("[data-wage]").forEach((b) => {
      b.onclick = () => {
        state.wage = Number(b.dataset.wage);
        root.querySelectorAll("[data-wage]").forEach((x) => x.classList.toggle("is-on", x === b));
        render();
      };
    });
    root.querySelector("[data-gem]").addEventListener("change", (e) => {
      state.gem = e.target.value;
      render();
    });
    this.onGold = render;
    render();
  }
};
