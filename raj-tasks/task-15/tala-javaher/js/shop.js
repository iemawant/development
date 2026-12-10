window.ZarnegarPage = {
  init() {
    const params = new URLSearchParams(location.search);
    this.state = {
      cat: params.get("cat") || "all",
      style: params.get("style") || "all",
      gem: params.get("gem") || "all",
      sort: "new",
      q: params.get("q") || "",
      wish: params.get("wish") === "1"
    };
    this.mountFilters();
    this.render();
    document.getElementById("filter-toggle")?.addEventListener("click", () => {
      document.getElementById("filters")?.classList.toggle("is-open");
    });
  },
  mountFilters() {
    const box = document.getElementById("filters");
    if (!box) return;
    const group = (title, name, items) => `
      <div class="filter-group">
        <h3>${title}</h3>
        <label><input type="radio" name="${name}" value="all" ${this.state[name] === "all" ? "checked" : ""}> همه</label>
        ${items.map((it) => `<label><input type="radio" name="${name}" value="${it.id}" ${this.state[name] === it.id ? "checked" : ""}> ${it.fa}</label>`).join("")}
      </div>`;
    box.innerHTML = `
      <div class="filter-group"><h3>جستجو در نتایج</h3>
        <input type="search" id="shop-q" placeholder="نام قطعه…" value="${this.state.q}">
      </div>
      ${group("دسته", "cat", CATEGORIES)}
      ${group("سبک", "style", STYLES)}
      ${group("سنگ", "gem", GEMS.map((g) => ({ id: g.id, fa: g.fa })))}
      <button class="btn btn-ghost btn-block" id="clear-f">پاک کردن فیلتر</button>
      <button class="btn btn-gold btn-block filter-toggle" id="apply-f" type="button">نمایش نتایج</button>`;
    box.addEventListener("change", (e) => {
      const t = e.target;
      if (t.name) this.state[t.name] = t.value;
      this.render();
    });
    document.getElementById("shop-q").addEventListener("input", (e) => {
      this.state.q = e.target.value;
      this.render();
    });
    document.getElementById("clear-f").onclick = () => {
      this.state = { cat: "all", style: "all", gem: "all", sort: "new", q: "", wish: false };
      this.mountFilters();
      this.render();
    };
    document.getElementById("apply-f")?.addEventListener("click", () => {
      document.getElementById("filters")?.classList.remove("is-open");
    });
    document.getElementById("sort")?.addEventListener("change", (e) => {
      this.state.sort = e.target.value;
      this.render();
    });
  },
  filtered() {
    const s = Gold.get();
    let list = PRODUCTS.slice();
    if (this.state.wish) list = list.filter((p) => App.wish().includes(p.id));
    if (this.state.cat !== "all") list = list.filter((p) => p.category === this.state.cat);
    if (this.state.style !== "all") list = list.filter((p) => p.style === this.state.style);
    if (this.state.gem !== "all") list = list.filter((p) => p.gem && p.gem.id === this.state.gem);
    if (this.state.q) {
      const q = this.state.q;
      list = list.filter((p) => (p.name + p.sku + (p.tags || []).join()).includes(q));
    }
    if (this.state.sort === "price-asc") list.sort((a, b) => Gold.productPrice(a, s).total - Gold.productPrice(b, s).total);
    if (this.state.sort === "price-desc") list.sort((a, b) => Gold.productPrice(b, s).total - Gold.productPrice(a, s).total);
    if (this.state.sort === "weight") list.sort((a, b) => b.weight - a.weight);
    if (this.state.sort === "new") list = list.slice().reverse();
    return list;
  },
  render() {
    const grid = document.getElementById("shop-grid");
    const count = document.getElementById("shop-count");
    const list = this.filtered();
    const s = Gold.get();
    if (count) count.textContent = `${Gold.faNum(list.length)} قطعه`;
    grid.innerHTML = list.length
      ? list.map((p) => App.cardHTML(p, s)).join("")
      : '<p class="empty">با این فیلتر قطعه‌ای نیست. فیلتر را عوض کنید.</p>';
    const title = document.getElementById("shop-title");
    if (title) {
      title.textContent = this.state.wish ? "علاقه‌مندی‌ها"
        : this.state.cat !== "all" ? App.catFa(this.state.cat)
        : this.state.style !== "all" ? App.styleFa(this.state.style)
        : "گالری زرنگار";
    }
  }
};
