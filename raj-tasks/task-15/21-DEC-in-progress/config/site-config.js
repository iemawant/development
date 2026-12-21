/**
 * RAJ INDUSTRIAL — Centralized Corporate & Contact Configuration
 * فایل تنظیمات مرکزی اطلاعات تماس و هویت سازمانی راج اینداستریال (تیم راج)
 *
 * HOW TO EDIT ON SHARED HOSTING (بدون نیاز به بیلد مجدد):
 * Open `public_html/config/site-config.js` in DirectAdmin or cPanel File Manager,
 * enter verified Team RAJ corporate details below, and save the file.
 * Every page on the website reads `window.RAJ_SITE_CONFIG` automatically.
 *
 * IMPORTANT TRUST & COMPLIANCE NOTE:
 * Unverified contact channels and corporate claims are intentionally set to `null`
 * or `false` by default so no fabricated phone numbers, addresses, emails, or
 * social media accounts appear on the public website.
 */
(function (root) {
  const RAJ_SITE_CONFIG = {
    brand: {
      id: "raj-industrial",
      nameEn: "RAJ INDUSTRIAL",
      nameFa: "راج اینداستریال",
      ownerEn: "Team RAJ",
      ownerFa: "تیم راج (RAJ)",
      taglineEn: "Digital Solutions for Industrial Businesses",
      taglineFa: "راهکارهای دیجیتال ویژه کسب‌وکارهای صنعتی"
    },

    deployment: {
      /**
       * Production canonical base URL (no trailing slash).
       * Update to your final verified domain before publishing to search consoles.
       */
      siteUrl: "https://rajtm.ir/demos/raj-industrial",
      basePath: "",
      phpContactEndpoint: "/api/contact.php",
      phpStatusEndpoint: "/api/contact.php?action=status"
    },

    /**
     * Verified Contact Channels (اطلاعات تماس تاییدشده)
     * Set `verified: true` and populate fields ONLY with official Team RAJ channels.
     * Any field left `null` or empty is cleanly omitted from public pages.
     */
    contact: {
      verified: false,
      phoneDisplayFa: null,      // مثال: "۰۲۱-XXXXXXXX"
      phoneDisplayEn: null,      // Example: "+98 21 XXXX XXXX"
      phoneTelHref: null,        // Example: "+9821XXXXXXXX"
      email: null,               // Example: "industrial@raj-domain.ir"
      addressFa: null,           // مثال: "ایران، تهران، ..."
      addressEn: null,           // Example: "Tehran, Iran"
      workingHoursFa: "شنبه تا چهارشنبه، ساعت ۹:۰۰ تا ۱۷:۰۰ (به وقت ایران)",
      workingHoursEn: "Saturday to Wednesday, 09:00–17:00 IRST",
      responseNoteFa: "درخواست‌های مشاوره و ارزیابی دیجیتال پس از بررسی اولیه کسب‌وکار و نیازمندی‌های صنعتی پاسخ داده می‌شوند.",
      responseNoteEn: "Consultation and digital assessment enquiries are reviewed by Team RAJ based on sector scope and operational requirements."
    },

    /**
     * Official Social & Messaging Channels (شبکه‌های ارتباطی رسمی)
     * Leave `null` unless officially active and verified by Team RAJ.
     */
    social: {
      linkedin: null,
      telegram: null,
      whatsapp: null,
      github: null
    },

    /**
     * Verified Corporate Profile Facts (اطلاعات حقوقی و سازمانی تاییدشده)
     * Do NOT add unverified numbers, awards, certificates, or client counts.
     */
    corporate: {
      legalEntityNameFa: null,
      legalEntityNameEn: null,
      registrationCityFa: null,
      registrationCityEn: null,
      establishedYearFa: null,
      establishedYearEn: null
    }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = RAJ_SITE_CONFIG;
  }
  root.RAJ_SITE_CONFIG = RAJ_SITE_CONFIG;
})(typeof globalThis !== "undefined" ? globalThis : window);
