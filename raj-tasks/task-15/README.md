# Task 15 — ممیزی فنی سایت با گزارش RAJ Intelligence 7.0

## Current status — independent Group 1 review, 2026-12-29

**Current Task 15 state:** OPEN / IN PROGRESS — not accepted or closed.  
**Latest independent repository review:** [Group 1 Independent Review](evidence/GROUP1-INDEPENDENT-REVIEW-2026-12-29.md).  
**Owner test handoff:** [C2 Owner Test Handoff](evidence/C2-OWNER-TEST-HANDOFF-2026-12-29.md).  
**Updated remaining-work backlog:** [AAA-leftover-29-DEC](AAA-leftover-29-DEC/جمع‌بندی%20اولویت%20باقی‌مانده.md).

- Group 1 (G1-01 to G1-10) repository review, static QA, reconciliation and documentation has been performed.
- Findings Register contains 162 data rows and 16 consistent columns; RI7-158 through RI7-161 were reconciled with the 21-Dec owner dispositions.
- A2 matrix contains 93 reconciled rows: 73 Raj Industrial, 19 Same-host and one Cross-subdomain. The 74-URL Sitemap candidate passed static source mapping checks (74 unique loc, 222 hreflang, no missing source HTML mappings); it remains local-only.
- Owner decisions already recorded for the extra English URL, host-level CSS, PWA scope, root sitemap/robots placement, ten Same-host pairs and C1 acceptance are not being re-requested. Evidence limitations remain clearly labeled.
- C2 remains OPEN/PARTIAL. Six owner-run mobile checks are limited evidence only; Blog regression, Toolbar keyboard/focus, Blog LCP and Tala CLS gates remain open. The 28-Dec 503 was not reproduced in final triage and its historical cause is unconfirmed.
- C1 remains owner-reported management acceptance; browser DOM is not independently verified and Production rollback is not ready without the exact pre-change backup.
- No Production/Preview source files, hosting settings, Search Console, Issue state or Team Board state were changed by this review. No Issue or Team Board comment was posted.

This dated status supersedes older summary wording below where it conflicts with the later Owner Disposition and C5 records. Historical execution notes are retained.


## A2 updated source audit — 2026-12-21

سورس جاری Raj Industrial در commit `450eb85c691f6490627cc87a8979e5a7225d7813` بررسی شد. ۷۳/۷۳ Canonical صفحه A2 با self-canonical مصوب منطبق‌اند؛ گزارش قبلی بر مبنای سورس قدیمی superseded است. موارد باز انتشار در [گزارش A2 جدید](evidence/A2-SOURCE-AUDIT-2026-12-21-UPDATED.md) و [موجودی سورس](evidence/A2-SOURCE-PACKAGE-INVENTORY-2026-12-21.csv) ثبت شده‌اند. هیچ Production change یا Team Board comment انجام نشده است.


