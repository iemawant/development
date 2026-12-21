# Task 15 — RI7-154 CWV Trace Follow-up

**تاریخ بررسی:** ۲۱ دسامبر ۲۰۲۶  
**دامنه:** فقط دو مورد RI7-154 — Blog Hub LCP و Tala Javaher CLS  
**وضعیت:** `BLOCKED_TRACE_REQUIRED`؛ baseline قبلی دوباره اجرا نشد و هیچ Patch/Deploy انجام نشد.

## 1. شواهد baseline که reuse شدند

منابع اصلی:
- [CORE-WEB-VITALS-2026-12-10.md](CORE-WEB-VITALS-2026-12-10.md)
- [Activity 7 field/lab review](ACTIVITY7-CORE-WEB-VITALS-FIELD-AND-LAB-REVIEW-2026-12-12.md)
- OpenSEO saved audit records مورخ ۱۰ دسامبر؛ صرفاً نتایج ذخیره‌شده خوانده شدند:
  - Blog Hub audit: `e1e859ce-7604-4e49-b746-42eca7b0f3ef`
  - Tala audit: `c1ffc3af-63c8-4802-afa9-c860e062ab34`

| صفحه | نتیجه موبایل ثبت‌شده | چیزی که هنوز معلوم نیست |
|---|---|---|
| Blog Hub `/blog.html` | LCP بین 5.725 و 5.817 ثانیه؛ CLS حدود 0.010؛ Performance score برابر 70–71 در دو اجرای baseline | عنصر واقعی LCP، URL منبع آن، فازهای TTFB/load delay/load duration/render delay و اینکه کدام دارایی عامل غالب است |
| Tala `/demos/tala-javaher/` | CLS بین 0.289 و 0.349؛ LCP حدود 3.591–3.716 ثانیه؛ Performance score برابر 67 | Layout Shift Regions، زمان هر shift، عنصرهای جابه‌جا‌شده و علت دقیق تغییر ابعاد/موقعیت |

### سرنخ‌های آزمایشگاهی — نه علت ریشه‌ای اثبات‌شده
- Lighthouse Blog Hub حدود 511 KiB صرفه‌جویی بالقوه در image delivery و حدود 75–76 KiB JavaScript بلااستفاده در GTM گزارش کرده است. این موارد به‌تنهایی عنصر LCP را تعیین نمی‌کنند.
- Lighthouse برای Blog Hub و Tala یک هشدار redirect با صرفه‌جویی تخمینی حدود 1.14 و 1.23 ثانیه داده است؛ این سیگنال با شواهد HTTP/redirect دیگر هم‌خوانی قطعی ندارد و نباید مبنای تغییر Redirect قرار گیرد.
- در Tala، عدد CLS بالا تکرار شده اما نتیجه ذخیره‌شده عنصر یا Layout Shift Region را نشان نمی‌دهد.
- INP در خروجی Lighthouse برابر null بوده است؛ مقدار آزمایشگاهی INP ادعا نمی‌شود.

## 2. Field data و دسترسی

در زمان این بررسی، OpenSEO project برای `rajtm.ir` در Context وضعیت Search Console را Connected با property برابر `sc-domain:rajtm.ir` گزارش می‌کند. با این حال، داده CrUX p75 یا گزارش Core Web Vitals صفحه‌به‌صفحه در ابزارهای متصل/نتایج موجود این اجرا ارائه نشد. اتصال Search Console به‌تنهایی Trace مرورگر یا عنصر Layout Shift را فراهم نمی‌کند.

بنابراین:
- Field LCP/INP/CLS: `NOT RETRIEVED`؛ نه صفر و نه «داده‌ای وجود ندارد».
- Performance trace و Layout Shift Regions: `NOT AVAILABLE IN REVIEWED EVIDENCE`.
- هیچ Crawl یا Lighthouse audit تازه‌ای برای جلوگیری از تکرار آزمون پذیرفته‌شده اجرا نشد.

## 3. ورودی دقیق لازم برای رفع Blocker

**Blog Hub — مالک/اجراکننده مرورگر**
1. Chrome DevTools را روی `https://rajtm.ir/blog.html` در Mobile Device Emulation باز کند.
2. در Performance، گزینه Web Vitals را فعال و یک ضبط سرد (بدون cache) از Navigation بگیرد.
3. در ضبط، LCP marker را انتخاب و این موارد را ذخیره کند: LCP element/selector، resource URL در صورت وجود، start time، load delay، load duration، render delay و screenshot/frame.
4. Trace خام یا export آن و screenshot مربوط به LCP را به مخزن اضافه کند.

