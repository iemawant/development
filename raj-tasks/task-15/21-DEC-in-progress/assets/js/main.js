/**
 * RAJ INDUSTRIAL — Client-Side Interactive Engine
 * Zero external dependencies | Accessible | RTL/LTR Aware | Honest Form Handling
 */
(function () {
  "use strict";

  const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  function toPersianDigits(val) {
    return String(val).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  }

  function normalizeDigits(str) {
    return String(str || "")
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     1. RUNTIME CONFIG HYDRATION (Editable without rebuilding!)
     ------------------------------------------------------------------------ */
  function initRuntimeConfig() {
    const cfg = window.RAJ_SITE_CONFIG;
    if (!cfg) return;

    const contact = cfg.contact || {};
    const corp = cfg.corporate || {};
    const hasVerifiedContact =
      Boolean(contact.verified) &&
      Boolean(contact.phoneDisplayFa || contact.phoneDisplayEn || contact.email || contact.addressFa || contact.addressEn);

    // Footer slot
    document.querySelectorAll("[data-runtime-contact-slot]").forEach((el) => {
      const lang = el.getAttribute("data-lang") || "fa";
      if (!hasVerifiedContact) {
        const hours = lang === "fa" ? contact.workingHoursFa : contact.workingHoursEn;
        if (hours) {
          el.innerHTML = `<div><strong>${lang === "fa" ? "ساعات پاسخ‌گویی:" : "Working Hours:"}</strong> ${escapeHtml(hours)}</div>`;
        }
        return;
      }
      const parts = [];
      const phone = lang === "fa" ? contact.phoneDisplayFa : contact.phoneDisplayEn;
      if (phone && contact.phoneTelHref) {
        parts.push(`<div><strong>${lang === "fa" ? "تلفن:" : "Phone:"}</strong> <a href="tel:${escapeHtml(contact.phoneTelHref)}" dir="ltr">${escapeHtml(phone)}</a></div>`);
      }
      if (contact.email) {
        parts.push(`<div><strong>${lang === "fa" ? "ایمیل:" : "Email:"}</strong> <a href="mailto:${escapeHtml(contact.email)}" dir="ltr">${escapeHtml(contact.email)}</a></div>`);
      }
      const addr = lang === "fa" ? contact.addressFa : contact.addressEn;
      if (addr) {
        parts.push(`<div><strong>${lang === "fa" ? "نشانی:" : "Address:"}</strong> ${escapeHtml(addr)}</div>`);
      }
      if (parts.length > 0) el.innerHTML = parts.join("");
    });

    // Contact page card
    document.querySelectorAll("[data-contact-channels-card]").forEach((el) => {
      const lang = el.getAttribute("data-lang") || "fa";
      const hours = lang === "fa" ? contact.workingHoursFa : contact.workingHoursEn;
      const note = lang === "fa" ? contact.responseNoteFa : contact.responseNoteEn;

      const items = [];
      if (hasVerifiedContact) {
        const phone = lang === "fa" ? contact.phoneDisplayFa : contact.phoneDisplayEn;
        if (phone && contact.phoneTelHref) {
          items.push(`<p style="margin:0 0 0.5rem;"><strong>${lang === "fa" ? "تلفن رسمی:" : "Official Phone:"}</strong> <a class="link-arrow" href="tel:${escapeHtml(contact.phoneTelHref)}" dir="ltr">${escapeHtml(phone)}</a></p>`);
        }
        if (contact.email) {
          items.push(`<p style="margin:0 0 0.5rem;"><strong>${lang === "fa" ? "پست الکترونیکی:" : "Official Email:"}</strong> <a class="link-arrow" href="mailto:${escapeHtml(contact.email)}" dir="ltr">${escapeHtml(contact.email)}</a></p>`);
        }
        const addr = lang === "fa" ? contact.addressFa : contact.addressEn;
        if (addr) {
          items.push(`<p style="margin:0 0 0.5rem;"><strong>${lang === "fa" ? "نشانی:" : "Office:"}</strong> ${escapeHtml(addr)}</p>`);
        }
      } else {
        items.push(
          `<p style="margin:0 0 0.65rem;">${
            lang === "fa"
              ? "مطابق خط‌مشی صداقت اطلاعاتی راج اینداستریال، هیچ شماره تماس یا نشانی ساختگی منتشر نمی‌شود. مدیر سایت می‌تواند مشخصات تماس رسمی تیم راج را مستقیماً در فایل <code>config/site-config.js</code> فعال کند."
              : "Per Team RAJ's non-fabrication policy, no placeholder phone numbers or addresses are displayed. Site administrators can enable verified channels directly inside <code>config/site-config.js</code> without rebuilding."
          }</p>`
        );
      }
      if (hours) {
        items.push(`<p style="margin:0 0 0.5rem;"><strong>${lang === "fa" ? "ساعات کاری:" : "Hours:"}</strong> ${escapeHtml(hours)}</p>`);
      }
      if (note) {
        items.push(`<p style="margin:0; font-size:0.86rem; color:var(--ink-muted);">${escapeHtml(note)}</p>`);
      }
      el.innerHTML = items.join("");
    });

    // About corporate slot if verified legal info is configured
    document.querySelectorAll("[data-about-corporate-slot]").forEach((el) => {
      const lang = el.getAttribute("data-lang") || "fa";
      const legalName = lang === "fa" ? corp.legalEntityNameFa : corp.legalEntityNameEn;
      const city = lang === "fa" ? corp.registrationCityFa : corp.registrationCityEn;
      if (legalName) {
        el.innerHTML = `<strong>${escapeHtml(legalName)}</strong>${city ? ` — ${escapeHtml(city)}` : ""}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const drawer = document.querySelector("[data-mobile-drawer]");
    const openBtn = document.querySelector("[data-menu-open]");
    const closeBtn = document.querySelector("[data-menu-close]");
    if (!drawer || !openBtn) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (open && closeBtn) closeBtn.focus();
      if (!open) openBtn.focus();
    }

    openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. INDUSTRY SELECTOR TABS
     ------------------------------------------------------------------------ */
  function initIndustrySelectors() {
    document.querySelectorAll('[data-component="industry-selector"]').forEach((box) => {
      const tabs = Array.from(box.querySelectorAll("[data-tab-target]"));
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const targetId = tab.getAttribute("data-tab-target");
          tabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", active ? "true" : "false");
            const panelId = t.getAttribute("data-tab-target");
            const panel = box.querySelector(`#${CSS.escape(panelId)}`);
            if (panel) panel.hidden = !active;
          });
          const activePanel = box.querySelector(`#${CSS.escape(targetId)}`);
          if (activePanel) activePanel.hidden = false;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. SOLUTION FINDER
     ------------------------------------------------------------------------ */
  function initSolutionFinders() {
    document.querySelectorAll('[data-component="solution-finder"]').forEach((box) => {
      const btns = Array.from(box.querySelectorAll("[data-challenge-filter]"));
      const panels = Array.from(box.querySelectorAll("[data-challenge-panel]"));

      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-challenge-filter");
          btns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          panels.forEach((p) => {
            p.hidden = p.getAttribute("data-challenge-panel") !== id;
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE SYSTEM ARCHITECTURE EXPLORER
     ------------------------------------------------------------------------ */
  function initArchExplorers() {
    document.querySelectorAll('[data-component="arch-explorer"]').forEach((wrap) => {
      let nodes = [];
      try {
        nodes = JSON.parse(wrap.getAttribute("data-nodes") || "[]");
      } catch (_) {
        return;
      }
      const lang = wrap.getAttribute("data-lang") || "fa";
      const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
      const buttons = Array.from(wrap.querySelectorAll("[data-arch-node]"));
      const codeEl = wrap.querySelector("[data-arch-code]");
      const zoneEl = wrap.querySelector("[data-arch-zone]");
      const titleEl = wrap.querySelector("[data-arch-title]");
      const sumEl = wrap.querySelector("[data-arch-summary]");
      const flowsEl = wrap.querySelector("[data-arch-flows]");

      function selectNode(id) {
        const selected = nodeMap[id];
        if (!selected) return;
        const connectedIds = new Set(selected.connectsTo || []);
        // Also highlight upstream nodes that connect into selected
        nodes.forEach((n) => {
          if ((n.connectsTo || []).includes(id)) connectedIds.add(n.id);
        });

        buttons.forEach((btn) => {
          const bId = btn.getAttribute("data-arch-node");
          const isCurrent = bId === id;
          const isLinked = !isCurrent && connectedIds.has(bId);
          btn.classList.toggle("is-active", isCurrent);
          btn.classList.toggle("is-connected", isLinked);
          btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });

        if (codeEl) codeEl.textContent = selected.code;
        if (zoneEl) zoneEl.textContent = selected.zoneLabel[lang];
        if (titleEl) titleEl.textContent = selected.title[lang];
        if (sumEl) sumEl.textContent = selected.summary[lang];
        if (flowsEl) {
          flowsEl.innerHTML = (selected.dataFlows[lang] || [])
            .map((f) => `<li>${escapeHtml(f)}</li>`)
            .join("");
        }
      }

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => selectNode(btn.getAttribute("data-arch-node")));
      });
      if (nodes[0]) selectNode(nodes[0].id);
    });
  }

  /* ------------------------------------------------------------------------
     6. CATALOGUE PRODUCT PAGE BLUEPRINT VARIANT FILTER
     ------------------------------------------------------------------------ */
  function initCatalogueBlueprint() {
    document.querySelectorAll('[data-component="catalogue-blueprint"]').forEach((box) => {
      const filterBtns = Array.from(box.querySelectorAll("[data-variant-filter]"));
      const rows = Array.from(box.querySelectorAll("[data-variant-row]"));
      if (!filterBtns.length) return;

      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-variant-filter");
          filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          rows.forEach((row) => {
            const rowType = row.getAttribute("data-variant-row");
            row.hidden = val !== "all" && rowType !== val;
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. DIGITAL READINESS SELF-ASSESSMENT (CLIENT-SIDE)
     ------------------------------------------------------------------------ */
  function initReadinessAssessment() {
    const form = document.querySelector('[data-component="readiness-assessment"]');
    if (!form) return;

    let config = { dimensions: [], bands: [] };
    try {
      config = JSON.parse(form.getAttribute("data-config") || "{}");
    } catch (_) {
      return;
    }

    const lang = form.getAttribute("data-lang") || "fa";
    const contactUrl = form.getAttribute("data-contact-url") || "/contact/";
    const solPrefix = form.getAttribute("data-sol-prefix") || "/solutions/";
    const errBox = form.querySelector("[data-assess-error]");
    const resultSec = document.querySelector("[data-assess-result]");
    const bandTitleEl = document.querySelector("[data-result-band-title]");
    const bandSumEl = document.querySelector("[data-result-band-summary]");
    const scoreTextEl = document.querySelector("[data-result-score-text]");
    const scoreBarEl = document.querySelector("[data-result-score-bar]");
    const prioritiesEl = document.querySelector("[data-result-priorities]");
    const consultLinkEl = document.querySelector("[data-result-consult-link]");
    const resetBtn = form.querySelector("[data-assess-reset]");
    const printBtn = document.querySelector("[data-assess-print]");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      let total = 0;
      const dimResults = [];

      for (const dim of config.dimensions) {
        const raw = fd.get(dim.id);
        if (!raw) {
          if (errBox) errBox.classList.add("is-visible");
          return;
        }
        const score = Number(raw);
        total += score;
        dimResults.push({ dim, score });
      }

      if (errBox) errBox.classList.remove("is-visible");

      const maxScore = config.dimensions.length * 3;
      const pct = Math.round((total / maxScore) * 100);
      const band =
        config.bands.find((b) => total >= b.min && total <= b.max) || config.bands[0];

      // Sort lowest scores first to surface top 3 priority areas
      const priorities = [...dimResults].sort((a, b) => a.score - b.score).slice(0, 3);

      if (bandTitleEl) bandTitleEl.textContent = band.title[lang];
      if (bandSumEl) bandSumEl.textContent = band.summary[lang];
      if (scoreTextEl) {
        scoreTextEl.textContent =
          lang === "fa"
            ? `امتیاز کل خودارزیابی اولیه: ${toPersianDigits(total)} از ${toPersianDigits(maxScore)} (${toPersianDigits(pct)}٪)`
            : `Preliminary Self-Assessment Score: ${total} / ${maxScore} (${pct}%)`;
      }
      if (scoreBarEl) scoreBarEl.style.width = `${pct}%`;

      if (prioritiesEl) {
        prioritiesEl.innerHTML = priorities
          .map(({ dim, score }) => {
            const statusLabel =
              score === 1
                ? lang === "fa"
                  ? "اولویت فوری بهبود"
                  : "High Priority Gap"
                : score === 2
                ? lang === "fa"
                  ? "ظرفیت ارتقای فرآیندی"
                  : "Moderate Improvement Scope"
                : lang === "fa"
                ? "نقطه قوت فعلی (توسعه مرحله بعد)"
                : "Established Foundation";

            return `<div class="sol-panel">
              <div>
                <span class="badge badge--copper">${escapeHtml(statusLabel)}</span>
                <h4 class="h3" style="margin-top:0.5rem;">${escapeHtml(dim.title[lang])}</h4>
              </div>
              <a class="link-arrow" href="${solPrefix}${encodeURIComponent(dim.solutionSlug)}/">
                ${lang === "fa" ? "مشاهده راهکار مرتبط راج" : "Inspect Relevant RAJ Solution"} <span class="dir-arrow" aria-hidden="true">→</span>
              </a>
            </div>`;
          })
          .join("");
      }

      if (consultLinkEl) {
        const topSlug = priorities[0] ? priorities[0].dim.solutionSlug : "digital-assessment";
        const summaryParam = `${total}/${maxScore}`;
        consultLinkEl.href = `${contactUrl}?service=${encodeURIComponent(topSlug)}&assessment=${encodeURIComponent(summaryParam)}`;
      }

      if (resultSec) {
        resultSec.hidden = false;
        resultSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (errBox) errBox.classList.remove("is-visible");
        if (resultSec) resultSec.hidden = true;
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  /* ------------------------------------------------------------------------
     8. INSIGHTS SEARCH & CATEGORY FILTER
     ------------------------------------------------------------------------ */
  function initInsightsFilter() {
    const wrap = document.querySelector('[data-component="insights-filter"]');
    if (!wrap) return;

    const searchInput = wrap.querySelector("[data-insights-search]");
    const catBtns = Array.from(wrap.querySelectorAll("[data-insights-cat]"));
    const cards = Array.from(wrap.querySelectorAll("[data-article-item]"));
    const emptyEl = wrap.querySelector("[data-insights-empty]");
    let activeCat = "all";

    function applyFilter() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        const hay = card.getAttribute("data-search") || "";
        const catMatch = activeCat === "all" || cardCat === activeCat;
        const qMatch = !q || hay.includes(q);
        const show = catMatch && qMatch;
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (emptyEl) emptyEl.hidden = visibleCount > 0;
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }
    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-insights-cat") || "all";
        catBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        applyFilter();
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. CONSULTATION FORM (QUERY PREFILL + VALIDATION + HONEST SUBMISSION)
     ------------------------------------------------------------------------ */
  function initConsultationForm() {
    const form = document.querySelector('[data-component="consultation-form"]');
    if (!form) return;

    const lang = form.getAttribute("data-lang") || "fa";
    const endpoint = form.getAttribute("data-endpoint") || "api/contact.php";
    const statusEl = form.querySelector("[data-cf-status]");
    const submitBtn = form.querySelector("[data-cf-submit]");
    let csrfToken = "";
    let phpMailReady = false;

    // 9a. Prefill from URL query parameters (?industry=...&service=...&sku=...&variant=...&assessment=...)
    const params = new URLSearchParams(window.location.search);
    const indParam = params.get("industry");
    const srvParam = params.get("service");
    const skuParam = params.get("sku");
    const varParam = params.get("variant");
    const assessParam = params.get("assessment");

    if (indParam) {
      const sel = form.elements.namedItem("industry");
      if (sel && Array.from(sel.options).some((o) => o.value === indParam)) {
        sel.value = indParam;
      }
    }
    if (srvParam) {
      const sel = form.elements.namedItem("service");
      // Map service page IDs or solution slugs gracefully
      if (sel) {
        if (Array.from(sel.options).some((o) => o.value === srvParam)) {
          sel.value = srvParam;
        } else {
          sel.value = "digital-assessment";
        }
      }
    }
    const msgField = form.elements.namedItem("message");
    if (msgField && !msgField.value) {
      const notes = [];
      if (skuParam) notes.push(lang === "fa" ? `کد قالب نمونه: ${skuParam}` : `Blueprint Reference: ${skuParam}`);
      if (varParam) notes.push(lang === "fa" ? `واریانت مورد نظر: ${varParam}` : `Selected Variant: ${varParam}`);
      if (assessParam) notes.push(lang === "fa" ? `امتیاز خودارزیابی اولیه دیجیتال: ${assessParam}` : `Preliminary Readiness Score: ${assessParam}`);
      if (notes.length > 0) msgField.value = notes.join(" | ");
    }

    // 9b. Probe optional PHP endpoint silently for CSRF token & configured mail state
    fetch(`${endpoint}?action=token`, { method: "GET", headers: { Accept: "application/json" } })
      .then((r) => {
        const ct = r.headers.get("content-type") || "";
        return r.ok && ct.includes("application/json") ? r.json() : null;
      })
      .then((data) => {
        if (data && data.csrfToken) csrfToken = data.csrfToken;
        if (data && data.configured === true) phpMailReady = true;
      })
      .catch(() => {
        /* Static hosting without PHP — handled cleanly on submit */
      });

    function setFieldError(name, msg) {
      const input = form.elements.namedItem(name);
      const err = form.querySelector(`[data-err-for="${name}"]`);
      if (input && input.setAttribute) {
        input.setAttribute("aria-invalid", msg ? "true" : "false");
      }
      if (err) err.textContent = msg || "";
    }

    function isValidIranPhoneOrEmail(raw) {
      const cleaned = normalizeDigits(raw).trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      // Iran mobile/landline or international phone: e.g. 0912..., +98912..., 021..., +9821...
      const phoneCompact = cleaned.replace(/[\s\-()]/g, "");
      const iranPhoneRe = /^(\+98|0098|0)?[1-9]\d{7,11}$/;
      const intlPhoneRe = /^\+\d{8,15}$/;
      return emailRe.test(cleaned) || iranPhoneRe.test(phoneCompact) || intlPhoneRe.test(phoneCompact);
    }

    function buildPlainBrief(payload) {
      const ts = new Date().toISOString();
      return [
        "============================================================",
        "RAJ INDUSTRIAL — STRUCTURED CONSULTATION BRIEF",
        "خلاصه ساختاریافته درخواست مشاوره راج اینداستریال (تیم راج)",
        "============================================================",
        `Timestamp (UTC): ${ts}`,
        `Name / نام: ${payload.name}`,
        `Company / مجموعه صنعتی: ${payload.company}`,
        `Position / سمت: ${payload.position}`,
        `Sector / حوزه صنعت: ${payload.industryLabel}`,
        `Contact / راه ارتباطی: ${payload.contact}`,
        `Primary Challenge / چالش اصلی: ${payload.challengeLabel}`,
        `Requested Scope / راهکار درخواستی: ${payload.serviceLabel}`,
        "------------------------------------------------------------",
        `Notes / توضیحات تکمیلی:\n${payload.message || "—"}`,
        "============================================================"
      ].join("\n");
    }

    function renderFallbackResult(payload) {
      const briefText = buildPlainBrief(payload);
      const cfgEmail = window.RAJ_SITE_CONFIG && window.RAJ_SITE_CONFIG.contact && window.RAJ_SITE_CONFIG.contact.email;

      statusEl.className = "form-status form-status--fallback is-visible";
      statusEl.innerHTML = `
        <strong style="display:block; margin-bottom:0.45rem;">
          ${
            lang === "fa"
              ? "اطلاعات فرم شما اعتبارسنجی و آماده شد (ارسال سرور ایمیل در این محیط فعال نیست)."
              : "Your Consultation Brief Is Validated & Ready (Server Mail Delivery Is Not Configured Here)."
          }
        </strong>
        <p style="margin:0 0 0.85rem; font-size:0.9rem;">
          ${
            lang === "fa"
              ? "شفافیت عملکرد: به دلیل اجرای استاتیک یا عدم تنظیم ایمیل گیرنده در <code>api/contact-config.php</code>، پیام به سرور ارسال نشده است و ما هرگز به دروغ ادعای ارسال پیام نمی‌کنیم. می‌توانید همین الان خلاصه رسمی درخواست خود را دانلود یا کپی نمایید:"
              : "Transparency Notice: Because this environment is serving static HTML or <code>api/contact-config.php</code> has not yet been assigned a recipient email on shared hosting, no network message was dispatched. Use the instant offline options below:"
          }
        </p>
        <div class="btn-row">
          <button type="button" class="btn btn--primary btn--sm" data-brief-download>
            ${lang === "fa" ? "دانلود فایل خلاصه درخواست (.txt)" : "Download Consultation Brief (.txt)"}
          </button>
          <button type="button" class="btn btn--outline btn--sm" data-brief-copy>
            ${lang === "fa" ? "کپی متن ساختاریافته درخواست" : "Copy Brief to Clipboard"}
          </button>
          ${
            cfgEmail
              ? `<a class="btn btn--outline btn--sm" href="mailto:${escapeHtml(cfgEmail)}?subject=${encodeURIComponent("RAJ INDUSTRIAL Consultation - " + payload.company)}&body=${encodeURIComponent(briefText)}">${
                  lang === "fa" ? "ارسال با نرم‌افزار ایمیل" : "Open in Email Client"
                }</a>`
              : ""
          }
        </div>
      `;

      const dlBtn = statusEl.querySelector("[data-brief-download]");
      const cpBtn = statusEl.querySelector("[data-brief-copy]");

      if (dlBtn) {
        dlBtn.addEventListener("click", () => {
          const blob = new Blob([briefText], { type: "text/plain;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "raj-industrial-consultation-brief.txt";
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        });
      }

      if (cpBtn) {
        cpBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(briefText).then(() => {
              cpBtn.textContent = lang === "fa" ? "✓ متن درخواست کپی شد" : "✓ Copied to Clipboard";
            });
          }
        });
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const hp = form.elements.namedItem("company_fax_hp");
      if (hp && hp.value) return; // Honeypot triggered silently

      const fields = ["name", "company", "industry", "position", "contact", "challenge", "service"];
      fields.forEach((f) => setFieldError(f, ""));

      const getVal = (n) => String((form.elements.namedItem(n) || {}).value || "").trim();
      const getSelectLabel = (n) => {
        const el = form.elements.namedItem(n);
        return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : "";
      };

      const payload = {
        name: getVal("name"),
        company: getVal("company"),
        industry: getVal("industry"),
        industryLabel: getSelectLabel("industry"),
        position: getVal("position"),
        contact: normalizeDigits(getVal("contact")),
        challenge: getVal("challenge"),
        challengeLabel: getSelectLabel("challenge"),
        service: getVal("service"),
        serviceLabel: getSelectLabel("service"),
        message: getVal("message"),
        lang,
        csrfToken
      };

      let hasErr = false;
      if (payload.name.length < 2) {
        setFieldError("name", lang === "fa" ? "لطفاً نام و نام خانوادگی را وارد کنید." : "Please enter your full name.");
        hasErr = true;
      }
      if (payload.company.length < 2) {
        setFieldError("company", lang === "fa" ? "لطفاً نام شرکت یا کارخانه را وارد کنید." : "Please enter your company or plant name.");
        hasErr = true;
      }
      if (!payload.industry) {
        setFieldError("industry", lang === "fa" ? "حوزه صنعت را انتخاب فرمایید." : "Please select an industrial sector.");
        hasErr = true;
      }
      if (payload.position.length < 2) {
        setFieldError("position", lang === "fa" ? "سمت یا واحد سازمانی را وارد کنید." : "Please specify your role or department.");
        hasErr = true;
      }
      if (!isValidIranPhoneOrEmail(payload.contact)) {
        setFieldError(
          "contact",
          lang === "fa"
            ? "شماره تماس معتبر ایران/بین‌المللی یا ایمیل کاری صحیح وارد کنید."
            : "Enter a valid Iran/international phone number or work email address."
        );
        hasErr = true;
      }
      if (!payload.challenge) {
        setFieldError("challenge", lang === "fa" ? "چالش اصلی کسب‌وکار را انتخاب کنید." : "Please select your main challenge.");
        hasErr = true;
      }
      if (!payload.service) {
        setFieldError("service", lang === "fa" ? "راهکار یا خدمت درخواستی را انتخاب کنید." : "Please select a requested service.");
        hasErr = true;
      }

      if (hasErr) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!phpMailReady) {
        renderFallbackResult(payload);
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          const json = await res.json();
          if (json && json.ok === true && json.sent === true) {
            statusEl.className = "form-status form-status--ok is-visible";
            statusEl.innerHTML = `<strong>${
              lang === "fa"
                ? "درخواست مشاوره شما با موفقیت ثبت و ارسال شد."
                : "Your consultation request has been sent successfully."
            }</strong><p style="margin:0.4rem 0 0; font-size:0.9rem;">${
              lang === "fa"
                ? "تیم راج پس از بررسی اولیه نیازمندی‌های صنعتی مجموعه شما، از طریق راه ارتباطی درج‌شده تماس خواهد گرفت."
                : "Team RAJ will review your sector scope and respond via your provided contact channel."
            }</p>`;
            form.reset();
            if (submitBtn) submitBtn.disabled = false;
            return;
          }
        }
        // Fallback when PHP is unavailable or mail recipient is unconfigured
        renderFallbackResult(payload);
      } catch (_) {
        renderFallbackResult(payload);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOT ALL MODULES
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initRuntimeConfig();
    initMobileNav();
    initIndustrySelectors();
    initSolutionFinders();
    initArchExplorers();
    initCatalogueBlueprint();
    initReadinessAssessment();
    initInsightsFilter();
    initConsultationForm();
  });
})();
