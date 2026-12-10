const Gold = (() => {
  const base18 = SITE.gold.base18;
  let price18 = base18;
  let listeners = [];
  let timer = null;
  const history = Array.from({ length: 24 }, () => base18);

  function price24() {
    return price18 * (24 / 18);
  }

  function tick() {
    const drift = (Math.random() - 0.47) * 28000;
    price18 = Math.max(base18 * 0.985, Math.min(base18 * 1.02, price18 + drift));
    history.push(price18);
    if (history.length > 32) history.shift();
    emit();
  }

  function emit() {
    const snapshot = get();
    listeners.forEach((fn) => fn(snapshot));
  }

  function get() {
    const prev = history.length > 1 ? history[history.length - 2] : price18;
    return {
      p18: price18,
      p24: price24(),
      dir: price18 >= prev ? "up" : "down",
      change: price18 - base18,
      changePct: ((price18 - base18) / base18) * 100,
      history: history.slice()
    };
  }

  function on(fn) {
    listeners.push(fn);
    fn(get());
    return () => {
      listeners = listeners.filter((x) => x !== fn);
    };
  }

  function start() {
    if (timer) return;
    timer = setInterval(tick, 4200);
  }

  function calc({ weight, wage = 0.1, gemValue = 0, karat = 18 }) {
    const gram = karat === 24 ? price24() : price18;
    const goldValue = weight * gram;
    const wageValue = goldValue * wage;
    const total = goldValue + wageValue + gemValue;
    return { gram, goldValue, wageValue, gemValue, total, karat, weight, wage };
  }

  function productPrice(product, snapshot) {
    const p = snapshot || get();
    const gemValue = product.gem
      ? product.gem.carat * gemPrice(product.gem.id)
      : 0;
    return calc({
      weight: product.weight,
      wage: product.wage,
      gemValue,
      karat: product.karat || 18
    });
  }

  function gemPrice(id) {
    const g = GEMS.find((x) => x.id === id);
    return g ? g.pricePerCarat : 0;
  }

  function faNum(n, digits = 0) {
    return Number(n).toLocaleString("fa-IR", {
      maximumFractionDigits: digits,
      minimumFractionDigits: digits
    });
  }

  function toman(n) {
    return faNum(Math.round(n)) + " تومان";
  }

  function gram(n) {
    return faNum(n, 2) + " گرم";
  }

  function sparkline(values, w = 72, h = 22) {
    if (!values.length) return "";
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values
      .map((v, i) => {
        const x = (i / (values.length - 1)) * w;
        const y = h - ((v - min) / span) * (h - 2) - 1;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  }

  return { get, on, start, calc, productPrice, gemPrice, faNum, toman, gram, sparkline, price24 };
})();
