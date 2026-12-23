
/* =========================================================
   RAJH DEMO — Shared sticky demo toolbar
   File: /assets/rajh-demo.js
   ========================================================= */

(function () {
  "use strict";

  const CONFIG = {
    contactPage: "https://rajtm.ir/contact.html",
    phone: "989135850931",
    telegram: "https://t.me/rajteamco",
    instagram: "https://instagram.com/rajteamco",
    message: "اگه از سایتمون خوشت اومد، باهامون در ارتباط باش.",
    buttonText: "تماس با ما"
  };

  const ICONS = {
    phone: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round"
           aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2
        19.79 19.79 0 0 1-8.63-3.07
        19.5 19.5 0 0 1-6-6
        19.79 19.79 0 0 1-3.07-8.67
        A2 2 0 0 1 4.11 2h3
        a2 2 0 0 1 2 1.72
        c.12.96.36 1.9.7 2.8
        a2 2 0 0 1-.45 2.11L8.1 9.9
        a16 16 0 0 0 6 6l1.27-1.27
        a2 2 0 0 1 2.11-.45
        c.9.34 1.84.58 2.8.7
        A2 2 0 0 1 22 16.92z"/>
      </svg>
    `,

    telegram: `
      <svg viewBox="0 0 24 24" fill="currentColor"
           aria-hidden="true">
        <path d="M21.93 4.37a1.4 1.4 0 0 0-1.5-.2L2.7
        10.9a1.45 1.45 0 0 0 .13 2.75l4.55
        1.45 1.7 5.1a1.44 1.44 0 0 0 2.48.47l2.6-3.16
        4.5 3.28a1.45 1.45 0 0 0 2.27-.9l2.5-13.98
        a1.43 1.43 0 0 0-.5-1.54ZM9.1 14.25l8.9-6.1
        -6.9 7.65-.35 3.1-1.65-4.65Z"/>
      </svg>
    `,

    instagram: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round"
           aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <path d="M17.5 6.5h.01"/>
      </svg>
    `,

    contact: `
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round"
           aria-hidden="true">
        <path d="M7 17 17 7M7 7h10v10"/>
      </svg>
    `
  };

  function getDemoSlug() {
    const segments = window.location.pathname
      .split("/")
      .filter(Boolean);

    const demosIndex = segments.indexOf("demos");

    if (demosIndex !== -1 && segments[demosIndex + 1]) {
      return segments[demosIndex + 1];
    }

    return segments[segments.length - 1] || "unknown-demo";
  }

  function createLink(className, href, label, icon, newTab) {
    const link = document.createElement("a");

    link.className = className;
    link.href = href;
    link.setAttribute("aria-label", label);
    link.setAttribute("title", label);
    link.innerHTML = icon;

    if (newTab) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    return link;
  }

  function createDemoBanner() {
    const contactUrl = CONFIG.contactPage;

    const shell = document.createElement("section");
    shell.className = "rajh-demo-shell";
    shell.setAttribute("aria-label", "ارتباط با راژ");

    const bar = document.createElement("div");
    bar.className = "rajh-demo-cta";

    const contactButton = document.createElement("a");
    contactButton.className = "rajh-demo-contact";
    contactButton.href = contactUrl;
    contactButton.innerHTML =
      `<span>${CONFIG.buttonText}</span>${ICONS.contact}`;

    const message = document.createElement("p");
    message.className = "rajh-demo-message";
    message.textContent = CONFIG.message;

    const actions = document.createElement("div");
    actions.className = "rajh-demo-actions";
    actions.setAttribute("aria-label", "راه‌های ارتباطی");

    const phoneLink = createLink(
      "rajh-demo-action",
      `tel:+${CONFIG.phone}`,
      "تماس تلفنی",
      ICONS.phone,
      false
    );

    const telegramLink = createLink(
      "rajh-demo-action",
      CONFIG.telegram,
      "تلگرام راژ",
      ICONS.telegram,
      true
    );

    const instagramLink = createLink(
      "rajh-demo-action",
      CONFIG.instagram,
      "اینستاگرام راژ",
      ICONS.instagram,
      true
    );

    actions.append(phoneLink, telegramLink, instagramLink);
    bar.append(contactButton, message, actions);
    shell.appendChild(bar);

    return shell;
  }

  function createSpacer() {
    const spacer = document.createElement("div");
    spacer.className = "rajh-demo-spacer";
    spacer.setAttribute("aria-hidden", "true");
    return spacer;
  }

  /*
   * Reserve the exact banner height in normal document flow.
   * This prevents the fixed banner from covering the page content.
   */
  function syncBannerHeight(banner, spacer) {
    function update() {
      const height = Math.ceil(
        banner.getBoundingClientRect().height
      );

      document.documentElement.style.setProperty(
        "--rajh-demo-banner-height",
        `${height}px`
      );

      spacer.style.height = `${height}px`;
    }

    update();
    window.addEventListener("resize", update, { passive: true });

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(update);
      observer.observe(banner);
    }
  }

  /*
   * Move only common fixed/sticky top headers below the toolbar.
   * The original header positioning mode is not changed.
   */
  function positionDemoHeaderBelowBanner(banner) {
    const selectors = [
      "header",
      '[role="banner"]',
      ".header",
      ".site-header",
      ".main-header",
      ".navbar",
      ".nav-header",
      "#header",
      "#site-header"
    ];

    const candidates = Array.from(
      document.querySelectorAll(selectors.join(","))
    );

    // Keep outermost matching elements to avoid changing
    // both a header and its nested navigation independently.
    const headers = candidates.filter(function (element) {
      return !candidates.some(function (other) {
        return other !== element && other.contains(element);
      });
    });

    const originalTop = new Map();

    function update() {
      const height = Math.ceil(
        banner.getBoundingClientRect().height
      );

      headers.forEach(function (header) {
        if (!header.isConnected || banner.contains(header)) {
          return;
        }

        const style = window.getComputedStyle(header);

        if (
          style.position !== "fixed" &&
          style.position !== "sticky"
        ) {
          return;
        }

        const topValue = parseFloat(style.top);
        const isAtTop =
          style.top === "auto" ||
          (Number.isFinite(topValue) && topValue <= 2);

        if (!isAtTop) return;

        if (!originalTop.has(header)) {
          originalTop.set(header, header.style.top);
        }

        header.style.setProperty("top", `${height}px`, "important");
      });
    }

    update();
    window.addEventListener("resize", update, { passive: true });

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(update);
      observer.observe(banner);
    }
  }

  function initRajhDemo() {
    if (!document.body) return;

    // Avoid adding a second banner.
    if (document.querySelector(".rajh-demo-shell")) {
      document.body.classList.add("rajh-demo-enabled");
      return;
    }

    document.body.classList.add("rajh-demo-enabled");

    const banner = createDemoBanner();
    const spacer = createSpacer();

    // The banner is fixed; the spacer preserves the page layout.
    document.body.insertBefore(banner, document.body.firstChild);
    banner.after(spacer);

    syncBannerHeight(banner, spacer);
    positionDemoHeaderBelowBanner(banner);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRajhDemo, {
      once: true
    });
  } else {
    initRajhDemo();
  }
})();
