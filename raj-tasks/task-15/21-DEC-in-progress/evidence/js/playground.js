/* RAJ Playground — بایگانی بازی‌ها، فیلترها و تعامل‌های صفحه.
   بدون وابستگی؛ صفحه بدون این فایل هم خوانا و قابل‌استفاده است. */
(function () {
  "use strict";

  var doc = document;
  var reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     ۱) بایگانی بازی‌ها
     برای افزودن بازی: یک ورودی اینجا اضافه کنید و صفحهٔ بازی را
     در مسیر route بسازید. تنها ترکیبی که دکمهٔ «شروع بازی» می‌سازد
     status: "live" و enabled: true است (به‌همراه route غیرخالی).
     تا آن زمان کارت، حالت «به‌زودی» دارد و هیچ لینک یا کنترل فعالی
     نشان نمی‌دهد — همان الگویی که پیش‌تر برای دو جایگاه رزروشده
     استفاده شد.
     فیلدها: id, title, description, category, duration, difficulty,
             preview (آدرس تصویر محلی یا null), motif (تصویرسازی سبک
             داخلی وقتی preview خالی است), status, route, enabled
     ============================================================ */
    {
      id: "raj-reflex",
      title: "نبض واکنش",
      description:
        "منتظر علامت بمان؛ وقتی ظاهر شد، سریع لمسش کن. پنج تلاش در هر دور و امتیاز از سرعت واکنش تو می‌آید.",
      category: "سرعت واکنش",
      duration: "حدود ۳۰ ثانیه",
      difficulty: "متوسط",
      preview: "/assets/img/playground/raj-reflex-preview.svg",
      status: "live",
      route: "/games/raj-reflex/",
      enabled: true
    },
    {
      id: "raj-mark-hunt",
      title: "شکار نشان",
      description:
        "بین نشانه‌های شبیه به هم، آن یکی که فرق دارد را پیدا کن؛ هر جواب درست، چالش بعدی و صفحهٔ سخت‌تری می‌سازد.",
      category: "تمرکز دیداری",
      duration: "۳۰ ثانیه",
      difficulty: "متوسط تا دشوار",
      preview: "/assets/img/playground/raj-mark-hunt-preview.svg",
      status: "live",
      route: "/games/raj-mark-hunt/",
      enabled: true
    }
  ];

  /* ============================================================
     ۲) تصویرسازی سبک کارت‌ها (SVG داخلی، بدون درخواست شبکه)
     ============================================================ */
  var MOTIFS = {
    sequence:
      '<svg class="pg-motif" viewBox="0 0 320 200" aria-hidden="true" focusable="false">' +
      '<rect width="320" height="200" fill="#e6e7e3"/>' +
      '<path d="M40 160h240" stroke="#c9ccc6" stroke-width="2"/>' +
      '<rect x="44" y="96" width="34" height="64" rx="6" fill="#0b1928"/>' +
      '<rect x="94" y="72" width="34" height="88" rx="6" fill="#2563eb"/>' +
      '<rect x="144" y="112" width="34" height="48" rx="6" fill="#0b1928" opacity=".55"/>' +
      '<rect x="194" y="56" width="34" height="104" rx="6" fill="#0b1928"/>' +
      '<rect x="244" y="128" width="34" height="32" rx="6" fill="#2563eb" opacity=".45"/>' +
      "</svg>",
    grid:
      '<svg class="pg-motif" viewBox="0 0 320 200" aria-hidden="true" focusable="false">' +
      '<rect width="320" height="200" fill="#e6e7e3"/>' +
      '<g fill="#0b1928">' +
      '<rect x="52" y="34" width="52" height="52" rx="8"/>' +
      '<rect x="134" y="34" width="52" height="52" rx="8" opacity=".45"/>' +
      '<rect x="216" y="34" width="52" height="52" rx="8"/>' +
      '<rect x="52" y="116" width="52" height="52" rx="8" opacity=".45"/>' +
      '<rect x="134" y="116" width="52" height="52" rx="8"/>' +
      '<rect x="216" y="116" width="52" height="52" rx="8" opacity=".45"/>' +
      "</g>" +
      '<rect x="134" y="116" width="52" height="52" rx="8" fill="#2563eb"/>' +
      "</svg>",
    arc:
      '<svg class="pg-motif" viewBox="0 0 320 200" aria-hidden="true" focusable="false">' +
      '<rect width="320" height="200" fill="#e6e7e3"/>' +
      '<circle cx="160" cy="100" r="66" fill="none" stroke="#0b1928" stroke-width="2" opacity=".35"/>' +
      '<circle cx="160" cy="100" r="46" fill="none" stroke="#0b1928" stroke-width="2" opacity=".55"/>' +
      '<circle cx="160" cy="100" r="26" fill="none" stroke="#0b1928" stroke-width="2"/>' +
      '<circle cx="160" cy="100" r="9" fill="#2563eb"/>' +
      '<path d="M160 100 208 62" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>' +
      "</svg>"
  };

  /* ارقام فارسی، هم‌خوان با بقیهٔ متن‌های سایت */
  function fa(value) {
    var digits = "۰۱۲۳۴۵۶۷۸۹";
    return String(value).replace(/[0-9]/g, function (d) {
      return digits.charAt(Number(d));
    });
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isPublished(game) {
    return game.enabled === true && game.status === "live" && !!game.route;
  }

  function mediaHTML(game) {
    if (game.preview) {
      return (
        '<img src="' +
        esc(game.preview) +
        '" alt="' +
        esc("پیش‌نمایش " + game.title) +
        '" loading="lazy" width="640" height="400">'
      );
    }
    return MOTIFS[game.motif] || MOTIFS.grid;
  }

  function metaHTML(game) {
    var chips = [game.category, game.duration, game.difficulty].filter(function (v) {
      return v && v !== "—";
    });
    if (!chips.length) return "";
    return (
      '<ul class="pg-card-meta">' +
      chips
        .map(function (chip) {
          return '<li class="pg-meta">' + esc(chip) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function cardHTML(game) {
    var published = isPublished(game);
    var action = published
      ? '<a class="btn btn--primary" href="' + esc(game.route) + '">شروع بازی</a>'
      : '<span class="pg-card-soon">به‌زودی</span>';

    return (
      '<li class="pg-card reveal" data-pg-id="' +
      esc(game.id) +
      '">' +
      '<div class="pg-card-media">' +
      mediaHTML(game) +
      (published
        ? ""
        : '<span class="badge pg-card-status">به‌زودی</span>') +
      "</div>" +
      '<div class="pg-card-body">' +
      '<h3 class="pg-card-title">' +
      esc(game.title) +
      "</h3>" +
      '<p class="pg-card-desc">' +
      esc(game.description) +
      "</p>" +
      metaHTML(game) +
      '<div class="pg-card-foot">' +
      action +
      "</div>" +
      "</div>" +
      "</li>"
    );
  }

  /* ============================================================
     ۳) رندر و فیلتر دسته‌بندی
     فیلترها فقط وقتی نمایش داده می‌شوند که دسته‌ها معنادار باشند
     (دست‌کم دو بازی منتشرشده در دست‌کم دو دسته). تا آن زمان
     ساختار آماده است اما کنترل بی‌اثر به کاربر نشان داده نمی‌شود.
     ============================================================ */
  var grid = doc.getElementById("pg-games-grid");
  var filterWrap = doc.getElementById("pg-filters");
  var statusEl = doc.getElementById("pg-filter-status");
  var emptyEl = doc.getElementById("pg-empty");
  var activeCategory = "*";

  function renderGrid() {
    if (!grid) return;
    var list = PG_GAMES.filter(function (game) {
      return activeCategory === "*" || game.category === activeCategory;
    });
    grid.innerHTML = list.map(cardHTML).join("");
    if (emptyEl) emptyEl.hidden = list.length > 0;
    /* کارت‌های تازه‌ساخته‌شده باید وارد سیستم reveal موجود سایت شوند */
    handleReveals(grid.querySelectorAll(".reveal"));
  }

  function renderFilters() {
    if (!filterWrap) return;
    var published = PG_GAMES.filter(isPublished);
    var categories = [];
    published.forEach(function (game) {
      if (game.category && categories.indexOf(game.category) === -1) {
        categories.push(game.category);
      }
    });

    if (published.length < 2 || categories.length < 2) {
      filterWrap.hidden = true;
      filterWrap.innerHTML = "";
      if (statusEl) statusEl.textContent = "";
      return;
    }

    var options = [{ label: "همه", value: "*", count: published.length }].concat(
      categories.map(function (name) {
        return {
          label: name,
          value: name,
          count: published.filter(function (game) {
            return game.category === name;
          }).length
        };
      })
    );

    filterWrap.hidden = false;
    filterWrap.innerHTML = options
      .map(function (option) {
        return (
          '<button class="pg-filter" type="button" data-pg-filter="' +
          esc(option.value) +
          '" aria-pressed="' +
          (option.value === activeCategory ? "true" : "false") +
          '">' +
          esc(option.label) +
          ' <span class="pg-filter-count">' +
          fa(option.count) +
          "</span></button>"
        );
      })
      .join("");
  }

  function setCategory(value) {
    activeCategory = value;
    Array.prototype.forEach.call(
      filterWrap.querySelectorAll("[data-pg-filter]"),
      function (btn) {
        btn.setAttribute(
          "aria-pressed",
          btn.getAttribute("data-pg-filter") === value ? "true" : "false"
        );
      }
    );
    renderGrid();
    if (statusEl) {
      var count = grid ? grid.children.length : 0;
      statusEl.textContent = fa(count) + " بازی نمایش داده می‌شود.";
    }
  }

  if (filterWrap) {
    filterWrap.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-pg-filter]");
      if (btn) setCategory(btn.getAttribute("data-pg-filter"));
    });
  }

  /* ============================================================
     ۴) reveal — از همان سیستم سایت استفاده می‌کنیم؛ اگر main.js
     بارگذاری نشده باشد، محتوا بلافاصله نمایان می‌شود (هیچ محتوایی
     پشت انیمیشن پنهان نمی‌ماند).
     ============================================================ */
  function handleReveals(nodes) {
    var list = Array.prototype.slice.call(nodes);
    if (!list.length) return;
    if (reduced || !("IntersectionObserver" in window)) {
      list.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    list.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ============================================================
     ۵) پیمایش نرم CTAها (با احترام به تنظیم کاهش حرکت)
     ============================================================ */
  Array.prototype.forEach.call(doc.querySelectorAll("[data-pg-scroll]"), function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var target = doc.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      try {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      } catch (error) {
        target.scrollIntoView();
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", href);
      }
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* ============================================================
     ۶) ماتریس سیگنال هیرو — بازخورد ملایم در برابر اشاره‌گر
     (فقط ماوس؛ روی لمسی و در حالت کاهش حرکت اجرا نمی‌شود)
     ============================================================ */
  (function spotlight() {
    var board = doc.getElementById("pg-matrix");
    if (!board || reduced) return;
    if (window.matchMedia && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    if (!window.requestAnimationFrame) return;

    var dots = Array.prototype.slice.call(board.children);
    if (!dots.length) return;
    var cols = 5;
    var frame = 0;
    var point = null;

    function clear() {
      dots.forEach(function (dot) {
        dot.classList.remove("is-hot");
      });
    }

    function paint() {
      frame = 0;
      if (!point) return;
      var box = board.getBoundingClientRect();
      var cellW = box.width / cols;
      var rows = Math.ceil(dots.length / cols);
      var cellH = box.height / rows;
      var reach = Math.max(cellW, cellH) * 1.15;
      dots.forEach(function (dot, index) {
        var cx = box.left + (index % cols) * cellW + cellW / 2;
        var cy = box.top + Math.floor(index / cols) * cellH + cellH / 2;
        var dx = point.x - cx;
        var dy = point.y - cy;
        dot.classList.toggle("is-hot", Math.sqrt(dx * dx + dy * dy) <= reach);
      });
    }

    board.addEventListener(
      "pointermove",
      function (event) {
        if (event.pointerType && event.pointerType !== "mouse") return;
        point = { x: event.clientX, y: event.clientY };
        if (!frame) frame = window.requestAnimationFrame(paint);
      },
      { passive: true }
    );

    function reset() {
      point = null;
      clear();
    }
    board.addEventListener("pointerleave", reset);
    board.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
  })();

  /* ============================================================
     ۷) رکوردهای شخصی — فقط دادهٔ واقعی مرورگر نمایش داده می‌شود.
     تا وقتی بازی‌ای نتیجه ثبت نکرده باشد، این بخش پنهان می‌ماند.
     کلید ذخیره‌سازی: raj-playground:records:v1
     ساختار: { "<game-id>": { "score": 12, "at": "2026-05-01" } }
     ============================================================ */
  (function records() {
    var wrap = doc.getElementById("pg-records");
    if (!wrap) return;
    var data = null;
    try {
      var raw = window.localStorage.getItem("raj-playground:records:v1");
      if (raw) data = JSON.parse(raw);
    } catch (error) {
      data = null; /* حافظهٔ مرورگر در دسترس نیست — بخش پنهان می‌ماند */
    }
    if (!data) return;

    var rows = Object.keys(data)
      .map(function (id) {
        var game = PG_GAMES.filter(function (item) {
          return item.id === id;
        })[0];
        var record = data[id] || {};
        if (!game || typeof record.score !== "number") return null;
        return { name: game.title, score: record.score, at: record.at || "" };
      })
      .filter(Boolean);

    if (!rows.length) return;

    wrap.innerHTML =
      '<ul class="pg-records-grid">' +
      rows
        .map(function (row) {
          return (
            "<li class=\"pg-record\">" +
            '<p class="pg-record-name">' +
            esc(row.name) +
            "</p>" +
            '<p class="pg-record-score">' +
            esc(fa(row.score)) +
            "</p>" +
            (row.at ? '<p class="pg-record-date">' + esc(row.at) + "</p>" : "") +
            "</li>"
          );
        })
        .join("") +
      "</ul>";
    wrap.hidden = false;
  })();

  /* ---------- راه‌اندازی ---------- */
  renderGrid();
  renderFilters();
})();