**Issue:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**وابستگی زیرساخت:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**تصمیم/پذیرش زیرساخت:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**ارتباط وبلاگ:** [#10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)  
**آخرین بررسی:** 2026-12-29

## گزارش موجود

کاربر اعلام کرده نسخه 7 برنامه RAJ Intelligence کامل‌ترین نسخه‌ای است که اجرا و آزمایش کرده و گزارش JSON آن را در مخزن قرار داده است:

[RAJ-Intelligence7.0-report.json](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json)

گزارش قابل خواندن است و شامل snapshot تکمیل‌شده از ۱۸۹ URL است. خلاصهٔ دقیق و محدودیت‌های آن در [requirements-and-findings.md](requirements-and-findings.md) و [EXECUTION_LOG.md](EXECUTION_LOG.md) آمده است.

**نکتهٔ نسخه:** نام فایل 7.0 است، اما مقدار `tool_version` داخل JSON برابر `raj-local/0.9` است. این دو مقدار را نباید یکی فرض کرد؛ نسخهٔ رابط/برنامه از نام گزارش و اعلام کاربر شناخته می‌شود، ولی نسخهٔ داخلی ثبت‌شده در خروجی 0.9 است.

## نتیجه این نوبت

- گزارش JSON از GitHub خوانده و ساختار و یافته‌های آن شمارش شد.
- ۱۸۹ URL در snapshot؛ ۱۸۰ پاسخ HTTP 200، شش پاسخ 301 و سه مورد بدون status ثبت شده است.
- ۱۳۴ finding ثبت شده: ۳ high، ۴ medium و ۱۲۷ review.
- این موارد هنوز یافته‌های ابزار هستند، نه ۱۳۴ ایراد قطعی؛ به‌ویژه canonicalهای متفاوت باید از نظر intentional بودن بررسی شوند.
- ZIP کامل Blog Hub در مسیر [raj-tasks/Blog Hub/blog-hub.zip](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) موجود است؛ ZIP در Task 12 استخراج و از نظر ساختار، 11 رکورد posts.json و کنترل‌های ایستای PHP بررسی شده است؛ اجرای PHP و تست runtime هنوز انجام نشده است.
- هیچ تغییری در Production انجام نشده است.

## فایل‌های این تسک
- [requirements-and-findings.md](requirements-and-findings.md)
- [EXECUTION_LOG.md](EXECUTION_LOG.md)
- [evidence/README.md](evidence/README.md)

## موارد باز
1. بررسی دستی یافته‌های high و review، به‌ویژه سه fetch failure، پنج noindex و canonicalهای خارج از دامنه.
2. تطبیق یافته‌ها با صفحات واقعی و تعیین intentional یا defect بودن canonical/noindex.
3. استخراج و بازسازی محلی Blog Hub از ZIP در محدوده Task 12.
4. ثبت false positiveها و اتصال یافته‌های معتبر به backlog.
5. هر اصلاح فقط با Diff، Known-good، backup، تست و rollback؛ Production فقط با مجوز صریح.

## مرز ایمنی
این بسته فقط در `iemawant/development/raj-tasks/task-15/` تغییر می‌کند. هیچ Production، انتشار یا وضعیت Issue تغییر داده نشده است.


## به‌روزرسانی اجرایی — 2026-12-02

آخرین دستور آرشیا در Issue #15 اولویت را از تکمیل مستندات به اعتبارسنجی واقعی و اصلاح محلی تغییر داده است. برنامه دقیق در [AUDIT_WORKPLAN_2026-12-02.md](AUDIT_WORKPLAN_2026-12-02.md) قرار دارد.

- رجیستر شامل تمام ۱۳۴ finding خام در [FINDINGS_REGISTER.csv](FINDINGS_REGISTER.csv) ساخته شد؛ همه موارد در شروع UNVERIFIED هستند.
- قالب ثبت اجرای واقعی و تست‌های روزانه: [VALIDATION_LOG_TEMPLATE.md](VALIDATION_LOG_TEMPLATE.md).
- گزارش 7.0 snapshot مورخ ۲۹ نوامبر است، نه crawl تازه ۲ دسامبر.
- شواهد تازه Task 12 (تست‌های محلی Blog Hub و بازیابی تأییدشده توسط مالک/پشتیبانی) به‌عنوان زمینه مرتبط ارجاع شده‌اند؛ این شواهد جایگزین اعتبارسنجی سه URL status=0 نیستند.
- هیچ اصلاح Task 15 یا Production change ادعا/اجرا نشده است؛ انتشار همچنان منوط به مجوز صریح #13 است.


## به‌روزرسانی اجرایی — 2026-12-03 (پنج Canonical محلی)

- پنج فایل دقیق در نسخه XAMPP کاربر شناسایی شدند: `demos/dig-e-aval/index.html`، `demos/dig-e-aval/menu.html`، `demos/khanehno/index.html`، `demos/khaneh-gard/index.html` و `demos/watch-gallary/index.html`.
- مقدار canonical نهایی هر فایل self-canonical در دامنه rajtm.ir است؛ Khanehno و Khaneh-Gard مستقل هستند.
- برای هر فایل دقیقاً یک canonical و SHA256 نهایی ثبت شد.
- تست HTTP محلی از `http://localhost` برای هر پنج صفحه انجام شد: HTTP 200، صفر redirect، یک canonical مطابق Expected؛ نتیجه 5/5 PASS.
- manifest و backup محلی توسط اسکریپت ساخته شده‌اند؛ تطبیق hash backup و restore آزمایشی هنوز انجام نشده است.
- Diff قبل/بعد در دسترس نیست؛ پوشه XAMPP Git repository نبود و baseline قبل از اصلاح ثبت نشده است.
- جزئیات و هش‌ها در [شاهد تفصیلی پنج Canonical](evidence/canonical-local-validation-2026-12-03.md) و [Validation Log](VALIDATION_LOG_2026-12-02.md) ثبت شده‌اند.
- وضعیت: `FIXED_LOCAL`؛ هنوز `READY_FOR_REVIEW` نیست. در زمان ثبت این بخش Production هنوز Deploy نشده بود؛ وضعیت بعدی در بخش «به‌روزرسانی Production — 2026-12-03» ثبت شده است.
- این به‌روزرسانی فقط گزارش داخلی مخزن است؛ هیچ Issue comment یا PR comment ایجاد نشده و هیچ Production change انجام نشده است.


## به‌روزرسانی Production — 2026-12-03

- کاربر تأیید کرد پیش از تغییرات، از کل هاست backup گرفته است و هر پنج اصلاح را روی هاست اعمال کرده است.
- تست زنده با `task15-live-canonical-test.ps1` روی پنج URL اجرا شد؛ خروجی کامل کاربر در [شواهد تست زنده Production](evidence/canonical-production-validation-2026-12-03.md) ثبت شده است.
- نتیجه: HTTP 200 برای 5/5، صفر redirect برای 5/5، دقیقاً یک canonical برای 5/5 و تطابق canonical با URL مورد انتظار برای 5/5.
- وضعیت Canonicalهای پنج صفحه: `PRODUCTION_LIVE_TEST_PASS`.
- این تست به‌تنهایی بررسی بصری، لینک‌های داخلی، وضعیت sitemap، پردازش مجدد Google یا تکمیل تمام معیارهای پذیرش Task 15 را ثابت نمی‌کند.
- Task 15 همچنان باز است؛ Issue/PR comment ارسال نشده و تسک Done نشده است.


## وضعیت اجرایی — 2026-12-03

- سه URL دارای status=0 در snapshot اولیه با درخواست مستقل Windows/curl بررسی شدند: هر سه HTTP 200، بدون redirect و با Final URL برابر URL اولیه.
- robots.txt با HTTP 200 و sitemap.xml با HTTP 200 دریافت شدند؛ XML معتبر، 32 URL و بدون تکرار. پوشش کامل sitemap هنوز بررسی نشده است.
- پنج canonical دارای placeholder روی هاست اصلاح شدند؛ تست زنده Production برای هر پنج URL: HTTP 200، صفر redirect، دقیقاً یک canonical و مقدار self-canonical مورد انتظار (5/5 PASS). شواهد: [canonical-production-validation-2026-12-03.md](evidence/canonical-production-validation-2026-12-03.md).
- اسکریپت read-only دور بعد: [task15-followup-validation.ps1](scripts/task15-followup-validation.ps1). اجرای آن هنوز از Windows کاربر دریافت نشده است.
- backup کامل هاست طبق تأیید کاربر پیش از تغییرات ایجاد شده؛ restore آزمایشی و hash verification هنوز انجام/ثبت نشده است.
- Task #15 باز است؛ H1، noindex، canonical_missingهای دیگر، صفحات مهم، لینک‌ها، ظاهر، مقایسه crawl و مرور همه findings باقی است. هیچ کامنت Issue/PR ارسال نشده و Task Done اعلام نشده است.


- چک‌لیست بررسی بصری و لینک‌های داخلی: [visual-internal-link-qa-checklist.md](evidence/visual-internal-link-qa-checklist.md). اجرای دستی مرورگر و ثبت شواهد هنوز باقی است.
- بسته follow-up شامل 27 URL در [گزارش تحلیل 27 URL](evidence/followup-27url-validation-2026-12-03.md) تحلیل و به Execution Log اضافه شد. نتیجه HTTP برابر 27/27 PASS است؛ سه مقاله وبلاگ و Ivan در HTML خام H1 چندگانه دارند. تناقض snapshot در Canonicalهای Lumea و Tala و وضعیت noindexها هنوز نیازمند revalidation/تأیید مالک است.
- سه مقاله دارای H1 چندگانه از مسیر `raj-tasks/Blog Hub/` مستقیماً خوانده و در همان محدوده مجاز اصلاح شدند: H1 تکراری دو مقاله حذف شد و متن متفاوت مقاله سوم به `p.lead` تبدیل شد. تست ایستای پس از اصلاح 3/3 PASS است؛ canonicalها حفظ شده‌اند. این تغییرات فقط روی کپی‌های مخزن‌اند و Production را تغییر نداده‌اند. جزئیات Diff، SHAها، rollback و محدودیت‌های تست در [گزارش اصلاح و تست H1](evidence/blog-h1-structural-review-2026-12-05.md) آمده است.


## تکمیل مرحله مقالات وبلاگ — 2026-12-05

- مالک تأیید کرد هر سه نسخه مقاله پس از تست ظاهری محلی روی هاست واقعی جایگزین شده‌اند و با URLهای قبلی قابل مشاهده‌اند.
- مالک تست مستقل اصلاح تصویر JSON-LD مقاله هزینه طراحی سایت را روی هاست اجرا و PASS اعلام کرد؛ مقدار نهایی تصویر `hazine-tarahi-site.png` است.
- مالک نمایش صحیح کارت‌های هر سه مقاله در صفحه وبلاگ را نیز با تست دستی تأیید کرد.
- کپی مرجع مقاله هزینه طراحی سایت در `raj-tasks/Blog Hub/new/` با مقدار نهایی JSON-LD همگام شد؛ commit: `77e88e78107a0cdc386eaea0b0c0dba1590fc2d8`.
- بازبینی ایستای سه فایل در مسیر `new/`: هر سه یک H1، self-canonical، `index, follow` و تطابق تصویر اصلی با `og:image` و JSON-LD دارند.
- تست‌های هاست و نمایش کارت‌ها به‌عنوان شواهد گزارش‌شده توسط مالک ثبت شده‌اند؛ تست مستقل دستیار روی هاست انجام نشده است. Task #15 همچنان باز است.


## تکمیل ممیزی فنی Ivan — 2026-12-05

- اصلاحات metadata و Schema در snapshot جاری `ivan/source/` بازبینی شد: canonical و Open Graph با URL اصلی یکسان‌اند؛ WebSite JSON-LD به URL اصلی اشاره می‌کند؛ Product/Offer schema منتشر نمی‌شود.
- خروجی‌های ارائه‌شده توسط مالک برای HTTP صفحه و Hero، sitemap، دو SPA route و route نمونه محصول موفق بودند؛ خطای runtime/resource یا تصویر شکسته گزارش نشد.
- نبود sitemap ایوان در robots ریشه، defect نیست؛ robots اختصاصی Ivan sitemap خودش را معرفی می‌کند و robots ریشه فقط sitemap اصلی دامنه را دارد.
- گزارش تفصیلی و محدودیت‌های تست: [Ivan Final Technical Audit](ivan/IVAN_FINAL_TECHNICAL_AUDIT_2026-12-05.md).
- Findings مربوط به metadata Ivan با شناسه یکتای RI7-143 ثبت شد؛ RI7-132 برای Volta محفوظ است.
- **وضعیت کلی Task #15: In progress**؛ PASS شدن ممیزی Ivan به معنی تکمیل کل تسک نیست.


## وضعیت اجرایی به‌روزشده — 2026-12-07

### موارد تکمیل‌شده پس از آخرین بازبینی
- سه Finding اولیه High از نوع fetch_failed (RI7-001 تا RI7-003) با Capture کاربر از ۲۷ URL در ۳ دسامبر تطبیق داده شدند: هر سه HTTP 200 و بدون Redirect. علت تاریخی crawler نامشخص است؛ این نتیجه تست تازه ۷ دسامبر نیست.
- اصلاح H1 صفحه Classic قبلاً توسط مالک روی Live اعمال و یک H1 قابل مشاهده در تست مرورگر گزارش شده است؛ این مورد باز نیست.
- ممیزی اختصاصی Ivan شامل Metadata، Schema policy، Sitemap و دو Route اصلی/Shop طبق Source review و شواهد Live/Browser ارائه‌شده توسط مالک PASS گزارش شده است.
- سه مقاله Blog Hub اصلاح شده‌اند؛ مالک استقرار و نمایش صحیح را تأیید کرده است.
- رجیستر Findings از نظر ساختار CSV اصلاح شد: ۱۴۳ ردیف، هر ردیف دقیقاً ۱۶ ستون.
- سند و اسکریپت read-only برای ممیزی صفحات اصلی و Sitemap/Robots آماده شده‌اند.

### گام اجرایی بعدی
[Priority Pages + Sitemap/Robots Audit](evidence/priority-pages-sitemap-audit-2026-12-07.md) و [اسکریپت اجرا](scripts/task15-priority-pages-sitemap-audit.ps1).

این اسکریپت هنوز روی Windows مالک اجرا نشده است؛ بنابراین نتایج جدید HTTP، Sitemap coverage یا Metadata برای ۷ دسامبر ادعا نمی‌شود.

### موارد باز مهم
1. اجرای اسکریپت ممیزی روی Windows و تحلیل خروجی واقعی.
2. شناسایی Q-002 و انتخاب شش نمونه‌کار از لینک‌های واقعی صفحه Work/Backlog؛ URLها حدس زده نمی‌شوند.
3. تصمیم مالک درباره باقی‌ماندن یا حذف noindex در چهار صفحه Tala Javaher.
4. بررسی بصری و لینک داخلی پنج صفحه دارای Canonical اصلاح‌شده.
5. تکمیل ممیزی Home، Services، Work، Blog Hub و URLهای اولویت‌دار؛ سپس کنترل CWV/موبایل و ممیزی مقایسه‌ای.
6. بررسی Hash بک‌آپ و Restore آزمایشی فقط روی کپی مستقل؛ Restore آزمایشی هنوز مستند نشده است.

**وضعیت Issue #15 همچنان Open / In Progress است.** هیچ تغییر جدیدی روی Production یا وضعیت Issue انجام نشده است.

## Priority audit follow-up — 2026-12-07

- مالک تأیید کرد duplicate canonical چهار صفحه Services، Cafe-Restaurant، Packages و Contact را ابتدا در Local حذف و تست کرده، سپس روی هاست Production اعمال کرده است. همچنین canonical دمو Mafia را به self-canonical `https://rajtm.ir/demos/mafia/` تغییر داده و روی Production اعمال کرده است. این نتایج با برچسب Owner-confirmed ثبت شده‌اند؛ transcript تست پس از Deploy در این به‌روزرسانی موجود نیست.
- Capture ممیزی ۷ دسامبر مربوط به قبل از این تغییرات است و به همین دلیل هنوز دو canonical در چهار صفحه و canonical قدیمی Mafia را نشان می‌دهد.
- شش Case Study از لینک‌های واقعی صفحه Work شناسایی شدند و هر شش در sitemap و capture با HTTP 200، یک self-canonical و یک H1 حضور دارند: rafting-parsi، raika، hamisa، nova-pet، takapo و pari-gold.
- Q-002 در اسناد بررسی‌شده و کامنت‌های Issue #15 یافت نشد؛ URL آن عمداً حدس زده نشده است.
- ۲۱ مورد empty-alt بازبینی اولیه شدند؛ بیشترشان عناصر تزئینی یا دارای متن مجاورند. دو placeholder مربوط به مودال Poulad و Pari Gold برای بررسی runtime JS باز مانده‌اند.
- جزئیات در [Priority audit follow-up](evidence/priority-audit-followup-canonical-alt-work-2026-12-07.md) ثبت شده است.
- Task #15 همچنان Open / In Progress است. هیچ Issue comment یا تغییر وضعیت انجام نشده است.

- اسکریپت read-only مرحله بعد آماده شد: [task15-postdeploy-canonical-and-alt-js-check.ps1](scripts/task15-postdeploy-canonical-and-alt-js-check.ps1). این اسکریپت ۵ Canonical اصلاح‌شده را روی Production می‌سنجد و فایل‌های JS دو modal را برای بررسی assignment مربوط به alt دریافت می‌کند. اجرای آن هنوز منتظر خروجی Windows مالک است.

## Latest verification — 2026-12-07

The committed [post-deployment report](https://github.com/iemawant/development/blob/main/raj-tasks/task-15/Task15-PostDeploy-Check-20261207-163310/report.txt) records PASS for all five canonical checks: HTTP 200, zero redirects, exactly one canonical and exact self-canonical URL. Both modal JS files were fetched successfully (HTTP 200), but the automated scan did not identify direct .alt or setAttribute('alt') assignments; this is inconclusive and the modal runtime logic remains open. Task #15 remains Open / In Progress.

## Dynamic modal alt source review — 2026-12-07

Source inspection confirms dynamic alt assignments in both modals: Poulad Lightbox assigns `#lbImage.alt = g.alt` from the selected gallery record; Pari Gold Quick View assigns `#qvImg.alt = p.name` from the selected product. Pari Gold also displays `p.name` in `#qvName`. Poulad's gallery data values and runtime accessibility-tree behavior still need verification. See the [source review evidence](evidence/priority-audit-followup-canonical-alt-work-2026-12-07.md).


## Poulad gallery/lightbox validation — 2026-12-07

- ده فایل تصویر Gallery روی Production جداگانه بررسی شدند: هر ۱۰ مورد HTTP 200، نوع image/webp و حجم بیش از ۱ KB داشتند (10/10 PASS).
- مالک سپس صفحه زنده Poulad را در مرورگر بررسی کرد و نمایش تصاویر، altها، دکمه‌ها و عملکرد Lightbox را PASS اعلام کرد.
- Source review نیز تأیید می‌کند showLightbox() مقدار g.alt را از رکورد انتخاب‌شده به #lbImage.alt منتقل می‌کند.
- گزارش تفصیلی: [Poulad gallery/lightbox browser validation](evidence/poulad-lightbox-browser-validation-2026-12-07.md).
- این نتیجه فقط Poulad را می‌بندد؛ Quick View دمو Pari Gold هنوز تست runtime مرورگر در این بسته ندارد. RI7-148 در سطح کلی به‌صورت partially resolved باقی می‌ماند.
- Task #15 همچنان Open / In Progress است.


## Reconciliation of Issue #15 and current work status — 2026-12-09

A complete review of the Issue #15 body and all 14 top-level comments was recorded in [Issue 15 directive reconciliation](evidence/ISSUE-15-DIRECTIVE-RECONCILIATION-2026-12-09.md). This supersedes older open-item notes where later evidence has closed an item (notably Q-002 identification/capture and the two dynamic modal checks in RI7-148); historical entries remain as dated history.

### Q-page status as of 2026-12-09
- Q-002 is identified from Arshia's 9-Dec instruction and owner-captured: HTTP 200, no redirects, one self-canonical, index/follow, one H1, matching OG URL and valid JSON-LD. See [Q-002 validation](Task15-Q002/Q002-VALIDATION-2026-12-09.md).
- Q-001 and Q-003 were owner-captured at 13:02:54 +03:30; both HTTP 200, no redirects, one self-canonical, index/follow, one H1 and valid JSON-LD. See [Q-001/Q-003 validation](evidence/Q001-Q003-VALIDATION-2026-12-09.md).
- Both Q-003 image assets referenced by JSON-LD and OG/lead image independently returned HTTP 200/image-webp. The URL difference alone is not a confirmed defect; no patch is indicated. See [asset check](evidence/Q003-SCHEMA-IMAGE-ASSET-CHECK-2026-12-09.md).

### Current direction
Arshia's latest 9-Dec summary is the current backlog instruction because the private raj-ops-hub backlog is not accessible to the assignee. T-SEO-014/015/016/017/018 are complete or decision-ready (016 has a depth limitation); T-SEO-020 is superseded; T-SEO-021/022 are regression-only. Current focus at that date: six case-study robots/inspection reconciliation, sitemap/indexability, raw HTML/DOM + orphan/depth, real link errors, Bingbot 403 cause, priority canonical, contextual internal-link map, lab/field CWV, and broader Schema QA. The Tala noindex hold was superseded by management's explicit Item 3 decision on 2026-12-10: all four designated subpages are index,follow (owner-verified); the 19 other intentional noindex cases remain unchanged. Do not repeat RI7-148 modal tests absent regression. Add authorization and rollback references to RI7-144–RI7-147.

**Task #15 remains Open / In Progress.** No Production change, indexing request, or issue-state change is authorized by this documentation update.

## Priority audit script update — 2026-12-09

The read-only priority audit script was updated to explicitly include Q-001, Q-002, Q-003 and the six Work-linked Case Studies, in addition to Home, Services, Work, Blog Hub and all sitemap-discovered URLs. The six Case Study paths use the verified `/case-studies/*.html` routes from the existing Work-link inventory. The coverage CSV now checks all 13 explicit priority targets for sitemap membership. The 500-target ceiling, request pacing and read-only behavior remain unchanged.

- [Script update evidence](evidence/PRIORITY-AUDIT-SCRIPT-UPDATE-2026-12-09.md)
- [Updated PowerShell script](scripts/task15-priority-pages-sitemap-audit.ps1)

The updated script has been checked in GitHub, but it has not yet been executed against Production. Current HTTP/robots/indexability results remain pending the owner's Windows capture.


## وضعیت اجرایی تکمیلی — 2026-12-09

- تطبیق ۳۲ URL در sitemap با capture صفحات، HTTP، robots، canonical و گراف لینک داخلی در گزارش [Sitemap/Indexability/Inlink/Depth Reconciliation](evidence/SITEMAP-INDEXABILITY-INLINK-DEPTH-RECONCILIATION-2026-12-09.md) ثبت شده است.
- شش Case Study صفحه Work در capture مورخ ۷ دسامبر از نظر HTTP 200، zero redirect، self-canonical، index/follow، یک H1، sitemap، inbound links و depth=2 تأیید شده‌اند.
- سه مقاله Blog Hub که در Blog Hub لینک شده‌اند اما در sitemap snapshot مورخ ۷ دسامبر حضور ندارند، به‌عنوان candidate omission در RI7-151 تا RI7-153 ثبت شده‌اند؛ وضعیت جاری نیازمند Capture تازه است.
- تحلیل گراف محدود به ۳۲ URL است: ۷۶۴ anchor داخلی از ۲۹ صفحه، ۳۲/۳۲ صفحه reachable از Home و بدون orphan در همین مجموعه؛ ۷۴ مقصد داخلی خارج از sitemap هنوز از نظر HTTP بررسی نشده‌اند.
- وضعیت PowerShell: ادعای قبلی parser-fix اصلاح شد. اسکریپت audit هنوز در Windows PowerShell 5.1 parse نشده و نباید تا مقایسه فایل دقیق Desktop و Parser PASS اجرا شود.
- RI7-144 تا RI7-147 از نظر نتیجه فنی owner-reported PASS هستند، اما مرجع مجوز Production و rollback دقیق هنوز در شواهد بررسی‌شده پیدا نشده است.
- Task #15 همچنان Open / In Progress است. هیچ Production change، sitemap/robots change، index request یا Issue closure انجام نشده است.


- نقشه لینک‌سازی داخلی زمینه‌ای برای T-SEO-010/T-SEO-019 آماده و مستند شده است؛ فقط پیشنهاد است و هیچ لینکی اجرا نشده.
- T-SEO-012 به مرحله coverage triage رسیده: ۱۲/۳۲ صفحه دارای JSON-LD شناسایی‌شده‌اند؛ ۲۰ صفحه بدون JSON-LD به‌تنهایی defect نیستند. طراحی/اعتبارسنجی نهایی Schema باز است.
- T-SEO-011 Core Web Vitals هنوز اندازه‌گیری نشده؛ هیچ امتیاز یا داده میدانی ادعا نشده است.

- از ۷۴ مقصد داخلی خارج از sitemap، ۱۸ مورد با Capture قبلی ۲۷ URL (۳ دسامبر، HTTP 200/zero redirect) هم‌پوشانی دارند؛ ۵۶ مورد در آن bundle نیستند و باید با سایر شواهد قبلی تطبیق داده شوند، نه اینکه یک‌باره ۵۶ تست تازه اجرا شود.

- رجیستر جاری ۱۵۳ ردیف × ۱۶ ستون معتبر دارد. ۱۰۲ مورد UNVERIFIED باقی است که همگی review priority هستند (۹۳ canonicalised، ۶ redirected، ۳ canonical_missing)؛ هیچ مورد high/medium در وضعیت UNVERIFIED نیست. ممیزی مقایسه‌ای کامل با baseline ۱۸۹ URL هنوز انجام نشده است.


## Task 15 Item 14 — Backup integrity and isolated restore rehearsal (2026-12-12)

- Four pre-change HTML files from Item 7 were staged in a separate repository restore-set and independently SHA-256 verified against the 317-row Task 12 manifest: **4/4 exact matches**.
- Detailed report: [Item 14 backup integrity and isolated restore rehearsal](item14/ITEM14-BACKUP-INTEGRITY-AND-RESTORE-REHEARSAL-2026-12-12.md).
- File manifest: [ISOLATED-RESTORE-MANIFEST.csv](item14/ISOLATED-RESTORE-MANIFEST.csv); staged files: [isolated restore-set](item14/isolated-restore/restore-set/).
- The actual 2026-12-03 full-account backup archive and authoritative provider metadata were not available for inspection. Archive integrity/membership, full extraction, database/mail restoration and runtime behavior remain unverified.
- **Item 14 status: PARTIAL / BLOCKED — not complete.** No Production restore or change was performed, and no Issue #15 / Team Board comment was posted. The item remains open until the actual archive is supplied and isolated archive-level verification is completed.


## وضعیت و خروجی اجرایی به‌روزشده — ۲۱ دسامبر ۲۰۲۶

بر اساس [برنامه اولویت‌دار ۲۱ دسامبر](planing/plan-21-DEC.md) و [گزارش تطبیق اجرای این نوبت](evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md):

- اولویت‌های ۱ تا ۳ انجام و مستند شدند: ماتریس نوع شواهد، سه بسته تصمیم RI7-155/156/157 و ارجاع‌های مشترک به #18 و #12.
- A2 همچنان به سورس قابل‌ویرایش/Template فعلی ۷۳ صفحه صنعتی و ۱۰ هدف same-host یا Waiver صریح مالک وابسته است.
- C1 Change-Control مربوط به ۱۸ H1 ثبت شد؛ Source capture برابر 18/18 و non-H1 hash برابر است، اما DOM capture مرورگر ناموفق و مجوز انتشار Production در شواهد موجود نیست؛ تصمیم مدیریت لازم است.
- C2 برای Blog Hub LCP و Tala CLS به Trace واقعی و Layout Shift Regions نیاز دارد؛ [CWV Trace Follow-up](evidence/CWV-TRACE-FOLLOWUP-2026-12-21.md) ورودی لازم را مشخص می‌کند.
- C3 مستندات Activity 8 و چهار ردیف RI7-144 تا RI7-147 اصلاح شدند؛ متن شاهد حفظ شده و statusها استاندارد شدند.
- C4 Crosswalk شناسه‌های T-SEO ثبت شد؛ T-SEO-008 برابر DEFERRED و 021/022 فقط Regression هستند.
- C5 هنوز وابسته به تعیین تکلیف A2، C1 و C2 است؛ Task #15 همچنان OPEN / Review باقی می‌ماند.

**هیچ Production change، Deploy، Rollback، درخواست Indexing، Issue comment، Board transition یا بستن Issue انجام نشد.**

- [H1 Change-Control Record](evidence/H1-CHANGE-CONTROL-RECORD-2026-12-21.md)
- [CWV Trace Follow-up](evidence/CWV-TRACE-FOLLOWUP-2026-12-21.md)
- [T-SEO Backlog Crosswalk](evidence/T-SEO-BACKLOG-CROSSWALK-2026-12-21.md)
- [Prioritized Execution Reconciliation](evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md)


**Commitهای اجرای اولویت‌های ۲۱ دسامبر:** [بسته اصلی مستندات و وضعیت‌ها — c2a896a89bb76dafaa4df733e59fc9992637da5b](https://github.com/iemawant/development/commit/c2a896a89bb76dafaa4df733e59fc9992637da5b)؛ [ثبت روزنگار اجرایی — 31d090fc3401d719c9acc331416cbbbe94629f79](https://github.com/iemawant/development/commit/31d090fc3401d719c9acc331416cbbbe94629f79).


## A2 Source audit — 21 December 2026

- [Editable source audit and findings](evidence/A2-SOURCE-AUDIT-2026-12-21.md)
- [73-row approved source patch manifest](evidence/A2-SOURCE-PATCH-MANIFEST-2026-12-21.csv)
- [PowerShell 5.1 local-copy patch script](A2-APPLY-LOCAL-SOURCE-PATCH.ps1)
- Current status: source audit complete; local patch not yet executed; one extra English sitemap URL requires scope decision; ten Same-host source diffs remain separate.


## Item 14 final disposition correction — 2026-12-21

The interim `PARTIAL / BLOCKED` wording above is superseded by the final owner-accepted disposition in [ITEM14-BACKUP-INTEGRITY-AND-RESTORE-REHEARSAL-2026-12-12.md](item14/ITEM14-BACKUP-INTEGRITY-AND-RESTORE-REHEARSAL-2026-12-12.md), especially Sections 13–14.

- **Final status: COMPLETE for the agreed Item 14 scope**, not an unrestricted full-account/service-level restore certification.
- The 2026-12-03 archive passed full member-stream verification and isolated extraction: 4,319/4,319 regular files; the in-root `private_html -> ./public_html` symlink resolved safely; the four approved pre-change HTML files matched 4/4.
- The 2026-12-09 archive is **not accepted** as the rollback source for this four-file batch (0/4 match).
- Database/mail/DNS/cron/hosting-configuration runtime restoration was not independently rehearsed; the responsible technical owner accepted provider-assisted recovery as the operational boundary.
- No Production restore or mutation was performed.

This dated addendum corrects the stale interim status without deleting the historical record.


## C2 Trace and source review — 21 December 2026

- [C2 Trace and Source Review](evidence/C2-TRACE-AND-SOURCE-REVIEW-2026-12-21.md)
- [CWV Trace Follow-up](evidence/CWV-TRACE-FOLLOWUP-2026-12-21.md)
- Owner-supplied traces received. Blog PHP source confirms all dynamic article-card images use lazy loading; exact LCP image mapping remains open. Tala's impacted nodes are identified, but source CSS and final Trace geometry conflict; the referenced shared `/assets/rajh-demo.js` is missing from the evidence snapshot.
- C2 remains partial; no patch, retest or Production change has been made.


## Current Task 15 disposition — 2026-12-21

- A2 owner confirmations are recorded; source canonical mapping matches, with owner-run verification limitations retained.
- C1 is owner-reported as accepted by management; Source+hash evidence retained, DOM PASS not claimed, Production rollback remains unavailable without exact backup.
- C2 traces have been reviewed, the dynamic newest-article LCP behavior is confirmed, and the shared demo toolbar's late DOM insertion mechanism is identified. [Local patch candidates](evidence/C2-LOCAL-PATCH-CANDIDATES-2026-12-21.md) are ready for local implementation; retest is pending.
- Task #15 remains OPEN / REVIEW. Do not mark Done or deploy without management review and the required local patch/retest evidence.


## C2 update — 2026-12-25

- The corrected 2026-12-24 Blog/Toolbar retest is recorded as **32 PASS / 1 FAIL / 3 INFO / 4 MANUAL_REQUIRED**. The sole automated failure is the Source/Preview Blog PHP hash mismatch; browser Console/keyboard and CWV evidence remain open.
- The owner-run manual observations for pagination and basic contact Toolbar operation are retained as owner-reported checks; they do not prove Escape/focus behavior or CLS improvement.
- The 2026-12-25 review and local-only patch handoff is documented in [C2 Execution Review and Local Patch](01-24-DEC/Task15-C2-Execution-Review-and-Local-Patch-2026-12-25.md).
- A guarded PowerShell 5.1 script is available at [Task15-C2-Apply-Blog-LocalParityPatch.ps1](scripts/Task15-C2-Apply-Blog-LocalParityPatch.ps1). It has not been executed on the owner's desktop. C2 remains OPEN; no Production change or Team Board comment was made.


---

## C5 final documentation package — 28 December 2026

**Current disposition:** `C5_DOCUMENTATION_PACKAGE_PREPARED_WITH_C2_ACCEPTANCE_GATES_OPEN`. The package consolidates the latest evidence without converting owner-reported or local-only results into independent Production verification.

- [C5 Final Documentation and Acceptance Readiness](evidence/C5-FINAL-DOCUMENTATION-AND-ACCEPTANCE-READINESS-2026-12-28.md) — final A/B/C status, evidence provenance, acceptance limitations, open gates and review recommendation.
- [Evidence Index](evidence/README.md) — updated with the C5 package and direct links to the controlling evidence.
- [A2 93-row Canonical Decision Matrix](ALL-eslahi/A2-CANONICAL-DECISION-MATRIX.csv) — ten same-host rows reconciled to the 21-Dec owner confirmation; no patch required for those rows.
- [Findings Register](FINDINGS_REGISTER.csv) — RI7-154 updated with the 25-Dec local Blog patch result; browser/CWV verification remains pending.
- [C2 Execution Review and Local Patch Handoff](01-24-DEC/Task15-C2-Execution-Review-and-Local-Patch-2026-12-25.md) and [C2 Local Blog Patch Result](evidence/C2-LOCAL-BLOG-PATCH-RESULT-2026-12-25.md) — local PHP syntax and Source/Preview byte parity are PASS; post-patch browser/performance checks are not yet evidenced.

### Final review boundary

A1, A3, B1, B2, C1, C3 and C4 retain their recorded acceptance statuses and limitations. A2 has 93/93 rows reconciled, including the current 73-page source canonical audit and owner disposition for same-host candidates; Production recapture limitations remain. C2 is still OPEN/PARTIAL: the four remaining gates are Blog browser regression (pagination/Console/Network), Toolbar keyboard/focus, Blog LCP trace, and Tala CLS trace.

The 24-Dec retest result (32 PASS / 1 FAIL / 3 INFO / 4 MANUAL_REQUIRED) is historical pre-patch evidence. The 25-Dec local patch resolves PHP lint and local byte parity only; it is not a full post-patch retest. Task #15 remains open pending C2 evidence and explicit management review. No Production deployment or Issue closure is implied.
