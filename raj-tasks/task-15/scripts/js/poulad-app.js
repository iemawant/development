/* ==========================================================================
   POULAD CLUB — Application logic
   بدون وابستگی خارجی · وانیلا جاوااسکریپت
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * ابزارها
   * ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const PERSIAN = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const fa = (n) => String(n).replace(/\d/g, (d) => PERSIAN[+d]);
  const digits = (s) =>
    String(s).replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]).replace(/\D/g, "");
  const money = (n) => fa(Math.round(n).toLocaleString("en-US"));
  const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const scrollToY = (y) => {
    try {
      window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    } catch (e) {
      try { window.scrollTo(0, y); } catch (e2) {}
    }
  };
  const scrollToEl = (el, block) => {
    if (!el) return;
    try {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: block || "start" });
    } catch (e) {}
  };

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {}
    }
  };

  /* ------------------------------------------------------------------ *
   * آیکون‌ها
   * ------------------------------------------------------------------ */
  const icon = (name, cls = "") => {
    const paths = {
      check: '<path d="M4 12.5l5 5L20 6.5"/>',
      arrowLeft: '<path d="M15 5l-7 7 7 7"/>',
      arrowRight: '<path d="M9 5l7 7-7 7"/>',
      arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
      chevron: '<path d="M6 9l6 6 6-6"/>',
      star: '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      users:
        '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.5a3.4 3.4 0 0 1 0 6.6M17.5 20a6.4 6.4 0 0 0-2-4.6"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
      phone:
        '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
      pin: '<path d="M12 21c6-7 8-11 8-14a8 8 0 1 0-16 0c0 3 2 7 8 14z"/><circle cx="12" cy="9.5" r="2.8"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
      dumbbell:
        '<path d="M4 9v6M20 9v6M7 6v12M17 6v12M7 12h10"/>',
      flame:
        '<path d="M12 3c4 4 6 6.5 6 10a6 6 0 0 1-12 0c0-2 1-3.5 2.5-5C9.5 10 10 11 10 12c0-3 1-6 2-9z"/>',
      heart:
        '<path d="M12 20s-7-4.4-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5c0 5.1-7 9.5-7 9.5z"/>',
      spine:
        '<path d="M12 3v18M8 6h8M7 10h10M7.5 14h9M8 18h8"/>',
      seed: '<path d="M12 21v-7"/><path d="M12 14c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M12 14c0-3-2.5-5.5-5.5-5.5 0 3 2.5 5.5 5.5 5.5z"/>',
      bars: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
      trophy:
        '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5.5a2.5 2.5 0 0 0 2.5 4M16 6h2.5a2.5 2.5 0 0 1-2.5 4"/><path d="M12 13v4M9 21h6"/>',
      two: '<rect x="6" y="12" width="3.6" height="8" rx="1.2"/><rect x="14.4" y="12" width="3.6" height="8" rx="1.2"/>',
      three:
        '<rect x="3" y="12" width="3.4" height="8" rx="1.2"/><rect x="10.3" y="9" width="3.4" height="11" rx="1.2"/><rect x="17.6" y="12" width="3.4" height="8" rx="1.2"/>',
      five:
        '<rect x="2.5" y="14" width="3" height="6" rx="1"/><rect x="7.5" y="9" width="3" height="11" rx="1"/><rect x="12.5" y="5" width="3" height="15" rx="1"/><rect x="17.5" y="11" width="3" height="9" rx="1"/>',
      women:
        '<circle cx="12" cy="8.5" r="4.5"/><path d="M6 21c0-4 2.7-6.5 6-6.5s6 2.5 6 6.5"/>',
      men: '<circle cx="12" cy="10" r="5"/><path d="M12 5V3M9 3h6M7 21l3-5M17 21l-3-5"/>',
      group:
        '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.5a3.4 3.4 0 0 1 0 6.6M17.5 20a6.4 6.4 0 0 0-2-4.6"/>',
      private:
        '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
      spa: '<path d="M12 21c0-5 3.5-9 8-9 0 5-3.5 9-8 9z"/><path d="M12 21c0-5-3.5-9-8-9 0 5 3.5 9 8 9z"/><path d="M12 21v-6"/>',
      shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
      muscle: '<path d="M4 9v6M20 9v6M7 6v12M17 6v12M7 12h10"/>',
      target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>'
    };
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
  };

  const stars = (n) =>
    `<span class="review__stars" aria-label="${fa(n)} از ۵ ستاره">${Array.from(
      { length: 5 },
      (_, i) => icon("star")
    )
      .map((s, i) => (i < n ? s : s.replace("<svg", '<svg opacity=".28"')))
      .join("")}</span>`;

  /* ------------------------------------------------------------------ *
   * توست
   * ------------------------------------------------------------------ */
  const toastHost = $("#toasts");
  function toast(message, type = "success") {
    const el = document.createElement("div");
    el.className = "toast" + (type === "info" ? " toast--info" : "");
    el.innerHTML =
      (type === "success"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.2"/><path d="M8 12.4l2.6 2.6L16 9.6"/></svg>'
        : icon("info")) + `<span>${message}</span>`;
    toastHost.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-out");
      setTimeout(() => el.remove(), 340);
    }, 3600);
  }

  /* ------------------------------------------------------------------ *
   * مودال (با قفل اسکرول، تله‌ی فوکوس و ESC)
   * ------------------------------------------------------------------ */
  const modal = $("#modal");
  const modalContent = $("#modalContent");
  const lightbox = $("#lightbox");
  let lastFocus = null;

  function openModal(html, label) {
    lastFocus = document.activeElement;
    modalContent.innerHTML = html;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modal.setAttribute("aria-label", label || "جزئیات");
    document.body.classList.add("is-locked");
    const focusable = modalContent.querySelector("button, a[href], input, select, [tabindex]");
    setTimeout(() => {
      const close = $("#modalClose");
      if (close) close.focus();
      else if (focusable) focusable.focus();
    }, 60);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openLightbox() {
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    setTimeout(() => $("#lbClose").focus(), 60);
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
  }

  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", closeModal);
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbBackdrop").addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("is-open")) closeModal();
      if (lightbox.classList.contains("is-open")) closeLightbox();
      if ($("#drawer").classList.contains("is-open")) closeDrawer();
    }
    if (e.key === "Tab") {
      const open = modal.classList.contains("is-open")
        ? modal
        : lightbox.classList.contains("is-open")
        ? lightbox
        : null;
      if (!open) return;
      const items = $$(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        open
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowRight") lbStep(-1);
      if (e.key === "ArrowLeft") lbStep(1);
    }
  });

  /* ------------------------------------------------------------------ *
   * تم تیره / روشن
   * ------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeSun = $(".icon-sun");
  const themeMoon = $(".icon-moon");
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    themeSun.style.display = isDark ? "block" : "none";
    themeMoon.style.display = isDark ? "none" : "block";
    const meta = $('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute("content", isDark ? "#0b0c0e" : "#f2ede4");
    try {
      localStorage.setItem("poulad-theme", theme);
    } catch (e) {}
  }
  applyTheme(root.getAttribute("data-theme") || "dark");
  const toggleTheme = () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    toast(next === "dark" ? "حالت تیره فعال شد" : "حالت روشن فعال شد", "info");
    requestAnimationFrame(() => {
      const g = $("#genderSwitch");
      if (g) moveThumb(g, $("#genderThumb"));
      const p = $("#periodSwitch");
      if (p) moveThumb(p, $("#periodThumb"));
    });
  };
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#themeToggle2").addEventListener("click", toggleTheme);

  /* ------------------------------------------------------------------ *
   * هدر، منو، اسکرول
   * ------------------------------------------------------------------ */
  const header = $("#header");
  const scrollFill = $("#scrollFill");
  const toTop = $("#toTop");
  const toTopProgress = $("#toTopProgress");
  const heroMedia = $(".hero__media img");
  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (y / max) * 100 : 0;
    scrollFill.style.width = pct + "%";
    if (toTopProgress) toTopProgress.setAttribute("stroke-dashoffset", String(169.6 - (169.6 * pct) / 100));

    header.classList.toggle("is-stuck", y > 12);
    if (y > 320 && y > lastY) header.classList.add("is-hidden");
    else header.classList.remove("is-hidden");

    toTop.classList.toggle("is-visible", y > 700);

    if (heroMedia && !reduced && y < window.innerHeight * 1.2) {
      heroMedia.style.transform = `scale(1.06) translateY(${y * 0.14}px)`;
    }
    lastY = y;

    // فعال‌سازی لینک منو بر اساس بخش فعلی
    const sections = $$("main section[id]");
    let current = "";
    sections.forEach((s) => {
      if (s.getBoundingClientRect().top <= 140) current = s.id;
    });
    $$(".nav__link").forEach((a) => {
      const active = a.getAttribute("href") === "#" + current;
      if (active) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    $$(".tabbar__item").forEach((a) => {
      const active = a.getAttribute("href") === "#" + current;
      if (active) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => scrollToY(0));

  /* منوی موبایل */
  const burger = $("#burger");
  const drawer = $("#drawer");
  function openDrawer() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    $$(".drawer__link").forEach((l, i) => (l.style.animationDelay = 60 + i * 40 + "ms"));
    $("#drawerClose").focus();
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
  }
  burger.addEventListener("click", () =>
    drawer.classList.contains("is-open") ? closeDrawer() : openDrawer()
  );
  $("#drawerClose").addEventListener("click", closeDrawer);
  $$(".drawer__link").forEach((l) => l.addEventListener("click", closeDrawer));

  /* ------------------------------------------------------------------ *
   * مارکی (تکرار محتوا برای حلقه‌ی بی‌پایان)
   * ------------------------------------------------------------------ */
  ["#marquee1", "#marquee2"].forEach((sel) => {
    const t = $(sel);
    if (t) t.innerHTML += t.innerHTML;
  });

  /* ------------------------------------------------------------------ *
   * نمایش تدریجی (Reveal)
   * ------------------------------------------------------------------ */
  const revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-in");
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        )
      : null;
  function observeReveals(scope) {
    $$(".reveal", scope || document).forEach((el) => {
      if (el.classList.contains("is-in")) return;
      if (reduced) el.classList.add("is-in");
      else if (revealObserver) revealObserver.observe(el);
      else el.classList.add("is-in");
    });
  }

  /* ------------------------------------------------------------------ *
   * شمارنده‌های هیرو
   * ------------------------------------------------------------------ */
  function runCounters() {
    $$("[data-count]").forEach((el) => {
      const target = +el.getAttribute("data-count");
      if (reduced) {
        el.textContent = fa(target) + (el.dataset.suffix || "");
        return;
      }
      const dur = 1500;
      const start = performance.now();
      (function step(now) {
        const p = clamp((now - start) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fa(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = fa(target);
      })(start);
    });
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            runCounters();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    if ($("#heroStats")) io.observe($("#heroStats"));
  } else runCounters();

  /* ------------------------------------------------------------------ *
   * کنترل کشویی (Segmented)
   * ------------------------------------------------------------------ */
  function moveThumb(group, thumb) {
    const active = $('[aria-pressed="true"]', group) || $("[aria-selected='true']", group);
    if (!active || !thumb) return;
    const gRect = group.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    thumb.style.width = aRect.width + "px";
    thumb.style.left = aRect.left - gRect.left - 1 + "px";
  }
  function bindSegmented(group, thumb, onChange) {
    if (!group) return;
    const btns = $$(".segmented__btn", group);
    const activate = (btn) => {
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      moveThumb(group, thumb);
      if (onChange) onChange(btn);
    };
    btns.forEach((btn, i) => {
      btn.addEventListener("click", () => activate(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
          next.focus();
          activate(next);
        }
      });
    });
    moveThumb(group, thumb);
    window.addEventListener("resize", () => moveThumb(group, thumb));
  }

  /* ------------------------------------------------------------------ *
   * رشته‌ها
   * ------------------------------------------------------------------ */
  const discList = $("#discList");
  const discPanel = $("#discPanel");
  let activeDisc = 0;

  function renderDisciplines() {
    discList.innerHTML = DISCIPLINES.map(
      (d, i) => `
      <button class="disc__tab" type="button" role="tab" id="dtab-${d.id}" aria-selected="${
        i === 0 ? "true" : "false"
      }" aria-controls="discPanel" tabindex="${i === 0 ? "0" : "-1"}" data-index="${i}">
        <span>
          <span class="disc__tab-title"><span class="num">${fa(i + 1).padStart(2, "۰")}</span>${
        d.name
      }</span>
          <span class="disc__tab-lead">${d.lead}</span>
        </span>
        <span class="disc__tab-arrow">${icon("arrowLeft")}</span>
      </button>`
    ).join("");

    const paint = () => {
      const d = DISCIPLINES[activeDisc];
      discPanel.innerHTML = `
        <div class="disc__figure">
          <span class="disc__badge">${d.en}</span>
          <img src="${d.image}" alt="${d.alt}" loading="lazy" decoding="async">
        </div>
        <div class="disc__body">
          <h3 id="disc-name">${d.name}</h3>
          <p>${d.desc}</p>
          <dl class="disc__facts">
            ${d.facts
              .map((f) => `<div class="disc__fact"><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`)
              .join("")}
          </dl>
          <div class="disc__foot">
            <span>مربی: <b>${d.coach}</b></span>
            <span>سطح: <b>${d.level}</b></span>
            <span>سانس: <b>${d.session}</b></span>
          </div>
        </div>`;
      $$(".disc__tab", discList).forEach((b, i) => {
        const on = i === activeDisc;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
      });
    };

    discList.addEventListener("click", (e) => {
      const btn = e.target.closest(".disc__tab");
      if (!btn) return;
      activeDisc = +btn.dataset.index;
      paint();
    });
    discList.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        if (e.key === "ArrowUp") activeDisc = (activeDisc + DISCIPLINES.length - 1) % DISCIPLINES.length;
        if (e.key === "ArrowDown") activeDisc = (activeDisc + 1) % DISCIPLINES.length;
        if (e.key === "Home") activeDisc = 0;
        if (e.key === "End") activeDisc = DISCIPLINES.length - 1;
        paint();
        $$(".disc__tab", discList)[activeDisc].focus();
      }
    });
    paint();
  }

  /* ------------------------------------------------------------------ *
   * مسیر‌یاب تمرینی (تعامل اختصاصی)
   * ------------------------------------------------------------------ */
  const finderStage = $("#finderStage");
  const finderDots = $("#finderDots");
  const finderLabel = $("#finderLabel");
  const finderState = { step: 0, answers: {} };

  function renderFinder() {
    finderDots.innerHTML = FINDER.steps
      .map((_, i) => `<span class="finder__step-dot" data-dot="${i}"></span>`)
      .join("");
    paintFinder();
  }

  function paintFinder() {
    const total = FINDER.steps.length;
    $$(".finder__step-dot", finderDots).forEach((d, i) => {
      d.classList.toggle("is-active", i === finderState.step);
      d.classList.toggle("is-done", i < finderState.step);
    });
    if (finderState.step >= total) return paintFinderResult();

    const step = FINDER.steps[finderState.step];
    finderLabel.textContent = `گام ${fa(finderState.step + 1)} از ${fa(total)}`;
    finderStage.innerHTML = `
      <h3 class="finder__q">${step.question}</h3>
      <p class="finder__help">${step.help}</p>
      <div class="finder__options" role="group" aria-label="${step.question}">
        ${step.options
          .map(
            (o) => `
          <button class="finder__option${
            finderState.answers[step.key] === o.id ? " is-picked" : ""
          }" type="button" data-key="${step.key}" data-value="${o.id}">
            <b>${icon(o.icon)}${o.label}</b>
            <span>${o.hint}</span>
          </button>`
          )
          .join("")}
      </div>
      <div class="finder__nav">
        <button class="finder__back" type="button" id="finderBack" ${
          finderState.step === 0 ? "disabled" : ""
        }>${icon("arrowRight")} گام قبل</button>
        <div class="finder__chips">
          ${Object.entries(finderState.answers)
            .map(([k, v]) => {
              const s = FINDER.steps.find((x) => x.key === k);
              const o = s && s.options.find((x) => x.id === v);
              return o ? `<span class="chip-static">${o.label}</span>` : "";
            })
            .join("")}
        </div>
      </div>`;

    $$(".finder__option", finderStage).forEach((btn) =>
      btn.addEventListener("click", () => {
        finderState.answers[btn.dataset.key] = btn.dataset.value;
        setTimeout(() => {
          finderState.step += 1;
          paintFinder();
        }, reduced ? 0 : 180);
      })
    );
    const back = $("#finderBack");
    if (back)
      back.addEventListener("click", () => {
        finderState.step = Math.max(0, finderState.step - 1);
        paintFinder();
      });
  }

  function paintFinderResult() {
    const a = finderState.answers;
    const result = FINDER.results[a.goal] || FINDER.results.health;
    const coachId = (FINDER.coachBias[a.goal] || {})[a.session] || "amir";
    const coach = COACHES.find((c) => c.id === coachId) || COACHES[0];
    const picked = Object.entries(a)
      .map(([k, v]) => {
        const s = FINDER.steps.find((x) => x.key === k);
        const o = s && s.options.find((x) => x.id === v);
        return o ? { label: s.question.replace("؟", ""), value: o.label } : null;
      })
      .filter(Boolean);

    finderLabel.textContent = "مسیر پیشنهادی شما";
    finderStage.innerHTML = `
      <div class="finder__result">
        <div>
          <p class="eyebrow eyebrow--plain">نتیجه‌ی ارزیابی</p>
          <h3>${result.title}</h3>
          <p>${result.desc}</p>
          <div class="finder__coach">
            <div class="avatar">${avatarSVG(coach)}</div>
            <div>
              <b>${coach.name}</b>
              <span>${coach.role} · سانس ${coach.session}</span>
            </div>
          </div>
        </div>
        <div class="finder__plan">
          <div class="finder__plan-row"><span>رشته‌های پیشنهادی</span><b>${result.disciplines
            .map((id) => (DISCIPLINES.find((d) => d.id === id) || {}).name)
            .join(" · ")}</b></div>
          <div class="finder__plan-row"><span>برنامه هفتگی</span><b>${result.plan}</b></div>
          <div class="finder__plan-row"><span>برآورد هزینه</span><b>${result.price}</b></div>
          <div class="finder__plan-row"><span>جلسه اول</span><b>رایگان</b></div>
          <a class="btn btn--plate btn--block" href="#booking" id="finderBook">
            <span class="btn__label">رزرو جلسه آزمایشی</span>
          </a>
          <button class="btn btn--ghost btn--block" type="button" id="finderRestart">
            <span class="btn__label">شروع دوباره</span>
          </button>
        </div>
      </div>
      <div class="finder__nav">
        <button class="finder__back" type="button" id="finderBack">${icon(
          "arrowRight"
        )} گام قبل</button>
        <div class="finder__chips">
          ${picked.map((p) => `<span class="chip-static">${p.value}</span>`).join("")}
        </div>
      </div>`;

    $("#finderBack").addEventListener("click", () => {
      finderState.step = FINDER.steps.length - 1;
      paintFinder();
    });
    $("#finderRestart").addEventListener("click", () => {
      finderState.step = 0;
      finderState.answers = {};
      paintFinder();
    });
    $("#finderBook").addEventListener("click", () => {
      prefillBooking({
        gender: a.session,
        discipline: result.disciplines[0],
        time: a.session === "women" ? "morning" : "evening"
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * آواتار تصویری مربیان
   * ------------------------------------------------------------------ */
  function avatarSVG(coach) {
    const a = coach.avatar;
    const gid = "ag-" + coach.id;
    const hairs = {
      short: `<path d="M31 40a19 19 0 0 1 38 0c0-4-2-8-5-9-4 3-10 4-14 4s-10-1-14-4c-3 1-5 5-5 9z" fill="${a.tone}"/>`,
      bun: `<path d="M31 40a19 19 0 0 1 38 0c0-4-2-8-5-9-4 3-10 4-14 4s-10-1-14-4c-3 1-5 5-5 9z" fill="${a.tone}"/><circle cx="50" cy="17" r="7.5" fill="${a.tone}"/>`,
      long: `<path d="M30 40a20 20 0 0 1 40 0c0-5-3-9-6-10-4 3-10 4-14 4s-10-1-14-4c-3 1-6 5-6 10z" fill="${
        a.tone
      }"/><path d="M29 38v24c0 5 4 7 8 7s7-3 7-8V37z" fill="${a.tone}"/><path d="M71 38v24c0 5-4 7-8 7s-7-3-7-8V37z" fill="${
        a.tone
      }"/>`,
      fade: `<path d="M32 38a18 18 0 0 1 36 0c0-4-2-7-4-8-4 3-10 4-14 4s-10-1-14-4c-2 1-4 4-4 8z" fill="${
        a.tone
      }"/>`,
      ponytail: `<path d="M31 40a19 19 0 0 1 38 0c0-4-2-8-5-9-4 3-10 4-14 4s-10-1-14-4c-3 1-5 5-5 9z" fill="${
        a.tone
      }"/><path d="M70 40c9 3 13 12 11 24l-7-3c1-9-1-16-6-19z" fill="${a.tone}"/>`
    };
    return `<svg viewBox="0 0 100 100" role="img" aria-label="${coach.name}">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${a.accent}" stop-opacity=".38"/>
          <stop offset="1" stop-color="${a.accent}" stop-opacity=".08"/>
        </linearGradient>
        <clipPath id="cp-${gid}"><circle cx="50" cy="50" r="50"/></clipPath>
      </defs>
      <g clip-path="url(#cp-${gid})">
        <circle cx="50" cy="50" r="50" fill="url(#${gid})"/>
        <circle cx="50" cy="50" r="49" fill="none" stroke="${a.accent}" stroke-opacity=".22" stroke-width="2"/>
        <path d="M10 100c8-20 22-29 40-29s32 9 40 29z" fill="${a.accent}" fill-opacity=".85"/>
        <path d="M34 100c0-14 7-22 16-22s16 8 16 22z" fill="#ffffff" fill-opacity=".14"/>
        <rect x="43" y="44" width="14" height="18" rx="7" fill="${a.skin}" opacity=".85"/>
        <circle cx="50" cy="36" r="18" fill="${a.skin}"/>
        ${hairs[a.hair] || hairs.short}
        <circle cx="43.5" cy="37" r="1.7" fill="#2a2018"/>
        <circle cx="56.5" cy="37" r="1.7" fill="#2a2018"/>
        <path d="M45.5 44q4.5 3.4 9 0" stroke="#2a2018" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------------ *
   * برنامه سانس‌ها
   * ------------------------------------------------------------------ */
  const dayMap = { 6: "sat", 0: "sun", 1: "mon", 2: "tue", 3: "wed", 4: "thu", 5: "fri" };
  const schedState = { gender: "women", day: dayMap[new Date().getDay()] || "sat" };
  const daysRow = $("#daysRow");
  const schedGrid = $("#schedGrid");

  function renderDays() {
    daysRow.innerHTML = DAYS.map(
      (d) => `<button class="day" type="button" data-day="${d.id}" aria-pressed="${
        d.id === schedState.day ? "true" : "false"
      }">${d.name}<small>${d.id.toUpperCase()}</small></button>`
    ).join("");
    $$(".day", daysRow).forEach((b) =>
      b.addEventListener("click", () => {
        schedState.day = b.dataset.day;
        $$(".day", daysRow).forEach((x) =>
          x.setAttribute("aria-pressed", String(x.dataset.day === schedState.day))
        );
        renderSchedule();
      })
    );
  }

  const ZONES = {
    yoga: "استودیو یوگا",
    pilates: "استودیو پیلاتس",
    boxing: "سالن رزمی",
    fitness: "سالن عملکردی",
    bodybuilding: "سالن وزنه آزاد",
    gymnastics: "سالن ژیمناستیک",
    free: "تمام سالن‌ها"
  };

  function timeKey(start) {
    const h = parseInt(digits(start).slice(0, 2), 10);
    if (h < 11) return "morning";
    if (h < 15) return "midday";
    if (h < 19) return "evening";
    return "night";
  }

  function renderSchedule() {
    const data = SCHEDULE[schedState.gender];
    const list = data.days[schedState.day] || [];
    $("#schedRange").textContent = data.range;
    $("#schedNote").textContent = data.note;
    schedGrid.innerHTML = list
      .map((s, i) => {
        const [start, end, title, coach, disciplineId, cap, filled, level] = s;
        const disc = DISCIPLINES.find((d) => d.id === disciplineId);
        const isFree = disciplineId === "free";
        const remain = Math.max(0, cap - filled);
        const pct = Math.round((filled / cap) * 100);
        return `
        <article class="slot${isFree ? " slot--free" : ""}" style="animation-delay:${i * 55}ms">
          <div class="slot__time">
            <b>${start}</b>
            <span>${end}</span>
          </div>
          <div class="slot__main">
            <h3 class="slot__title">
              ${title}
              <span class="slot__tag">${isFree ? "آزاد" : disc ? disc.name : "کلاس"}</span>
            </h3>
            <div class="slot__meta">
              <span>${icon("user")} ${coach}</span>
              <span>${icon("clock")} سطح: ${level}</span>
              <span>${icon("pin")} ${ZONES[disciplineId] || "سالن اصلی"}</span>
            </div>
          </div>
          <div class="slot__cap">
            <div class="slot__capbar"><i style="width:${pct}%"></i></div>
            <span>${fa(remain)} صندلی خالی از ${fa(cap)}</span>
          </div>
          <div class="slot__cta">
            <button class="btn btn--plate btn--sm" type="button" data-book='${JSON.stringify({
              gender: schedState.gender,
              discipline: isFree ? "" : disciplineId,
              time: timeKey(start),
              title
            })}'>
              <span class="btn__label">${isFree ? "ثبت حضور" : "رزرو کلاس"}</span>
            </button>
          </div>
        </article>`;
      })
      .join("");

    $$("[data-book]", schedGrid).forEach((btn) =>
      btn.addEventListener("click", () => {
        let payload = {};
        try {
          payload = JSON.parse(btn.dataset.book);
        } catch (e) {}
        prefillBooking(payload);
      })
    );
    observeReveals(schedGrid);
  }

  bindSegmented($("#genderSwitch"), $("#genderThumb"), (btn) => {
    schedState.gender = btn.dataset.gender;
    renderSchedule();
  });

  /* ------------------------------------------------------------------ *
   * کاتالوگ تجهیزات
   * ------------------------------------------------------------------ */
  const eqGrid = $("#eqGrid");
  const catFilters = $("#catFilters");
  const eqCount = $("#eqCount");
  const eqSearchInput = $("#eqSearchInput");
  const eqSearch = $("#eqSearch");
  const eqSuggest = $("#eqSuggest");
  const eqSort = $("#eqSort");
  const eqMore = $("#eqMore");
  const FAV_KEY = "poulad-favs";

  const eqState = {
    category: "all",
    query: "",
    sort: "featured",
    favOnly: false,
    limit: 9,
    favs: store.get(FAV_KEY, [])
  };

  function favIcon(active) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">${
      active
        ? '<path d="M4 9v6M20 9v6M7 6v12M17 6v12M7 12h10"/>'
        : '<path d="M4 9v6M20 9v6M7 6v12M17 6v12M7 12h10"/>'
    }</svg>`;
  }

  function renderFilters() {
    catFilters.innerHTML =
      CATEGORIES.map(
        (c) =>
          `<button class="filter" type="button" data-cat="${c.id}" aria-pressed="${
            c.id === eqState.category ? "true" : "false"
          }">${c.name}</button>`
      ).join("") +
      `<button class="filter filter--fav" type="button" data-fav="1" aria-pressed="${eqState.favOnly}">${
        icon("dumbbell")
      } علاقه‌مندی‌ها (<span id="favCount">${fa(eqState.favs.length)}</span>)</button>`;

    $$("[data-cat]", catFilters).forEach((b) =>
      b.addEventListener("click", () => {
        eqState.category = b.dataset.cat;
        eqState.limit = 9;
        $$("[data-cat]", catFilters).forEach((x) =>
          x.setAttribute("aria-pressed", String(x.dataset.cat === eqState.category))
        );
        renderEquipment();
      })
    );
    $("[data-fav]", catFilters).addEventListener("click", () => {
      eqState.favOnly = !eqState.favOnly;
      eqState.limit = 9;
      $("[data-fav]", catFilters).setAttribute("aria-pressed", String(eqState.favOnly));
      renderEquipment();
    });
  }

  function filteredEquipment() {
    const q = eqSearchInput.value.trim().toLowerCase();
    let list = EQUIPMENT.filter((e) => {
      if (eqState.category !== "all" && e.category !== eqState.category) return false;
      if (eqState.favOnly && !eqState.favs.includes(e.id)) return false;
      if (q) {
        const haystack = [e.name, e.en, e.summary, e.zone, e.brand, e.category]
          .concat(e.benefits, e.muscles, e.tags)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    const sorters = {
      featured: (a, b) => (b.featured - a.featured) || (b.popularity - a.popularity),
      popular: (a, b) => parseFloat(digits(b.rating)) - parseFloat(digits(a.rating)),
      reviews: (a, b) => b.reviews - a.reviews,
      name: (a, b) => a.name.localeCompare(b.name, "fa")
    };
    return list.sort(sorters[eqState.sort] || sorters.featured);
  }

  function renderEquipment() {
    const list = filteredEquipment();
    const shown = list.slice(0, eqState.limit);
    eqCount.innerHTML = `نمایش <b>${fa(shown.length)}</b> از <b>${fa(list.length)}</b> دستگاه`;

    if (!shown.length) {
      eqGrid.innerHTML = `<div class="catalog__empty" style="grid-column:1/-1">
        <b>دستگاهی پیدا نشد</b>
        عبارت جست‌وجو یا فیلتر را تغییر دهید.
      </div>`;
      eqMore.style.display = "none";
      return;
    }

    eqGrid.innerHTML = shown
      .map((e, i) => {
        const isFav = eqState.favs.includes(e.id);
        return `
        <article class="eq" style="animation-delay:${(i % 3) * 70}ms" data-id="${e.id}">
          <div class="eq__art">
            ${e.art}
            <div class="eq__badges">
              ${e.featured ? '<span class="eq__badge eq__badge--hot">پیشنهاد مربیان</span>' : ""}
              <span class="eq__badge">${e.count}</span>
            </div>
            <button class="eq__fav" type="button" data-fav="${e.id}" aria-pressed="${isFav}" aria-label="${
          isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
        }">${favIcon(isFav)}</button>
          </div>
          <div class="eq__body">
            <p class="eq__cat">${e.en}</p>
            <h3 class="eq__name">${e.name}</h3>
            <p class="eq__summary">${e.summary}</p>
            <div class="eq__meta">${e.muscles
              .slice(0, 3)
              .map((m) => `<span class="eq__chip">${m}</span>`)
              .join("")}</div>
            <div class="eq__foot">
              <span class="eq__rating">${icon("star")} ${e.rating}
                <span class="muted">(${fa(e.reviews)})</span>
              </span>
              <button class="eq__more" type="button" data-open="${e.id}">
                جزئیات و فواید ${icon("arrowLeft")}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    eqMore.style.display = list.length > shown.length ? "flex" : "none";

    $$("[data-open]", eqGrid).forEach((b) =>
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openEquipment(b.dataset.open);
      })
    );
    $$(".eq", eqGrid).forEach((card) =>
      card.addEventListener("click", (ev) => {
        if (ev.target.closest("[data-fav]")) return;
        openEquipment(card.dataset.id);
      })
    );
    $$("[data-fav]", eqGrid).forEach((b) =>
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        toggleFav(b.dataset.fav);
      })
    );
    observeStagger($$(".eq", eqGrid));
  }

  function observeStagger(items) {
    if (!items.length) return;
    if (reduced || !revealObserver) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    items.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              obs.disconnect();
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );
      io.observe(el);
    });
  }

  function toggleFav(id) {
    const i = eqState.favs.indexOf(id);
    const item = EQUIPMENT.find((e) => e.id === id);
    if (i > -1) {
      eqState.favs.splice(i, 1);
      toast(`${item.name} از علاقه‌مندی‌ها حذف شد`, "info");
    } else {
      eqState.favs.push(id);
      toast(`${item.name} به علاقه‌مندی‌ها اضافه شد`);
    }
    store.set(FAV_KEY, eqState.favs);
    const fc = $("#favCount");
    if (fc) fc.textContent = fa(eqState.favs.length);
    renderEquipment();
  }

  function openEquipment(id) {
    const e = EQUIPMENT.find((x) => x.id === id);
    if (!e) return;
    const similar = EQUIPMENT.filter(
      (x) => x.category === e.category && x.id !== e.id
    ).slice(0, 3);
    openModal(
      `<div class="modal__body">
        <div class="modal__visual">${e.art}</div>
        <div class="modal__content">
          <p class="modal__eyebrow">${e.en} · ${
        (CATEGORIES.find((c) => c.id === e.category) || {}).name
      }</p>
          <h3 id="modalTitle">${e.name}</h3>
          <p class="modal__text">${e.how}</p>
          <div class="modal__section">
            <h4>${icon("target")} فواید اصلی</h4>
            <ul class="modal__list">${e.benefits.map((b) => `<li>${b}</li>`).join("")}</ul>
          </div>
          <div class="modal__section">
            <h4>${icon("muscle")} عضلات درگیر</h4>
            <div class="eq__meta">${e.muscles
              .map((m) => `<span class="eq__chip">${m}</span>`)
              .join("")}</div>
          </div>
          <dl class="modal__specs">
            <div class="modal__spec"><dt>تعداد در باشگاه</dt><dd>${e.count}</dd></div>
            <div class="modal__spec"><dt>محل قرارگیری</dt><dd>${e.zone}</dd></div>
            <div class="modal__spec"><dt>سطح مناسب</dt><dd>${e.level}</dd></div>
            <div class="modal__spec"><dt>امتیاز اعضا</dt><dd>${e.rating} (${fa(
        e.reviews
      )} نظر)</dd></div>
          </dl>
          <div class="modal__note">${icon("info")}<span><b>نکته ایمنی:</b> ${e.safety}</span></div>
          ${
            similar.length
              ? `<div class="modal__section">
                  <h4>${icon("dumbbell")} دستگاه‌های مشابه</h4>
                  <div class="eq__meta">${similar
                    .map(
                      (s) =>
                        `<button class="eq__chip" type="button" data-jump="${s.id}" style="cursor:pointer">${s.name}</button>`
                    )
                    .join("")}</div>
                </div>`
              : ""
          }
          <div class="modal__actions">
            <button class="btn btn--plate btn--sm" type="button" data-favmodal="${e.id}">
              <span class="btn__label">${
                eqState.favs.includes(e.id) ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
              }</span>
            </button>
            <a class="btn btn--ghost btn--sm" href="#booking" data-close-modal>
              <span class="btn__label">رزرو جلسه آزمایشی</span>
            </a>
          </div>
        </div>
      </div>`,
      e.name
    );

    $$("[data-jump]", modalContent).forEach((b) =>
      b.addEventListener("click", () => openEquipment(b.dataset.jump))
    );
    const favBtn = $("[data-favmodal]", modalContent);
    if (favBtn)
      favBtn.addEventListener("click", () => {
        toggleFav(e.id);
        favBtn.querySelector(".btn__label").textContent = eqState.favs.includes(e.id)
          ? "حذف از علاقه‌مندی‌ها"
          : "افزودن به علاقه‌مندی‌ها";
      });
    $$("[data-close-modal]", modalContent).forEach((b) =>
      b.addEventListener("click", closeModal)
    );
  }

  /* جست‌وجو */
  function updateSuggest() {
    const q = eqSearchInput.value.trim().toLowerCase();
    eqSearch.classList.toggle("has-value", q.length > 0);
    if (!q) {
      eqSuggest.classList.remove("is-open");
      eqSuggest.innerHTML = "";
      eqSearchInput.setAttribute("aria-expanded", "false");
      return;
    }
    const matches = EQUIPMENT.filter((e) =>
      [e.name, e.en, ...e.muscles, ...e.tags, ...e.benefits, e.summary]
        .join(" ")
        .toLowerCase()
        .includes(q)
    ).slice(0, 5);
    if (!matches.length) {
      eqSuggest.classList.remove("is-open");
      eqSuggest.innerHTML = "";
      return;
    }
    eqSuggest.innerHTML = matches
      .map(
        (e) =>
          `<button type="button" role="option" data-pick="${e.name}"><span>${e.name}</span><small>${
            (CATEGORIES.find((c) => c.id === e.category) || {}).name
          }</small></button>`
      )
      .join("");
    eqSuggest.classList.add("is-open");
    eqSearchInput.setAttribute("aria-expanded", "true");
    $$("[data-pick]", eqSuggest).forEach((b) =>
      b.addEventListener("click", () => {
        eqSearchInput.value = b.dataset.pick;
        eqSuggest.classList.remove("is-open");
        renderEquipment();
        toast(`نتایج برای «${b.dataset.pick}»`, "info");
      })
    );
  }

  let searchTimer;
  eqSearchInput.addEventListener("input", () => {
    eqState.limit = 9;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      updateSuggest();
      renderEquipment();
    }, 160);
  });
  eqSearchInput.addEventListener("focus", updateSuggest);
  document.addEventListener("click", (e) => {
    if (!eqSearch.contains(e.target)) {
      eqSuggest.classList.remove("is-open");
      eqSearchInput.setAttribute("aria-expanded", "false");
    }
  });
  $("#eqSearchClear").addEventListener("click", () => {
    eqSearchInput.value = "";
    eqSearch.classList.remove("has-value");
    eqSuggest.classList.remove("is-open");
    eqState.limit = 9;
    renderEquipment();
    eqSearchInput.focus();
  });
  eqSort.addEventListener("change", () => {
    eqState.sort = eqSort.value;
    renderEquipment();
  });
  eqMore.addEventListener("click", () => {
    eqState.limit += 6;
    renderEquipment();
  });

  /* ------------------------------------------------------------------ *
   * مربیان
   * ------------------------------------------------------------------ */
  const coachGrid = $("#coachGrid");
  let coachFilter = "all";

  function renderCoaches() {
    const list = COACHES.filter((c) => coachFilter === "all" || c.gender === coachFilter);
    coachGrid.innerHTML = list
      .map(
        (c, i) => `
      <article class="coach reveal" style="--d:${(i % 3) * 70}ms" data-id="${c.id}">
        <span class="coach__session coach__session--${c.gender}">سانس ${c.session}</span>
        <div class="coach__top">
          <div class="avatar">${avatarSVG(c)}</div>
          <div>
            <h3 class="coach__name">${c.name}</h3>
            <p class="coach__role">${c.role}</p>
            <span class="coach__rating">${icon("star")} ${c.rating} · ${fa(
          c.reviews
        )} نظر · ${c.exp} تجربه</span>
          </div>
        </div>
        <p class="coach__bio">${c.bio}</p>
        <div class="coach__tags">${c.tags
          .map((t) => `<span class="eq__chip">${t}</span>`)
          .join("")}</div>
        <div class="coach__foot">
          <span class="coach__price">
            <b>${c.price} تومان</b>
            <span>هر جلسه خصوصی ۱:۱</span>
          </span>
          <div style="display:flex;gap:.4rem">
            <button class="btn btn--ghost btn--sm" type="button" data-profile="${c.id}">
              <span class="btn__label">پروفایل</span>
            </button>
            <button class="btn btn--plate btn--sm" type="button" data-hire="${c.id}">
              <span class="btn__label">رزرو</span>
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-profile]", coachGrid).forEach((b) =>
      b.addEventListener("click", () => openCoach(b.dataset.profile))
    );
    $$("[data-hire]", coachGrid).forEach((b) =>
      b.addEventListener("click", () => {
        const c = COACHES.find((x) => x.id === b.dataset.hire);
        prefillBooking({ gender: c.gender, coach: c.name });
      })
    );
    observeReveals(coachGrid);
  }

  function openCoach(id) {
    const c = COACHES.find((x) => x.id === id);
    if (!c) return;
    openModal(
      `<div class="modal__content" style="grid-column:1/-1">
        <div class="coach-modal__top">
          <div class="avatar">${avatarSVG(c)}</div>
          <div>
            <h3 id="modalTitle">${c.name}</h3>
            <p class="modal__eyebrow">${c.role}</p>
            <span class="coach__rating">${icon("star")} ${c.rating} · ${fa(
        c.reviews
      )} نظر · ${c.exp} تجربه</span>
          </div>
        </div>
        <p class="modal__text">${c.bio}</p>
        <div class="modal__section">
          <h4>${icon("shield")} مدارک و گواهی‌ها</h4>
          <ul class="modal__list">${c.certs.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="modal__section">
          <h4>${icon("target")} تمرکز اصلی</h4>
          <p class="modal__text">${c.focus}</p>
        </div>
        <dl class="modal__specs">
          <div class="modal__spec"><dt>جلسه خصوصی ۱:۱</dt><dd>${c.price} تومان</dd></div>
          <div class="modal__spec"><dt>سانس</dt><dd>${c.session}</dd></div>
          <div class="modal__spec"><dt>نیمه‌خصوصی ۲:۱</dt><dd>۴۹۰٬۰۰۰ تومان</dd></div>
          <div class="modal__spec"><dt>پکیج ۱۰ جلسه</dt><dd>۶٬۸۰۰٬۰۰۰ تومان</dd></div>
        </dl>
        <div class="modal__actions">
          <button class="btn btn--plate btn--sm" type="button" data-hiremodal="${c.id}">
            <span class="btn__label">رزرو جلسه خصوصی</span>
          </button>
          <a class="btn btn--ghost btn--sm" href="#schedule" data-close-modal>
            <span class="btn__label">دیدن برنامه کلاس‌ها</span>
          </a>
        </div>
      </div>`,
      c.name
    );
    $("[data-hiremodal]", modalContent).addEventListener("click", () => {
      closeModal();
      prefillBooking({ gender: c.gender, coach: c.name });
    });
    $$("[data-close-modal]", modalContent).forEach((b) =>
      b.addEventListener("click", closeModal)
    );
  }

  $$("#coachFilters .filter").forEach((b) =>
    b.addEventListener("click", () => {
      coachFilter = b.dataset.gender;
      $$("#coachFilters .filter").forEach((x) =>
        x.setAttribute("aria-pressed", String(x.dataset.gender === coachFilter))
      );
      renderCoaches();
    })
  );

  /* ------------------------------------------------------------------ *
   * تعرفه‌ها
   * ------------------------------------------------------------------ */
  const plansGrid = $("#plansGrid");
  const periodState = { id: "1" };

  function renderPlans() {
    const period = PLAN_PERIODS.find((p) => p.id === periodState.id) || PLAN_PERIODS[0];
    plansGrid.innerHTML = PLANS.map((p) => {
      const months = +period.id;
      const total = Math.round((p.price * months * period.factor) / 50000) * 50000;
      const monthly = Math.round(total / months / 50000) * 50000;
      return `
      <article class="plan${p.featured ? " plan--featured" : ""} reveal">
        ${p.featured ? '<span class="plan__ribbon">محبوب‌ترین</span>' : ""}
        <p class="plan__en">${p.en}</p>
        <h3 class="plan__name">${p.name}</h3>
        <p class="plan__tagline">${p.tagline}</p>
        <div class="plan__price">
          <b>${money(monthly)}</b>
          <span>تومان / ماه</span>
        </div>
        <p class="plan__note">${period.id !== "1" ? period.note : ""}</p>
        <p class="plan__desc">${p.desc}</p>
        <ul class="plan__list">
          ${p.features.map((f) => `<li>${icon("check")}<span>${f}</span></li>`).join("")}
        </ul>
        <a class="btn ${p.featured ? "btn--plate" : "btn--grip"}" href="#booking" data-plan="${p.id}">
          <span class="btn__label">${p.featured ? "شروع عضویت" : `انتخاب ${p.name}`}</span>
        </a>
        <p class="muted" style="font-size:var(--fs-xs);margin-top:.35rem">
          مجموع ${period.name}: <b class="num">${money(total)}</b> تومان
        </p>
      </article>`;
    }).join("");
    observeReveals(plansGrid);
  }

  bindSegmented($("#periodSwitch"), $("#periodThumb"), (btn) => {
    periodState.id = btn.dataset.period;
    renderPlans();
  });

  function renderTables() {
    $("#tablesWrap").innerHTML = PRICE_TABLES.map(
      (t) => `
      <div class="table-card reveal">
        <div class="table-card__head">${icon(t.icon)} ${t.title}</div>
        <table>
          <tbody>
            ${t.rows
              .map(
                (r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`
    ).join("");
    observeReveals($("#tablesWrap"));

    const table = $("#compareTable");
    table.innerHTML = `
      <thead><tr>${COMPARISON.head
        .map((h, i) => `<th scope="col"${i === 0 ? "" : ""}>${h}</th>`)
        .join("")}</tr></thead>
      <tbody>
        ${COMPARISON.rows
          .map(
            (row) =>
              `<tr><td>${row[0]}</td>${row[1]
                .map((v) => {
                  if (v === true)
                    return `<td><span class="yes">${icon(
                      "check"
                    )}</span><span class="visually-hidden">دارد</span></td>`;
                  if (v === false) return `<td><span class="no">—</span></td>`;
                  return `<td>${v}</td>`;
                })
                .join("")}</tr>`
          )
          .join("")}
      </tbody>`;
  }

  /* ------------------------------------------------------------------ *
   * گالری و لایت‌باکس
   * ------------------------------------------------------------------ */
  const galleryGrid = $("#galleryGrid");
  let lbIndex = 0;

  function renderGallery() {
    galleryGrid.innerHTML = GALLERY.map(
      (g, i) => `
      <button class="shot reveal" type="button" style="--d:${(i % 4) * 60}ms" data-index="${i}" aria-label="نمایش تصویر ${
        g.caption
      }">
        <img src="${g.src}" alt="${g.alt}" loading="lazy" decoding="async">
        <span class="shot__cap"><b>${g.caption}</b><span>${g.tag}</span></span>
      </button>`
    ).join("");
    $$(".shot", galleryGrid).forEach((b) =>
      b.addEventListener("click", () => {
        lbIndex = +b.dataset.index;
        showLightbox();
        openLightbox();
      })
    );
    observeReveals(galleryGrid);
  }

  function showLightbox() {
    const g = GALLERY[lbIndex];
    $("#lbImage").src = g.src;
    $("#lbImage").alt = g.alt;
    $("#lbTitle").textContent = g.caption;
    $("#lbIndex").textContent = `${fa(lbIndex + 1)} از ${fa(GALLERY.length)}`;
  }
  function lbStep(dir) {
    lbIndex = (lbIndex + dir + GALLERY.length) % GALLERY.length;
    showLightbox();
  }
  $("#lbPrev").addEventListener("click", () => lbStep(-1));
  $("#lbNext").addEventListener("click", () => lbStep(1));

  /* ------------------------------------------------------------------ *
   * نظرات
   * ------------------------------------------------------------------ */
  const reviewsTrack = $("#reviewsTrack");
  let revIndex = 0;
  let revTimer;

  function renderReviews() {
    reviewsTrack.innerHTML = TESTIMONIALS.map(
      (t) => `
      <article class="review">
        <svg class="quote-mark" viewBox="0 0 40 32" fill="currentColor" aria-hidden="true"><path d="M0 32V18C0 8 6 1 16 0v6c-5 1-8 4-8 8h8v18zM24 32V18C24 8 30 1 40 0v6c-5 1-8 4-8 8h8v18z"/></svg>
        ${stars(t.rating)}
        <p class="review__text">${t.text}</p>
        <div class="review__who">
          <span class="avatar" style="width:46px;height:46px">${avatarSVG(
            Object.assign({}, COACHES[0], {
              id: "rv-" + t.name.replace(/\s/g, ""),
              avatar: { hair: "short", tone: "#3A2C22", skin: "#E4C6A6", accent: "#ff5a1f" }
            })
          )}</span>
          <span><b>${t.name}</b><span>${t.meta}</span></span>
        </div>
      </article>`
    ).join("");
    $("#revDots").innerHTML = TESTIMONIALS.map(
      (_, i) =>
        `<button class="reviews__dot" type="button" role="tab" aria-label="نظر ${fa(
          i + 1
        )}" aria-selected="${i === 0}" data-i="${i}"></button>`
    ).join("");
    $$(".reviews__dot").forEach((d) =>
      d.addEventListener("click", () => goReview(+d.dataset.i))
    );
    goReview(0);
    startAutoReview();
  }
  function goReview(i) {
    revIndex = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    reviewsTrack.style.transform = `translateX(${(revIndex / TESTIMONIALS.length) * 100}%)`;
    $$(".reviews__dot").forEach((d, idx) =>
      d.setAttribute("aria-selected", String(idx === revIndex))
    );
  }
  function startAutoReview() {
    if (reduced) return;
    clearInterval(revTimer);
    revTimer = setInterval(() => goReview(revIndex + 1), 7000);
  }
  const reviewBox = $(".reviews__viewport");
  reviewBox.addEventListener("mouseenter", () => clearInterval(revTimer));
  reviewBox.addEventListener("mouseleave", startAutoReview);
  $("#revPrev").addEventListener("click", () => goReview(revIndex - 1));
  $("#revNext").addEventListener("click", () => goReview(revIndex + 1));

  /* ------------------------------------------------------------------ *
   * سؤالات متداول
   * ------------------------------------------------------------------ */
  function renderFaq() {
    $("#faqList").innerHTML = FAQS.map(
      (f, i) => `
      <div class="faq__item">
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="fa-${i}" id="fq-${i}">
          <span>${f.q}</span>
          <span class="faq__icon" aria-hidden="true"></span>
        </button>
        <div class="faq__a" id="fa-${i}" role="region" aria-labelledby="fq-${i}">
          <div>${f.a}</div>
        </div>
      </div>`
    ).join("");
    $$(".faq__q").forEach((btn) =>
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        const open = btn.getAttribute("aria-expanded") === "true";
        $$(".faq__q").forEach((b) => {
          if (b === btn) return;
          b.setAttribute("aria-expanded", "false");
          const p = document.getElementById(b.getAttribute("aria-controls"));
          if (p) p.style.height = "0px";
        });
        btn.setAttribute("aria-expanded", String(!open));
        panel.style.height = open ? "0px" : panel.scrollHeight + "px";
      })
    );
    window.addEventListener("resize", () => {
      $$(".faq__q[aria-expanded='true']").forEach((btn) => {
        const p = document.getElementById(btn.getAttribute("aria-controls"));
        if (p) p.style.height = p.scrollHeight + "px";
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * فرم رزرو
   * ------------------------------------------------------------------ */
  const form = $("#bookingForm");
  const formSuccess = $("#formSuccess");

  function setInvalid(field, invalid) {
    field.classList.toggle("is-invalid", invalid);
    const input = field.querySelector("input, select, textarea");
    if (input) input.setAttribute("aria-invalid", String(invalid));
  }

  function validate() {
    let ok = true;
    const name = $("#f-name");
    const phone = $("#f-phone");
    const gender = $("#f-gender");
    const consent = $("#f-consent");

    const nameOk = name.value.trim().length >= 3;
    setInvalid(name.closest(".field"), !nameOk);
    ok = ok && nameOk;

    const phoneDigits = digits(phone.value);
    const phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 11;
    setInvalid(phone.closest(".field"), !phoneOk);
    ok = ok && phoneOk;

    const genderOk = !!gender.value;
    setInvalid(gender.closest(".field"), !genderOk);
    ok = ok && genderOk;

    const consentOk = consent.checked;
    $("#consentField").classList.toggle("is-invalid", !consentOk);
    ok = ok && consentOk;

    return ok;
  }

  $$("#bookingForm input, #bookingForm select").forEach((el) =>
    el.addEventListener("input", () => {
      const field = el.closest(".field");
      if (field && field.classList.contains("is-invalid")) setInvalid(field, false);
    })
  );
  $("#f-consent").addEventListener("change", () =>
    $("#consentField").classList.remove("is-invalid")
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) {
      toast("لطفاً فیلدهای مشخص‌شده را اصلاح کنید.", "info");
      const firstInvalid = $(".field.is-invalid input, .field.is-invalid select");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const name = $("#f-name").value.trim();
    form.style.display = "none";
    formSuccess.classList.add("is-visible");
    toast(`${name} عزیز، درخواست شما ثبت شد`);
    scrollToEl(formSuccess, "center");
  });

  $("#formReset").addEventListener("click", () => {
    form.reset();
    formSuccess.classList.remove("is-visible");
    form.style.display = "grid";
    $("#f-name").focus();
  });

  function prefillBooking(payload) {
    if (!payload) return;
    if (payload.gender) $("#f-gender").value = payload.gender;
    if (payload.discipline) $("#f-discipline").value = payload.discipline;
    if (payload.time) $("#f-time").value = payload.time;
    const msg = $("#f-message");
    if (payload.title && !msg.value) msg.value = `ثبت‌نام در «${payload.title}»`;
    if (payload.coach && !msg.value) msg.value = `درخواست جلسه خصوصی با ${payload.coach}`;
    scrollToEl(document.getElementById("booking"), "start");
    setTimeout(() => $("#f-name").focus({ preventScroll: true }), reduced ? 0 : 700);
    toast("فرم رزرو برای شما آماده شد — فقط نام و شماره تماس را وارد کنید.", "info");
  }
  window.pouladPrefill = prefillBooking;

  /* ------------------------------------------------------------------ *
   * تزریق اطلاعات سایت
   * ------------------------------------------------------------------ */
  function injectSiteInfo() {
    $("#announceText").textContent = ANNOUNCEMENT.text;
    $("#announceCta").textContent = ANNOUNCEMENT.cta;
    $("#announceCta").href = ANNOUNCEMENT.href;

    const set = (id, value) => {
      const el = $(id);
      if (el) el.textContent = value;
    };
    set("#drawerPhone", SITE.contact.phone);
    set("#drawerHours", SITE.hours.women);
    set("#drawerHoursMen", SITE.hours.men);
    set("#contactPhone", SITE.contact.phone);
    set("#contactWhatsapp", SITE.contact.whatsapp);
    set("#contactInstagram", SITE.contact.instagram);
    set("#contactEmail", SITE.contact.email);
    set("#hoursWomen", "۷:۰۰ — ۱۵:۰۰");
    set("#hoursMen", "۱۵:۳۰ — ۲۳:۰۰");
    set("#footerPhone", SITE.contact.phone);
    set("#footerAddress", SITE.contact.addressShort);
    set("#footerHours", SITE.hours.women);
    set("#footerHoursMen", SITE.hours.men);
    set("#footerSupport", SITE.contact.supportHours);
    set("#footerDesc", $("#footerDesc").textContent.trim());
    set("#year", fa(1405));
    document.title = SITE.seo.title;
  }

  /* ------------------------------------------------------------------ *
   * راه‌اندازی
   * ------------------------------------------------------------------ */
  function init() {
    injectSiteInfo();
    renderDisciplines();
    renderFinder();
    renderDays();
    renderSchedule();
    renderFilters();
    renderEquipment();
    renderCoaches();
    renderPlans();
    renderTables();
    renderGallery();
    renderReviews();
    renderFaq();
    observeReveals();
    onScroll();
    window.addEventListener("resize", () => {
      moveThumb($("#genderSwitch"), $("#genderThumb"));
      moveThumb($("#periodSwitch"), $("#periodThumb"));
    });
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