**Tala Javaher — مالک/اجراکننده مرورگر**
1. Chrome DevTools را روی `https://rajtm.ir/demos/tala-javaher/` در Mobile Device Emulation باز کند.
2. Performance recording را هنگام Navigation بگیرد و Layout Shifts track/Regions را فعال کند.
3. برای هر shift اصلی، timestamp، score contribution، impacted node/selector، before/after bounding box و screenshot را ذخیره کند.
4. Trace خام و screenshot Layout Shift Regions را به مخزن اضافه کند.

**تعداد اجرا:** یک Trace قابل‌خواندن برای هر صفحه برای تشخیص اولیه کافی است؛ اگر نتیجه ناپایدار/غیرقابل تکرار بود، دو اجرای کنترل‌شده دیگر فقط با ثبت شرایط دستگاه/viewport/network لازم می‌شود.

## 4. فرضیه‌های قابل آزمون و اقدام مجاز بعدی

| صفحه | فرضیه صرفاً برای بررسی | تست/پیشنهاد Local-only پس از Trace |
|---|---|---|
| Blog Hub | تصویر/تصاویر بزرگ بالای فهرست، اندازه و اولویت بارگذاری آن‌ها، یا رقابت منابع با اسکریپت ثالث ممکن است LCP را عقب بیندازد | فقط پس از شناسایی عنصر: بررسی responsive image/srcset، فرمت/ابعاد، priority و lazy/eager مناسب؛ GTM حذف یا تغییر نشود مگر تصمیم مستقل |
| Tala | عنصر تصویری/کارت/فونت یا محتوای پویا ممکن است فضای اولیه رزرو نکرده باشد | فقط پس از شناسایی impacted node: بررسی width/height یا aspect-ratio و رزرو فضای محتوا؛ هیچ CSS/JS زنده تغییر نکند |

هر Patch احتمالی باید ابتدا Local باشد و Diff، baseline یکسان، مقایسه قبل/بعد و Rollback محلی داشته باشد. تغییر GTM، Cache، Hosting یا Production در این فعالیت مجاز نیست.

## 5. نتیجه و مسئول

- Blog Hub: `NOT_TESTED_TRACE / OWNER_INPUT_REQUIRED`.
- Tala: `NOT_TESTED_TRACE / OWNER_INPUT_REQUIRED`.
- Responsible input provider: مالک/اجراکننده‌ای که به Chrome DevTools و محیط مرورگر دسترسی دارد.
- پس از دریافت Trace: تحلیل عنصر و پیشنهاد Local به اجراکننده Task 15؛ هر تصمیم Production جداگانه با مدیریت.

**RI7-154 در این مرحله بسته نیست.** تنها تشخیص‌های آزمایشگاهی baseline reuse شدند؛ علت ریشه‌ای به‌صورت ساختگی تعیین نشد.


## Addendum — owner traces and current source review (2026-12-21)

Both requested Chrome Performance traces were received and parsed. Detailed evidence: [C2 Trace and Source Review](C2-TRACE-AND-SOURCE-REVIEW-2026-12-21.md).

- **Blog Hub:** final LCP candidate is an IMG with `loading="lazy"` (nodeId 1410; discovery 632.7ms, request start 647.9ms, load end 1400.5ms). Current route rewrites `/blog.html` to `blog.php`; the PHP template marks every dynamic article-card image lazy. This confirms a source-level priority issue candidate, but the trace export does not map nodeId 1410 to an exact image URL. A targeted patch must wait for that mapping; do not make all cards eager/high-priority.
- **Tala:** largest Layout Shift contribution is 0.2944653. `.worlds` changes from 707px to 379px high; one `.world` anchor changes from 409×182px to 0×0px. Supplied HTML/CSS/app.js do not explain this: CSS declares min-height 520px on `.worlds` and 420px on `.world`, and reviewed app.js does not mutate those nodes. The live HTML references external `/assets/rajh-demo.js`, which is absent from the evidence package. The final measured geometry conflicts with the supplied CSS; root cause remains open pending that script and computed-style before/after capture.
- **Disposition:** `TRACE_RECEIVED_SOURCE_REVIEWED_PARTIAL_ROOT_CAUSE_OPEN`. No local patch or retest was performed because the Tala cause and Blog LCP image identity are not sufficiently isolated. No Production change, Deploy, hosting edit, GTM/cache change or board/comment update occurred.
