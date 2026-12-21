/* RAJ CONTACT DOCK v3 — behavior only */
(() => {
  "use strict";

  const dock = document.querySelector("[data-raj-dock]");
  const toggle = document.querySelector("[data-raj-dock-toggle]");

  if (!dock || !toggle) return;

  const setOpen = (open) => {
    dock.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      open ? "پنهان کردن راه‌های ارتباطی" : "نمایش راه‌های ارتباطی"
    );
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  dock.addEventListener("click", (event) => {
    if (
      event.target.closest(".raj-dock__btn") &&
      dock.classList.contains("is-open")
    ) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dock.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  /* Match the reference behavior:
     when the page already shows the contact area/footer,
     the dock moves mostly off-screen. */
  const zones = [
    document.querySelector("#contact"),
    document.querySelector(".section--contact"),
    document.querySelector("footer"),
    document.querySelector(".footer")
  ].filter(Boolean);

  if (zones.length && "IntersectionObserver" in window) {
    const seen = new Map();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        seen.set(entry.target, entry.isIntersecting);
      });

      const anyVisible = [...seen.values()].some(Boolean);
      dock.classList.toggle("is-tucked", anyVisible);
    }, {
      rootMargin: "-8% 0px -8% 0px",
      threshold: 0
    });

    zones.forEach((zone) => observer.observe(zone));
  }
})();
