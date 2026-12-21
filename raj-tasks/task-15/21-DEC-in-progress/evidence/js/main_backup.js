/* RAJ — progressive enhancement: nav, reveal, contact form. Site works without JS. */
(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile nav ---------- */
  var toggle = doc.querySelector(".menu-toggle");
  var nav = doc.getElementById("site-nav");
  function setOpen(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "بستن منو" : "بازکردن منو");
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("open"));
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    doc.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false);
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = [].slice.call(doc.querySelectorAll(".reveal"));
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- contact form ---------- */
  var form = doc.getElementById("contact-form");
  if (!form) return;

  var status = doc.getElementById("form-status");
  var fields = {
    name: { el: doc.getElementById("f-name"), err: doc.getElementById("err-name"), required: true, max: 100, msg: "لطفاً نام خود را بنویسید." },
    business: { el: doc.getElementById("f-business"), err: doc.getElementById("err-business"), required: false, max: 100, msg: "نام کسب‌وکار باید کوتاه‌تر باشد." },
    contact: { el: doc.getElementById("f-contact"), err: doc.getElementById("err-contact"), required: true, max: 200, msg: "یک راه ارتباطی (ایمیل، تلفن یا آیدی) بنویسید تا بتوانیم پاسخ دهیم." },
    subject: { el: doc.getElementById("f-subject"), err: doc.getElementById("err-subject"), required: false, max: 200, msg: "موضوع باید کوتاه‌تر باشد." },
    message: { el: doc.getElementById("f-message"), err: doc.getElementById("err-message"), required: true, max: 2000, msg: "چند خط دربارهٔ کسب‌وکار و نیازتان بنویسید." }
  };
  var consent = doc.getElementById("f-consent");
  var consentErr = doc.getElementById("err-consent");

  function setErr(f, msg) {
    if (msg) {
      f.err.textContent = msg;
      f.err.hidden = false;
      f.el.setAttribute("aria-invalid", "true");
    } else {
      f.err.textContent = "";
      f.err.hidden = true;
      f.el.removeAttribute("aria-invalid");
    }
  }

  function validate() {
    var firstBad = null;
    Object.keys(fields).forEach(function (k) {
      var f = fields[k];
      var v = f.el.value.trim();
      var msg = "";
      if (f.required && !v) msg = f.msg;
      else if (v && v.length > f.max) msg = f.msg;
      setErr(f, msg);
      if (msg && !firstBad) firstBad = f.el;
    });
    var cMsg = "";
    if (!consent.checked) cMsg = "برای ادامه، اجازهٔ استفاده از اطلاعات برای پاسخ را تأیید کنید.";
    consentErr.textContent = cMsg;
    consentErr.hidden = !cMsg;
    if (cMsg && !firstBad) firstBad = consent;
    return firstBad;
  }

  Object.keys(fields).forEach(function (k) {
    fields[k].el.addEventListener("input", function () { setErr(fields[k], ""); });
  });
  consent.addEventListener("change", function () { consentErr.hidden = true; consentErr.textContent = ""; });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var firstBad = validate();
    if (firstBad) {
      firstBad.focus();
      return;
    }

    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    status.className = "form-status";
    status.textContent = "در حال ارسال…";

    var formData = new FormData(form);

    fetch("/send-contact.php", {
      method: "POST",
      body: formData
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        btn.disabled = false;
        if (res.ok) {
          status.className = "form-status ok";
          status.textContent = "پیام شما رسید. ممنون که به راژ نوشتید؛ به‌زودی پاسخ می‌دهیم.";
          form.reset();
        } else {
          status.className = "form-status bad";
          status.textContent = res.message || "خطا در ارسال پیام. لطفاً دوباره تلاش کنید.";
        }
      })
      .catch(function () {
        btn.disabled = false;
        status.className = "form-status bad";
        status.textContent = "ارتباط برقرار نشد. لطفاً دوباره تلاش کنید یا مستقیم ایمیل بزنید.";
      });
  });
})();