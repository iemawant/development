# Task 15 — فهرست نهایی کارهای باقی‌مانده
**تاریخ مبنا:** ۲۱ دسامبر ۲۰۲۶  
**Issue مرجع:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**سند اجرایی مبنا:** [eslahi.md](./eslahi.md)  
**آخرین دستور کنترل‌کننده مدیریت:** [کامنت ۲۰ دسامبر ۲۰۲۶](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7875217916)

> این سند فقط کارهای باز، وابستگی‌ها و محدودیت‌های باقی‌مانده را فهرست می‌کند. فعالیت‌های پذیرفته‌شده دوباره اجرا نمی‌شوند. «محدودیت شواهد» به معنی نقص فنی قطعی نیست. هیچ Deploy، تغییر Production، Issue comment، تغییر Project Board یا بستن Issue در دامنه این فهرست مجاز/انجام‌شده نیست.

## ۱. جمع‌بندی وضعیت

| بخش | وضعیت فعلی | آنچه واقعاً باقی مانده |
|---|---|---|
| A1 — Activity 3 | **COMPLETE** | مورد اجرایی باز گزارش نشده؛ فقط در صورت شاهد Regression جدید بازبینی شود. |
| A2 — ۹۳ Canonical Mapping | **OWNER_CONFIRMED_WITH_EVIDENCE_LIMITATIONS / SOURCE_CANONICALS_MATCHED** | سورس جدید در commit `450eb85c691f6490627cc87a8979e5a7225d7813` بررسی شد؛ ۷۳/۷۳ مسیر A2 موجود و Canonicalهای ۷۳ صفحه با سیاست self-canonical منطبق‌اند. گزارش قبلی مبتنی بر سورس قدیمی superseded شد. مقاله انگلیسی اضافه با تصمیم مالک در Sitemap حفظ می‌شود. مالک تأیید کرده CSSها در هاست وجود دارند، sitemap.xml و robots.txt در ریشه هاست قرار دارند و باز می‌شوند؛ این موارد OWNER_RUN_CONFIRMATION هستند و پاسخ/هدر مستقل در این محیط Capture نشده است. PWA_NOT_REQUIRED و 404 owner-run test تعیین تکلیف شده‌اند. هیچ نقص Production از این موارد اثبات نشده؛ Source recapture/HTTP مستقل محدودیت شواهد باقی می‌ماند. |
| A3 — Activity 6 | **COMPLETE_WITH_EVIDENCE_LIMITATIONS** | محدودیت indexability داروخانه مهرگان و تفاوت نوع شاهد تست دستی Arka Phone حفظ شود؛ تصمیم درباره نیاز به پیگیری بیشتر با مدیریت است. |
| B1 — Activity 8 | **ACCEPTED_WITH_LIMITATION** | محدودیت‌های TLS metadata، DOM مرورگر و تأیید مرورگر دو URL اصلی ثبت‌شده باقی است؛ فقط در صورت درخواست مدیریت تکمیل شود. |
| B2 — Sitemap / Blog Hub / Case Studies | **CLOSED_WITH_LIMITATIONS** | چهار سابقه GSC در مخزن پیدا نشده؛ تست خودکار Pagination هنوز PASS ندارد و طبق دستور قبلی مسئولیت مدیریت است. |
| C1 — H1 Change Control | **OWNER_REPORTED_MANAGEMENT_ACCEPTANCE / SOURCE_EVIDENCE_ACCEPTED_WITH_DOM_LIMITATION** | Change-Control Record برای ۱۸ مقاله ایجاد شد؛ Source capture 18/18 و non-H1 hash 18/18؛ DOM capture ناموفق و مجوز Production نیازمند تصمیم مدیریت است. |
| C2 — Core Web Vitals | **ROOT_CAUSE_MECHANISM_IDENTIFIED_PATCH_CANDIDATES_READY_RETEST_PENDING** | هر دو Trace و سورس مشترک rajh-demo.js/rajh-demo.css از V8 source-rundown بررسی شد؛ Blog LCP پویا و متعلق به تصویر شاخص جدیدترین مقاله است؛ مکانیزم late DOM insertion ابزار نوار دمو شناسایی و Patch محلی پیشنهادی ثبت شد؛ retest و پذیرش Patch باقی است. |
| C3 — اصلاح اسناد و Findings Register | **COMPLETE** | Tala و ردیف ۷ Activity 8 اصلاح شدند؛ RI7-144 تا147 status استاندارد شد و متن قبلی در raw_evidence حفظ شد؛ RI7-155 تا157 و T-SEO-008 همسان‌سازی شدند. |
| C4 — Crosswalk بک‌لاگ | **COMPLETE_WITH_SOURCE_ACCESS_LIMITATION** | Crosswalk بر اساس خلاصه رسمی مدیریت و شواهد Task 15 ایجاد شد؛ مخزن خصوصی مستقیماً خوانده نشد؛ T-SEO-008 DEFERRED است. |
| C5 — بسته نهایی | **PARTIAL / DEPENDENCIES_OPEN** | README، Evidence Index و گزارش تطبیق به‌روز شدند؛ بسته نهایی Review پس از اجرای Patchهای C2 در Local/Preview، retest و تأیید نهایی مدیریت آماده می‌شود. محدودیت‌های owner-run و rollback C1 باید صریح بمانند. |

## ۲. کارهای باز واقعی

### ۲.۱ A2 — سورس جدید Raj Industrial و وابستگی‌های انتشار

**وضعیت:** **OWNER_CONFIRMED_WITH_EVIDENCE_LIMITATIONS / SOURCE_CANONICALS_MATCHED**.

**شواهد جدید:**
- سورس جاری در ریشه `21-DEC-in-progress/` و commit `450eb85c691f6490627cc87a8979e5a7225d7813` بررسی شد؛ دیگر از زیرپوشه قدیمی `raj-inustrial-source` استفاده نمی‌شود.
- ۷۳/۷۳ مسیر RI7-044 تا RI7-116 در سورس وجود دارند و هر ۷۳ Canonical با self-canonical دقیقاً مطابق مسیر مصوب است.
- در کل ۷۶ HTML، هر فایل دقیقاً یک canonical و یک H1 دارد؛ هیچ `rajindustrial.ir` در HTMLها یافت نشد.
- ۱۳/۱۳ فایل JSON معتبرند.
- گزارش تازه: [A2 Source Audit — Updated](../evidence/A2-SOURCE-AUDIT-2026-12-21-UPDATED.md)؛ موجودی دقیق: [A2 Source Inventory](../evidence/A2-SOURCE-PACKAGE-INVENTORY-2026-12-21.csv).
- گزارش قدیمی و اسکریپت Patch قبلی به‌عنوان superseded علامت‌گذاری شدند؛ اسکریپت قبلی نباید اجرا شود. برای ۷۳ Canonical فعلی Patch لازم نیست.

**تعیین تکلیف‌های مالک و محدودیت شواهد:**
1. Sitemap/robots داخل بسته Raj Industrial هنوز به دامنه قدیمی اشاره دارند؛ این فایل‌های زیرپوشه‌ای با فایل‌های ریشه هاست یکی نیستند. مالک تأیید کرده نسخه‌های ریشه `https://rajtm.ir/sitemap.xml` و `https://rajtm.ir/robots.txt` در document root قرار دارند، باز می‌شوند و مشکلی در آن‌ها ندیده است. مقاله انگلیسی اضافه حفظ می‌شود. نوع شاهد OWNER_RUN_CONFIRMATION است؛ محتوای کامل/هدرها در این اجرا مستقل Capture نشده‌اند.
2. دو CSS غایب از بسته سورس (styles.css و /assets/rajh-demo.css) طبق تأیید مالک روی هاست وجود دارند و سایت درست نمایش داده می‌شود؛ این مورد نقص Production محسوب نمی‌شود. سورس مشترک rajh-demo.css نیز از Trace تالا استخراج شده و در C2 تحلیل شده است.
3. Web Manifest: مالک PWA_NOT_REQUIRED را تأیید کرده؛ هیچ تغییر manifest لازم نیست.
4. ده مورد Same-host RI7-014/015/017/024/031/043/119/120/121/133 با بررسی زنده مالک تأیید شدند: هر دو URL متعلق به همان دمو، محتوا متناسب و canonical خودارجاع. KEEP_AS_IS؛ Redirect/Canonical patch لازم نیست.
5. 404: طراحی فعلی /404.html مورد قبول مالک است. در تست OWNER_RUN، مسیرهای ناموجود ریشه/زیرمسیر Demo و Blog HTTP 404 و بدنه همسان داشته‌اند؛ /404.html مستقیم HTTP 200 برمی‌گرداند که درست است. ErrorDocument روی مسیرهای تست‌شده رفتار مورد انتظار را دارد؛ تغییر هاست لازم/انجام‌شده نیست.
6. Source-level 73 canonical mapping کامل و منطبق است. Production recapture مستقل برای Canonicalها در این نوبت انجام نشده؛ شواهد مالک و Source capture باید با نوع شاهدشان در Review نگه داشته شوند.

**اقدام بعدی A2:** اقدام اجرایی جدیدی از مالک لازم نیست. بسته A2 برای Review مدیریت با محدودیت OWNER_RUN_CONFIRMATION آماده است؛ اگر مدیریت HTTP recapture مستقل بخواهد، Agent ارشیا یا مالک آن را انجام دهد. هیچ Deploy، Redirect، URL Inspection یا Indexing Request انجام نشود.

### ۲.۲ C1 — Change Control اصلاح H1 در ۱۸ مقاله

**وضعیت:** OWNER_REPORTED_MANAGEMENT_ACCEPTANCE / SOURCE_EVIDENCE_ACCEPTED_WITH_DOM_LIMITATION؛ مستندسازی فنی و گزارش مالک موجود است؛ Review نهایی مدیریت باقی است.

**کارهای انجام‌شده:**
- [H1 Change-Control Record](../evidence/H1-CHANGE-CONTROL-RECORD-2026-12-21.md) ایجاد شده و ۱۸ فایل هدف، Capture موجود، مقایسه non-H1 hash، محدودیت DOM و وضعیت مجوز/rollback را ثبت می‌کند.
- Source Capture مالک: ۱۸/۱۸ صفحه دقیقاً یک H1؛ non-H1 comparable hash برابر در ۱۸/۱۸.
- Browser DOM capture موفق نشده است؛ بنابراین DOM PASS ادعا نمی‌شود.
- مالک صریحاً اعلام کرده مدیریت تغییر مستقیم Production گزارش‌شده را می‌پذیرد. Source evidence از نظر مالک برای پذیرش کافی است؛ اگر مدیریت DOM مرورگر بخواهد، Capture لایو باید توسط Agent ارشیا انجام شود. DOM PASS هنوز ادعا نمی‌شود.

**تعیین تکلیف مالک:** مالک گزارش کرده مدیریت تغییر مستقیم Production را پذیرفته و Source Capture + non-H1 hash را کافی می‌داند؛ DOM فقط در صورت درخواست مدیریت توسط Agent ارشیا بررسی شود. این یک OWNER_REPORTED_MANAGEMENT_ACCEPTANCE است، نه نقل‌قول مستقل از کامنت جدید مدیر. DOM PASS ادعا نمی‌شود و Rollback Production تا ارائه backup دقیق پیش از تغییر READY نیست. شمارش ۱۸ مقاله تکرار نشود.

**اقدام باقی‌مانده:** این disposition و محدودیت‌ها در Review نهایی مدیریت پذیرفته/ثبت شوند.

### ۲.۳ C2 — دو Finding مربوط به Core Web Vitals

**شناسه:** RI7-154  
**وضعیت:** `ROOT_CAUSE_MECHANISM_IDENTIFIED_PATCH_CANDIDATES_READY_RETEST_PENDING`

دو Trace و سورس واقعی اجراشده از Trace بررسی شدند. گزارش‌ها:
- [C2 Trace and Source Review](../evidence/C2-TRACE-AND-SOURCE-REVIEW-2026-12-21.md)
- [C2 Local Patch Candidates](../evidence/C2-LOCAL-PATCH-CANDIDATES-2026-12-21.md)

**Blog Hub — LCP**
- تصویر LCP پویاست: تصویر شاخص جدیدترین مقاله؛ نمونه فعلی `digital-investment-roi.webp`. با انتشار مقاله جدید، تصویر جدید کاندید LCP می‌شود.
- در `blog.php` تمام تصاویر کارت‌ها `loading="lazy"` دارند؛ Trace نیز IMG نهایی را lazy ثبت کرده است.
- Patch پیشنهادی: فقط تصویر شاخص اولین/جدیدترین کارت eager و `fetchpriority="high"` باشد؛ سایر کارت‌ها lazy بمانند. URL تصویر hardcode نشود.
- قبل از Patch، ترتیب posts.json باید با ترتیب جدیدترین مقاله تطبیق داده شود. Patch محلی آماده مستندسازی است؛ هنوز اجرا نشده.

**Tala Javaher — CLS**
- Trace بزرگ‌ترین shift را `0.2944653` ثبت کرده و impacted geometry شامل `.worlds` از 707px به 379px و یک `.world` از 409×182px به 0×0px است.
- منبع واقعی `/assets/rajh-demo.js` (۷۸۶۵ کاراکتر) و `/assets/rajh-demo.css` از V8 source-rundown خود Trace استخراج شد.
- مکانیزم تأییدشده: اسکریپت تا DOMContentLoaded صبر می‌کند، سپس Toolbar ثابت و Spacer عادی را به ابتدای body موجود اضافه می‌کند؛ CSS ارتفاع Spacer را ابتدا 0px می‌گذارد و JS ارتفاع را اندازه می‌گیرد و تنظیم می‌کند. تابع positionDemoHeaderBelowBanner نیز top هدرهای fixed/sticky را تغییر می‌دهد. Stackهای Layout/InvalidateLayout در Trace این توابع را نشان می‌دهند.
- این مکانیزم منبع معتبر جابه‌جایی پس از Render است؛ بااین‌حال کل اختلاف هندسه .worlds/.world بدون Retest به Toolbar نسبت داده نمی‌شود.
- Patch پیشنهادی: اجرای init در ابتدای body و پیش از parse محتوای اصلی، پس از بارگذاری CSS؛ یا server-render کردن placeholder/spacer قبل از محتوای اصلی. صرفاً تغییر default height به عدد دلخواه کافی نیست.
- Patch و Retest هنوز انجام نشده‌اند.

**گام بعدی محدود:** Patchهای محلی مطابق سند C2 Local Patch Candidates، یک Retest مشابه برای Blog Hub و Tala، ثبت Diff و Rollback. فقط پس از نتیجه، بسته برای Review مدیریت آماده شود.

**محدودیت:** Traceها Lab هستند؛ CrUX/Field Data موجود نیست. هیچ GTM، Cache، Hosting یا Production change مجاز/انجام نشده است. C2 هنوز PASS/COMPLETE نیست.

### ۲.۴ C3 — اصلاح ناسازگاری مستندات و Findings Register

**وضعیت: COMPLETE**

اصلاحات این فعالیت انجام و در Findings Register و گزارش تطبیق ثبت شده‌اند:
1. چهار زیرصفحه Tala با RI7-124/126/128/131 و وضعیت گزارش‌شده index,follow هماهنگ شدند؛ ۱۹ مورد noindex عمدی دیگر دست‌نخورده ماندند.
2. ردیف ۷ ماتریس لینک داخلی با شواهد ۱۳۸ مقصد و ۵۰ مبدأ تطبیق داده شد؛ ادعای Graph/Crawl کامل مطرح نشده است.
3. RI7-144 تا RI7-147 اصلاح شدند؛ متن قبلی validation_status در raw_evidence حفظ و status کوتاه و استاندارد شد.
4. RI7-155 تا RI7-157 با وضعیت Patch محلی و محدودیت Takapo همسان شدند؛ هیچ‌کدام Production deployed اعلام نشده‌اند.
5. T-SEO-008 در وضعیت DEFERRED باقی ماند.
6. تاریخچه قبلی حذف نشد؛ تغییرات و دلیل آن‌ها در مستندات اجرا ثبت شده است.

**اقدام باز C3:** موردی باقی نمانده، مگر شاهد Regression تازه یا دستور مستقل مدیریت ارائه شود.

**شاهد:** [گزارش تطبیق اجرای Task 15](../evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md) و [Findings Register](../FINDINGS_REGISTER.csv).

### ۲.۵ C4 — Crosswalk بک‌لاگ خصوصی مدیریت

**وضعیت: COMPLETE_WITH_SOURCE_ACCESS_LIMITATION**

Crosswalk در [T-SEO-BACKLOG-CROSSWALK-2026-12-21.md](../evidence/T-SEO-BACKLOG-CROSSWALK-2026-12-21.md) ثبت شده است. شناسه‌های قابل‌مشاهده به شواهد Task 15 یا تصمیم مدیریت متصل شدند؛ T-SEO-008 برابر DEFERRED و T-SEO-021/022 فقط Regression باقی ماندند. برای T-SEO-015 دستور دقیق‌تر شش Case Study اولویت داده شد.

**محدودیت:** مخزن خصوصی raj-ops-hub مستقیماً خوانده نشده؛ Crosswalk بر اساس خلاصه رسمی مدیریت در Issue #15 و شواهد این مخزن است. اگر تأیید مستقل وضعیت خصوصی لازم باشد، مالک باید دسترسی خواندنی یا Export ارائه کند.

**اقدام باز C4:** فقط در صورت درخواست تأیید مستقل مخزن خصوصی؛ اجرای مجدد فعالیت‌های متصل‌شده لازم نیست.

### ۲.۶ C5 — بسته نهایی مستندات و Commit

پس از تعیین تکلیف A2 و C1 تا C4، بسته قابل Review شامل موارد زیر آماده شود:

1. به‌روزرسانی planing/eslahi.md با وضعیت واقعی هر فعالیت و لینک شواهد.
2. README نهایی Task 15 با تاریخ‌های واقعی و جمع‌بندی محدودیت‌ها.
3. Evidence Index با لینک مستقیم به Captureها، گزارش‌ها، CSVها، Diffها و اسناد تصمیم.
4. Findings Register استانداردشده و بدون ادعای رفع مواردی که فقط Local Patch هستند.
5. Decision Matrix نهایی ۹۳ Canonical Mapping.
6. ارجاع به ماتریس شش صفحه B1، ماتریس ۵۳ URL، Blog Hub و ماتریس شش Case Study B2؛ این ماتریس‌ها از قبل وجود دارند و نباید بی‌دلیل از نو ساخته شوند.
7. Change-Control Record مربوط به H1.
8. CWV follow-up برای Blog Hub و Tala.
9. Crosswalk بک‌لاگ مدیریت.
10. جدول نهایی A/B/C شامل نتیجه، شاهد، محدودیت، نقص واقعی، Patch محلی، وابستگی مالک و پیشنهاد پیگیری.
11. Commit محدود و قابل ردیابی و درج لینک Commit در README.

**قواعد:** زمان فاقد سند «نامشخص» بماند؛ روزنگار قبلی حفظ شود؛ گزارش تکراری صرفاً برای گفتن «انجام نشده» تولید نشود.

## ۳. سه بسته تصمیم مستقل برای RI7-155 / RI7-156 / RI7-157

طبق آخرین دستور مدیریت، این سه مورد باید به سه بسته تصمیم کوچک تبدیل شوند. Patchها موجود و Local اعتبارسنجی شده‌اند؛ تا زمانی که اختلاف نسخه مشاهده نشده، تست قبلی تکرار نشود. برای هر بسته، فایل، اثر، تست قبلی، Regression لازم و Rollback روشن باشد.

### ۳.۱ RI7-155 — Nova Pet

- **فایل:** [nova-pet.html](../activity5/patches/nova-pet.html)
- **اثر Patch:** جایگزینی مدل LocalBusiness غیرواقعی با WebPage؛ حذف داده‌های عملیاتی/هویتی تأییدنشده مانند تلفن، نشانی، ساعت کاری و قیمت.
- **تست قبلی:** یک JSON-LD؛ Parse موفق؛ type برابر WebPage؛ URL با صفحه منطبق؛ Canonical self؛ نبود فیلدهای Merchant/Business غیرمعتبر. LOCAL_PATCH_VALIDATED.
- **Regression لازم در صورت اختلاف نسخه:** یک Canonical؛ یک JSON-LD معتبر؛ تطبیق url با URL صفحه؛ حفظ متن و محتوای نمایشی؛ نبود داده تجاری ساختگی.
- **Rollback:** بازگرداندن فقط همین فایل به نسخه محلی پیش از Patch، با حفظ نسخه و SHA مرجع؛ قبل از هر انتشار احتمالی باید نسخه سالم Production و مجوز جداگانه احراز شود.

### ۳.۲ RI7-156 — Pari Gold

- **فایل:** [pari-gold.html](../activity5/patches/pari-gold.html)
- **اثر Patch:** جایگزینی JewelryStore به‌عنوان فروشگاه واقعی با WebPage؛ حذف تلفن، نشانی، ساعت کاری، sameAs و اطلاعات تجاری تأییدنشده.
- **تست قبلی:** یک JSON-LD؛ Parse موفق؛ WebPage؛ URL و Canonical self منطبق؛ حذف فیلدهای عملیاتی فروشگاه. LOCAL_PATCH_VALIDATED.
- **Regression لازم در صورت اختلاف نسخه:** همان کنترل‌های Parse/Canonical/URL و حفظ محتوای نمایشی؛ اطمینان از عدم بازگشت ادعاهای فروشگاه واقعی یا اطلاعات تماس ساختگی.
- **Rollback:** بازگرداندن فایل محلی به نسخه پیش از Patch با SHA مرجع؛ استقرار یا بازیابی Production در این بسته انجام نمی‌شود.

### ۳.۳ RI7-157 — Takapo

- **فایل:** [takapo.html](../activity5/patches/takapo.html)
- **اثر Patch:** ساده‌سازی Schema به WebPage و حذف مدل OnlineStore/Organization و داده‌های هویتی تأییدنشده.
- **تست قبلی:** یک JSON-LD معتبر؛ WebPage؛ Canonical self؛ حذف فیلدهای عملیاتی/فروشگاهی. وضعیت LOCAL_PATCH_VALIDATED_WITH_LIMITATION.
- **محدودیت مشخص:** فایل JavaScript اجرایی جست‌وجوی hash در بسته آرشیوی مبنا موجود نبود؛ عملکرد Runtime و SearchAction تأیید نشده و SearchAction در Patch جدید درج نشده است.
- **Regression لازم در صورت اختلاف نسخه:** Parse و Canonical/URL؛ حفظ رفتار نمایشی صفحه؛ اگر عملکرد جست‌وجوی hash بخشی از قابلیت صفحه است، آن را جداگانه در محیط Local تست کن؛ SearchAction را بدون شاهد عملکردی ادعا نکن.
- **Rollback:** بازگرداندن فقط فایل محلی به نسخه پیش از Patch با SHA مرجع و ثبت تفاوت؛ هیچ Deploy یا تغییر Production انجام نشود.

**مرجع مشترک سه بسته:** [A3 / Activity 6 Post-change Reconciliation](../ALL-eslahi/A3-ACTIVITY6-POSTCHANGE-RECONCILIATION-2026-12-14.md) و [سه Patch محلی](../activity5/patches/).

## ۴. محدودیت‌های پذیرفته‌شده و موارد نیازمند تصمیم — بدون اجرای مجدد خودکار

این موارد باید در ماتریس نهایی با نوع شاهد صحیح باقی بمانند. آن‌ها را با PASS مستقل اشتباه نکن.

### ۴.۱ A3 — محدودیت‌های Activity 6
- **Darokhaneh:** یک self-canonical ثبت شده؛ در Capture موجود meta robots یا X-Robots-Tag دیده نشده، پس indexability از آن Capture قطعی نیست. تصمیم مدیریت لازم است که بررسی جداگانه لازم است یا این محدودیت پذیرفته می‌شود.
- **Arka Phone:** مقصد نهایی HTTP 200 و Redirect یک‌مرحله‌ای با تست دستی مالک تأیید شده (OWNER_RUN_TEST)، اما HAR/Header dump مستقل در شواهد نیست؛ آن را INDEPENDENT_CAPTURE معرفی نکن.
- **Schema سه Demo:** JSON-LDها Parse و از نظر سازگاری محتوا بررسی شده‌اند؛ Google Rich Results Test یا Validator خارجی ادعا نشده است.

**شاهد:** [A3 reconciliation](../ALL-eslahi/A3-ACTIVITY6-POSTCHANGE-RECONCILIATION-2026-12-14.md).

### ۴.۲ B1 — محدودیت‌های پذیرفته‌شده
- تأیید مستقیم نمایش مرورگر برای دو URL اصلی Capture اولیه (/blog/ai-brand-visibility.html و /case-studies/hamisa.html) در شواهد موجود نیست؛ URLهای تأییدشده مالک در اجرای بعدی متفاوت بوده‌اند.
- TLS certificate metadata شامل Subject/Issuer/Thumbprint/Validity ذخیره نشده است.
- DOM رندرشده مرورگر و Full browser network scan انجام نشده است.
- نبود هدرهای امنیتی یا Cache directive به‌تنهایی Finding قطعی یا مجوز تغییر نیست.

B1 با ACCEPTED_WITH_LIMITATION پذیرفته شده است؛ هیچ‌کدام از این موارد به معنی مجوز اجرای مجدد شش صفحه یا تغییر Production نیست.

**شاهد:** [B1 Activity 8 Reconciliation](../ALL-eslahi/A14-DEC/B-15-DEC/B1-ACTIVITY8-RECONCILIATION-2026-12-15.md).

### ۴.۳ B2 — محدودیت‌های بسته‌شده
- چهار سابقه تاریخی GSC برای Rafting Parsi، Raika، Takapo و Pari Gold در مخزن بررسی‌شده پیدا نشده‌اند (NOT_LOCATED_IN_REVIEWED_REPOSITORY_EVIDENCE). این موضوع اثبات نمی‌کند Google هرگز آن صفحات را بررسی نکرده است.
- تست دستی مالک برای Next/Previous Pagination برابر OWNER_MANUAL_TEST = PASS است؛ اما تست خودکار کامل کلیک، مرز صفحه اول/آخر، شمارش و عدم تکرار/حذف مقاله‌ها PASS نشده است.
- طبق آخرین تصمیم، تست خودکار Pagination با مدیریت است؛ آن را دوباره به کاربر/اجراکننده این فهرست واگذار نکن و PASS فرض نکن.
- اختلاف تاریخی ۵۲/۵۳ parser حفظ شود؛ علت از شواهد موجود مشخص نیست.
- X-Robots-Tag در ۵۹/۵۹ پاسخ نهایی غایب ثبت شده؛ این موضوع به‌تنهایی noindex یا نقص indexability نیست.

B2 با CLOSED_WITH_LIMITATIONS بسته شده است؛ تست مجدد ۵۳ URL، ۲۹ مقاله یا شش Case Study انجام نشود.

**شاهد:** [B2 Final Completion Report](../ALL-eslahi/A14-DEC/B-15-DEC/B2-FINAL-COMPLETION-REPORT-2026-12-15.md).

## ۵. ارجاع موارد مشترک به Issueهای دیگر

### #18 — یافته‌های ممیزی سایت اصلی راژ
[Issue #18](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/18)

- **RAJ-A08 (هدرهای دفاعی):** شواهد Passive Security و هدرهای مشاهده‌شده در B1 را reuse کن؛ فقط خلأهای مشخص را در محدوده #18 بررسی کن. نبود هدر معادل نفوذپذیری نیست.
- **RAJ-A09 (سرعت و Cache بلاگ):** داده‌های Lighthouse و Cache در B1/C2 را لینک بده؛ اجرای دوباره Audit یا Crawl کامل #15 انجام نده.
- موارد مشترک دیگر فقط با ارجاع به شواهد موجود پوشش داده شوند؛ کارهای مستقل #18 در همان Issue باقی بمانند.

### #12 — زیرساخت فنی
[Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)

- خط پایه Work، Blog Hub و مقاله نمونه، HTTP/Redirect/Canonical/Headers و شواهد Backup/Rollback مرتبط را به #12 ارجاع بده.
- هر اصلاح محدود باید Diff، مرجع نسخه سالم، تست قبل/بعد و Rollback داشته باشد و برای Review/تصمیم استقرار ارجاع شود.
- تست‌ها و Captureهای قبلاً پذیرفته‌شده را برای #12 دوباره اجرا نکن؛ فقط لینک شواهد مشترک را ثبت کن.

**اولویت مدیریتی:** اولویت هفته #18 و سپس خروجی واقعی #16 است؛ این اولویت‌بندی مجوز گسترش دامنه یا Deploy در #15 نیست.

## ۶. مواردی که نباید دوباره اجرا یا بازگشایی شوند

- Item 12: Crawl/re-audit کامل ۲۰۷ URL.
- ۲۱ مورد alt؛ طبقه‌بندی آن‌ها پذیرفته شده است.
- H1 در ۱۸ مقاله؛ فقط Change Control در C1 باقی است.
- موجودی Sitemap ۵۳ URL و ماتریس B2؛ اجرای مجدد کامل ممنوع مگر Regression مستند.
- بررسی ۱۳۸ مقصد لینک داخلی؛ فقط تکمیل ارجاع مستند ردیف ۷ ماتریس در C3.
- Item 11: ۱۸ رابطه لینک داخلی روی ۸ صفحه؛ وضعیت Local پذیرفته‌شده است.
- Item 14: Backup integrity و isolated restore در محدوده مصوب کامل است.
- فعالیت A1 و A3، B1 و B2 در محدوده پذیرفته‌شده؛ فقط محدودیت‌های ذکرشده ثبت/برای تصمیم ارجاع شوند.
- ۱۵۴ URL Inspection در Search Console؛ درخواست Inspection یا Indexing جدید انجام نشود.
- ۱۹ مورد noindex عمدی؛ بدون تغییر بمانند.
- چهار زیرصفحه Tala مطابق Item 3 و RI7-124/126/128/131 با وضعیت گزارش‌شده index,follow حفظ شوند.
- Bingbot 403 واقعی در این تسک حل‌نشده و طبق تصمیم قبلی خارج از blockerهای خاتمه #15 است؛ T-SEO-008 در این بسته DEFERRED می‌ماند.
- هیچ اسکن کامل یا اجرای دوباره تست پذیرفته‌شده انجام نشود.

## ۷. ترتیب اولویت اجرای باقی‌مانده

| اولویت | کار | وابستگی/مانع | خروجی قابل تحویل |
|---:|---|---|---|
| 1 | ماتریس ID / شاهد / تصمیم از موارد باز و محدودیت‌های A3، B1، B2 و A2 | شواهد موجود؛ بدون اجرای مجدد | تفکیک OWNER_RUN_TEST، PASS خودکار، UNKNOWN، NOT_TESTED و DECISION_REQUIRED |
| 2 | سه بسته تصمیم RI7-155/156/157 | Patchهای موجود؛ فقط اختلاف نسخه می‌تواند تست هدفمند را توجیه کند | فایل، اثر، تست قبلی، Regression لازم و Rollback برای هر Finding |
| 3 | Cross-reference موارد مشترک #18 و #12 | لینک شواهد موجود | ارجاع دقیق بدون اجرای موازی |
| 4 | رفع وابستگی A2 | دریافت سورس فعلی ۷۳ صفحه یا Waiver مالک | Diff/rollback محلی و تطبیق سورس، یا ثبت Waiver |
| 5 | C1 تا C4 | C2 نیازمند Trace/داده؛ C3 نیازمند اصلاح مستندات؛ C4 نیازمند Crosswalk | Change Control، CWV follow-up، Diff اسناد و Crosswalk |
| 6 | C5 | تکمیل/تعیین تکلیف A2 و C1–C4 | بسته نهایی و Commit قابل Review |

طبق کامنت ۲۰ دسامبر، مرحله‌های ۱ تا ۳ در یک نوبت هدفمند ۲–۳ ساعته انجام شوند. مراحل وابسته به سورس، Trace یا تصمیم مالک جداگانه و با مانع مشخص پیگیری شوند.

## ۸. معیار آماده‌سازی برای Review نهایی

Task #15 فقط زمانی برای Review نهایی آماده است که:
- A2 یا با سورس و شواهد لازم تکمیل شده باشد یا Waiver صریح مالک ثبت شده باشد؛
- C1 تا C4 خروجی واقعی یا وابستگی/محدودیت دقیق و مسئول پیگیری داشته باشند؛
- سه بسته RI7-155/156/157 کامل و محدودیت Takapo روشن باشد؛
- Crosswalk و لینک‌های #18/#12 تکمیل شده باشند؛
- README، Evidence Index، Findings Register و جدول A/B/C در C5 هم‌خوان و قابل ردیابی باشند؛
- هیچ OWNER_RUN_TEST به‌عنوان Capture مستقل، هیچ UNKNOWN به‌عنوان PASS و هیچ Local Patch به‌عنوان Production deployed گزارش نشده باشد.

**Review-ready به معنی Done شدن خودکار نیست.** Issue #15 تا بررسی و تصمیم صریح مدیریت باز می‌ماند. هیچ Issue comment، Board transition، Deploy، Rollback یا تغییر Production در اجرای این برنامه به‌صورت خودکار انجام نمی‌شود.


## ثبت اجرای واقعی — ۲۱ دسامبر ۲۰۲۶

| اولویت | خروجی واقعی | وضعیت |
|---:|---|---|
| 1 | ماتریس ID/شاهد/تصمیم از شواهد A2/A3/B1/B2؛ تفکیک OWNER_RUN_TEST، PASS خودکار، UNKNOWN و NOT_TESTED | انجام شد؛ [گزارش اجرا](../evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md) |
| 2 | سه بسته تصمیم RI7-155/156/157؛ source-diff با baseline آرشیوی نشان داد محتوای غیر JSON-LD برابر است؛ rollback فقط محلی مستند شد | انجام شد؛ هیچ Deploy انجام نشد |
| 3 | ارجاع شواهد مشترک به #18 و #12 | انجام شد؛ بدون کامنت |
| 4 | A2 Source-level | سورس ۷۳ صفحه دریافت و تحلیل شد؛ Patch محلی آماده ولی اجرا نشده؛ URL انگلیسی اضافه، Sitemap و Source/Diff ده مورد Same-host بازند |
| 5 | C1–C4 | C1 ثبت شد و تصمیم می‌خواهد؛ C2 به Trace نیاز دارد؛ C3 و C4 انجام شدند |
| 6 | C5 | جزئیات README و Evidence Index ثبت شد؛ بسته نهایی به A2/C1/C2 وابسته است |

**وضعیت فعلی Task #15: OPEN / Review.** A2 owner-inputها تعیین تکلیف شده‌اند؛ C1 با پذیرش گزارش‌شده مالک و محدودیت DOM/rollback ثبت شده؛ C2 فقط منتظر اجرای Patch محلی و Retest است؛ C5 پس از آن برای Review مدیریت آماده می‌شود. هیچ Issue comment، تغییر Project Board، Deploy، Rollback، Production change یا درخواست Indexing انجام نشده است.


## ۹. پاسخ مالک و وضعیت پیگیری — ۲۱ دسامبر ۲۰۲۶

جزئیات کامل در [Owner Disposition and Open Items](../evidence/OWNER-DISPOSITION-AND-OPEN-ITEMS-2026-12-21.md).

- مقاله انگلیسی اضافه در Sitemap حفظ می‌شود؛ موضوع دیگر blocker نیست.
- مالک تأیید کرد CSSها روی هاست وجود دارند و سایت به‌درستی نمایش داده می‌شود؛ CSS نقص Production محسوب نمی‌شود.
- مالک تأیید کرد Sitemap و robots در ریشه document root هاست قرار دارند. محتوای زنده و status code آن‌ها هنوز از محیط مستقل قابل دریافت نبود.
- C1: مالک کفایت Source Capture و Hash را می‌پذیرد و تأیید مدیریت درباره تغییر مستقیم Production را اعلام کرده است. اگر مدیریت DOM بخواهد، Agent ارشیا باید Capture لایو بگیرد؛ DOM PASS فعلاً ثبت نمی‌شود.
- C2: منتظر دو Chrome Performance Trace از Blog Hub و Tala.
- RI7-014/015/017/024/031/043/119/120/121/133: مالک هر ۱۰ جفت را بررسی و تأیید کرد هر دو URL متعلق به همان دمو هستند، محتوا متناسب است و Canonical هر صفحه به URL خودش اشاره می‌کند؛ وضعیت OWNER_CONFIRMED_SELF_CANONICAL / KEEP_AS_IS. هیچ تغییر Canonical یا Redirect لازم نیست.
- Web manifest: مالک PWA_NOT_REQUIRED را انتخاب کرد؛ تغییر لازم نیست.
- 404: طراحی فعلی `/404.html` مورد تأیید مالک است و نباید بازطراحی شود. `/demos/404.html` باز نمی‌شود و صفحه مشترک 404 را نشان نمی‌دهد. کار باقی‌مانده اتصال ErrorDocument مشترک به `/404.html` برای مسیرهای ناموجود است. پاسخ HTTP برای URL ناموجود باید 404 باشد، نه 200؛ نمایش صفحه دوستانه و status code واقعی 404 باید همزمان برقرار باشند. قبل از تغییر، قواعد Nginx+Apache و `.htaccess` بررسی و پس از اصلاح، مسیرهای ریشه/تو در تو و فایل‌های سالم تست شوند.

**تست زنده ۲۱ دسامبر:** تلاش برای دریافت `/404.html`، `/demos/404.html`، `/sitemap.xml` و `/robots.txt` از محیط اجرا به‌علت DNS resolution failure برای `rajtm.ir` ناموفق بود. این نتیجه نه PASS است و نه FAIL سایت؛ فقط محدودیت محیط تست است.


## ۱۰. تصمیم‌های تکمیلی مالک — ۲۱ دسامبر ۲۰۲۶

- ده مورد Same-host با بررسی زنده مالک تعیین تکلیف شدند: هر دو URL در هر جفت متعلق به همان دمو هستند، محتوا متناسب است و هر صفحه Canonical خودارجاع دارد. وضعیت همه موارد `OWNER_CONFIRMED_SELF_CANONICAL / KEEP_AS_IS`؛ هیچ تغییر Canonical یا Redirect لازم نیست. مقادیر قدیمی cross-demo در raw_evidence تاریخی‌اند و باید به‌عنوان شواهد قدیمی حفظ شوند.
- Raj Industrial به‌صورت PWA مستقل نصب نمی‌شود (`PWA_NOT_REQUIRED`)؛ تغییر manifest لازم نیست.
- صفحه موجود `https://rajtm.ir/404.html` از نظر طراحی تأیید شده و بازطراحی لازم نیست. مسیر `https://rajtm.ir/demos/404.html` به صفحه مشترک هدایت/نمایش نمی‌دهد؛ باید ErrorDocument مشترک به `/404.html` متصل شود.
- معیار HTTP: مسیر ناموجود باید صفحه دوستانه 404 را نمایش دهد ولی status واقعی `404` برگرداند. پاسخ `200` برای URL ناموجود Soft 404 است و نباید پیاده‌سازی شود.
- C2 همچنان منتظر Traceهای Blog Hub و Tala است.
- جزئیات: [Owner Disposition and Open Items](../evidence/OWNER-DISPOSITION-AND-OPEN-ITEMS-2026-12-21.md).


## ۱۱. نتیجه کامل Pre-Patch Local Audit — ۲۱ دسامبر ۲۰۲۶

گزارش کامل Transcript مالک (۶۱۰ خط) خوانده و تحلیل شد: [C2 Local Pre-Patch Audit Result](../evidence/C2-LOCAL-PREPATCH-AUDIT-RESULT-2026-12-21.md).

- Blog Hub: در نسخه Local مشخص‌شده، همه تصاویر کارت‌های مقاله `loading="lazy"` دارند؛ تصویر کارت اول فاقد `fetchpriority="high"` است. ترتیب `posts.json` در نمونه فعلی با جدیدترین مقاله در ابتدای آرایه سازگار است. راهکار محدود: فقط تصویر کارت اول `loading="eager"` و `fetchpriority="high"`؛ URL تصویر همچنان از رکورد مقاله خوانده شود.
- Tala: `rajh-demo.js` نوار ثابت و Spacer را پس از `DOMContentLoaded` به ابتدای body اضافه می‌کند؛ Spacer ابتدا صفر است و بعد از اندازه‌گیری تغییر می‌کند. این مکانیزم علت محتمل و مستند CLS است، اما پذیرش نهایی نیازمند Retest و بررسی bounding box عناصر است.
- Local HTTP: درخواست‌های `localhost` و `rajtm.local` به‌علت شرط عمومی `%{HTTPS} !=on` در ریشه `.htaccess` به Production redirect می‌شوند. VirtualHost محلی وجود دارد؛ بنابراین تست قبلی واقعاً Local نبوده است. HTTPS محلی نیز به‌دلیل عدم اعتماد به certificate تست معتبر نیست.
- Hash و تاریخ فایل‌های Local در گزارش جدید ثبت شده‌اند؛ این نسخه‌ها با Production به‌صورت مستقل تطبیق داده نشده‌اند.

**وضعیت C2:** source audit کامل شد؛ Patch و browser retest هنوز انجام نشده‌اند. قدم مهندسی بعدی، ایجاد Preview محلی ایزوله با rewrite بدون canonical redirect عمومی، سپس اعمال Patch محدود Blog و Tala و اجرای PHP/DOM/Performance regression است. هیچ Production change یا Deploy انجام نشده است.

**وضعیت کل Task #15: OPEN / NOT READY FOR FINAL ACCEPTANCE.** C5 تا بسته‌شدن C2 با شواهد retest و تعیین تکلیف تصمیم‌های مدیریتی نباید PASS یا Done اعلام شود.


## ۱۲. اصلاح وضعیت Preview پس از اجرای مجدد — ۲۳ دسامبر ۲۰۲۶

گزارش ۱۴:۴۷ مالک در [C2 Preview Direct VirtualHost Readiness](../evidence/C2-PREVIEW-DIRECT-VHOST-READINESS-2026-12-23.md) ثبت شده و یافته قدیمی «Apache فقط روی 8080 گوش می‌دهد و با VirtualHost پورت ۸۰ مغایر است» را صریحاً supersede می‌کند.

- Apache فعال XAMPP با PID 20448 روی پورت‌های 80 و 443 Listen دارد؛ تنظیم `Listen 80` و هر دو VirtualHost روی `*:80` منطبق‌اند.
- `httpd.exe -t` برابر Syntax OK و `httpd.exe -S` شامل هر دو vhost مورد انتظار است؛ PHP CLI نسخه 8.2.12 تأیید شد.
- دو فایل `blog.php` و `blogmaker/posts.json` در Project و Preview از نظر SHA-256 برابرند؛ فایل Tala و دو asset مشترک JS/CSS و نیز `.htaccess` در Preview وجود ندارند.
- `rajtm-local.test` هنوز در Windows Hosts به 127.0.0.1 نگاشت نشده است.
- درخواست‌های قبلی `Invoke-WebRequest` به `rajtm.local` و `localhost` پس از دنبال‌کردن Redirect به Production رسیده‌اند و Local PASS نیستند.

**گام بعدی:** اجرای تست مستقیم با curl به `127.0.0.1`، Host header صریح `rajtm-local.test` و بدون دنبال‌کردن Redirect؛ سپس تکمیل Fixture و تطبیق Hash فایل‌های ضروری. تا اثبات مسیر محلی و تکمیل Fixture، C2 Patch/Retest شروع نمی‌شود.

**وضعیت فعلی C2 Preview:** `PREVIEW_PARTIALLY_READY_DIRECT_VHOST_TEST_PENDING`. هیچ تغییر Apache، Hosts، فایل‌های Project/Preview، Production، Issue یا Board در اجرای این نوبت انجام نشده است.


## ۱۳. نتیجه تست مستقیم VirtualHost محلی — ۲۳ دسامبر ۲۰۲۶

Transcript مالک در [Task15-C2-Preview-Direct-VHost-Test.txt](../A-23-DEC/Task15-C2-Preview-Direct-VHost-Test.txt) اجرا و تحلیل شد؛ [گزارش نتیجه](../evidence/C2-DIRECT-VHOST-TEST-RESULT-2026-12-23.md).

- درخواست مستقیم به `127.0.0.1` با Host header برابر `rajtm-local.test` به Apache محلی رسید؛ ریشه Preview پاسخ 403 داد.
- `/blog.php` در همان Host پاسخ 200 از Apache/PHP محلی داد؛ اجرای PHP برای این endpoint موفق است.
- مسیر `/demos/tala-javaher/` پاسخ 404 داد؛ وجود مسیر/فایل در Preview هنوز تأیید نشده است.
- درخواست با Host برابر `rajtm.local` پاسخ 301 به Production داد؛ این رفتار vhost پروژه اصلی است و نباید Local PASS شمرده شود.
- چون درخواست‌ها بدون دنبال‌کردن Redirect اجرا شدند، خروجی‌ها پاسخ واقعی Apache محلی‌اند. Host header صریح DNS را برای curl دور می‌زند، اما دسترسی عادی مرورگر همچنان به Hosts mapping نیاز دارد.

**وضعیت C2:** `DIRECT_APACHE_REACHABILITY_CONFIRMED_BLOG_PHP_PASS_PREVIEW_ROOT_403_TALA_404_FIXTURE_REVIEW_REQUIRED`. علت دقیق 403 هنوز معلوم نیست. گام بعدی فقط ممیزی read-only تنظیمات DocumentRoot/DirectoryIndex/دسترسی و فایل‌های Fixture است؛ Patch تا رفع موانع Preview و تأیید کاربر شروع نمی‌شود.

هیچ Patch، Deploy، تغییر Production، Apache/Hosts، Issue یا Board transition انجام نشده است.


## ۱۴. تشخیص علت 403 در Preview — ۲۳ دسامبر ۲۰۲۶

گزارش خام: [Task15-C2-Preview-403-Diagnosis.txt](../A-23-DEC/Task15-C2-Preview-403-Diagnosis.txt)؛ تحلیل: [C2 Preview 403 Diagnosis](../evidence/C2-PREVIEW-403-DIAGNOSIS-2026-12-23.md).

- علت 403 ریشه مشخص شد: در DocumentRoot مربوط به `rajtm-local.test` هیچ index file وجود ندارد و vhost فقط `Options FollowSymLinks` دارد؛ بنابراین Directory Listing غیرفعال است و Apache نمی‌تواند صفحه ریشه‌ای ارائه کند.
- ACLهای NTFS نمایش‌داده‌شده دسترسی Read/Execute برای BUILTIN\Users دارند و Deny صریحی مشاهده نشد؛ شواهد از مشکل ACL پشتیبانی نمی‌کنند.
- `blog.php` و `blogmaker/posts.json` در Preview با Source هم Hash هستند. فایل‌های `index.html`، JS/CSS دمو، Tala index و `.htaccess` در Preview موجود نیستند. نبود Tala index علت قابل اتکای 404 است.
- `AllowOverride None` در vhost Preview یعنی کپی `.htaccess` به‌تنهایی قواعد آن را فعال نمی‌کند؛ فعال‌سازی آن نیازمند تصمیم جداگانه است.

**گام بعدی:** بررسی read-only سورس index، .htaccess و وابستگی‌های ارجاع‌شده؛ سپس آماده‌سازی محدود Fixture در Preview با تأیید جداگانه. Directory Listing فعال نشود. هیچ فایل یا تنظیمی در این مرحله تغییر نکرده است.


## ۱۵. ممیزی وابستگی سورس C2 — ۲۳ دسامبر ۲۰۲۶

گزارش خام: [Task15-C2-Source-Dependency-Audit.txt](../A-23-DEC/Task15-C2-Source-Dependency-Audit.txt)؛ تحلیل: [C2 Source Dependency Audit](../evidence/C2-SOURCE-DEPENDENCY-AUDIT-2026-12-23.md).

- صفحه اصلی به چندین CSS، فونت، تصویر، JS، chatbot و مسیرهای HTML دیگر وابسته است؛ کپی صرف index.html یک Preview کامل ایجاد نمی‌کند.
- متن فارسی index در Transcript به‌دلیل Decode پیش‌فرض Get-Content به‌صورت mojibake نمایش داده شده؛ این شاهد خرابی بایت سورس نیست. پیش از بررسی محتوایی باید UTF-8 صریح خوانده شود.
- `.htaccess` سورس دارای Rewrite عمومی HTTP به HTTPS با مقصد `https://rajtm.ir` است؛ بنابراین نباید بدون بازطراحی شرط‌ها در Preview کپی/فعال شود، چون می‌تواند ترافیک تست را به Production هدایت کند. vhost فعلی Preview نیز `AllowOverride None` دارد.

**گام بعدی:** ممیزی read-only وابستگی‌ها و SHA-256 با Decode صریح UTF-8 برای Blog Hub و Tala؛ سپس آماده‌سازی Fixture محدود در Preview. هیچ تغییری در سورس، Preview، Apache، Hosts، Production، Issue یا Board انجام نشده است.


## ۱۶. نتیجه ممیزی UTF-8 و وابستگی‌های Blog/Tala — ۲۳ دسامبر ۲۰۲۶

گزارش خام: [Task15-C2-UTF8-Dependency-Audit.txt](../A-23-DEC/Task15-C2-UTF8-Dependency-Audit.txt)؛ تحلیل: [C2 UTF-8 Dependency Audit Result](../evidence/C2-UTF8-DEPENDENCY-RESULT-2026-12-23.md).

- `blog.php` و `blogmaker/posts.json` در Source و Preview از نظر SHA-256 برابرند؛ JSON با ۲۹ رکورد Parse شد. تمام تصاویر کارت‌ها هنوز `loading="lazy"` دارند. قبل از Patch کارت اول باید منطق Sort/Filter تأیید شود؛ سه رکورد اول تاریخ یکسان دارند و صرف ترتیب آرایه اثبات جدیدترین‌بودن نیست.
- فایل Tala و دو asset مشترک JS/CSS در Source موجود ولی در Preview غایب‌اند. HTML تالا علاوه بر آن‌ها به favicon، stylesheet، تصاویر، پنج JS و مسیرهای داخلی دیگر وابسته است؛ ممیزی فعلی Manifest انتقالی کامل CSS/JS نیست.
- خواندن صریح UTF-8 برای چهار فایل بررسی‌شده موفق بود؛ این نتیجه فقط همان چهار فایل را پوشش می‌دهد.

**گام بعدی:** بررسی read-only منطق ترتیب مقالات در ابتدای `blog.php` و ممیزی بازگشتی وابستگی‌های Tala با وجود/عدم وجود و SHA-256 در Source و Preview. تا تکمیل Manifest هیچ فایلی کپی یا Patch نشود.


## ثبت اجرای C2 — ۲۳ دسامبر ۲۰۲۶، ۱۶:۲۷

- گزارش [C2 Ordering and Dependency Reconciliation](../evidence/C2-ORDERING-AND-DEPENDENCY-RECONCILIATION-2026-12-23.md) بر اساس Capture مالک بررسی شد.
- PHP هیچ sort تاریخ‌محور ندارد و ترتیب اولین کارت از آرایه JSON می‌آید؛ ۲۹ رکورد parse شدند، اما ۱۸ رکورد هم‌تاریخ فاقد timestamp معتبر برای تعیین ترتیب دقیق هستند. بنابراین شرط «اولین رکورد همیشه جدیدترین انتشار است» هنوز کامل اثبات نشده است.
- فهرست بازگشتی Tala کامل نیست و مسیر shared toolbar در آن درست resolve نشده؛ تا manifest دقیق و fixture ایزوله تأیید نشوند، هیچ فایل کپی یا Patch اجرا نمی‌شود.
- C2 همچنان PARTIAL / PREVIEW_FIXTURE_AND_PATCH_RETEST_PENDING است. گزارش جزئیات و محدودیت‌ها در سند بالا ثبت شده است.
- مستندات Execution Log و Evidence Index به‌روزرسانی شدند. هیچ Issue comment، Board transition، Production/Apache/Hosts change یا Deploy انجام نشد.


## C2 status addendum — 2026-12-23 16:35 (+03:30)

The 16:31 Tala dependency audit and 16:35 exact-tree inventory supersede any implication that the Preview fixture is ready. The Tala scan resolved only three files (all missing from Preview) and left 31 references unresolved; the exact-tree inventory reports 23 required paths missing and zero exact matches. The Blog Hub ordering review confirms no PHP date sort and cannot establish ordering among 18 same-day records; Trace nodeId 1410 is not mapped to the first-card image. C2 therefore remains **PARTIAL / BLOCKED**, with no patch or retest claimed. See [C2 Tala Dependency Audit Review](../evidence/C2-TALA-DEPENDENCY-AUDIT-REVIEW-2026-12-23.md) for the remaining gates. Do not copy source `.htaccess`, enable directory listing, modify Production, or close C2 until the isolated fixture, both patches and comparable retests pass.


## ۱۷. تطبیق Missing File Reference Audit — ۲۳ دسامبر ۲۰۲۶

گزارش خام: [Task15-C2-Missing-File-Reference-Audit.txt](../A-23-DEC/Task15-C2-Missing-File-Reference-Audit.txt)؛ تحلیل: [C2 Missing File Reference Reconciliation](../evidence/C2-MISSING-FILE-REFERENCE-RECONCILIATION-2026-12-23.md).

- ۷۷ فایل Tala در Source موجود و در Preview غایب‌اند. از ۲۳ فایل متنی اسکن‌شده، هر ۲۳ فایل بدون خطای خواندن بررسی شدند.
- ۲۵ فایل دارای ارجاع مستقیم متنی‌اند و باید در Manifest کامل Fixture به‌عنوان candidate ضروری لحاظ شوند. ۵۲ فایل فاقد تطبیق متنی‌اند؛ این وضعیت اثبات نمی‌کند که فایل‌ها در Runtime استفاده نمی‌شوند. ۵۱ مورد تصویر هستند و نیازمند بررسی ارجاع پویا/CSS/Network‌اند.
- `robots.txt` دمو یک مورد SEO مستقل است؛ `sitemap.xml` به‌صورت مستقیم از آن ارجاع شده و فقط در صورت آزمون رفتار SEO باید در Fixture بماند.
- `demos/tala-javaher/index.html` در Source وجود دارد ولی در Preview غایب است؛ این شکاف entry-point جدا از ۷۷ فایل nested است.
- **گام بعدی:** ساخت Manifest نرمال‌شده و بازگشتی با گروه‌های root entry/transitive، nested routes، shared toolbar، SEO-only و runtime-unclassified؛ برای هر مسیر referrer/type/existence/bytes/SHA-256/disposition ثبت شود. تا بازبینی Manifest هیچ فایل کپی یا حذف نشود.

**وضعیت C2:** `C2_PARTIAL_BLOCKED_TALA_MISSING_FILES_CLASSIFIED_STATICALLY_25_DIRECT_REFERENCES_52_UNCLASSIFIED_NO_RUNTIME_PROOF_ROOT_INDEX_MISSING_NO_PATCH_NO_RETEST`. هیچ Patch، Retest، تغییر Source/Preview/Production، Apache/Hosts، Issue یا Board انجام نشد.


## ۱۸. وضعیت C2 پس از Retest و Source Comparison — ۲۵ دسامبر ۲۰۲۶

گزارش مبنا: [کامنت 8027151367 در Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-8027151367).

- Retest اصلاح‌شده ۲۴ دسامبر: **32 PASS / 1 FAIL / 3 INFO / 4 MANUAL_REQUIRED**. Syntax دو PHP، JSON با ۲۹ مقاله، HTTP 200 ریشه و Blog، ۲۹ کارت یکتا، اولویت eager/high تصویر کارت اول، lazy بودن ۲۸ تصویر بعدی و وجود ساختار Pagination/Toolbar تأیید شدند.
- تنها FAIL خودکار: اختلاف Hash فایل Blog Source و Preview. Transcript مقایسه، اختلاف 14,714 در برابر 14,820 بایت را ثبت کرده و تفاوت اصلی را در foreach/index و loading تصویر کارت اول نشان می‌دهد.
- هر دو فایل همچنان inline onclickهای قدیمی goToPage دارند؛ منطق فعال Pagination از addEventListener و state داخل closure استفاده می‌کند. حذف این handlerهای زائد در Patch محلی آماده شده است.
- دو فایل آرشیوی blog.php و blog (2).php در مخزن، Blob SHA یکسان دارند؛ این آرشیوها شاهد مستقل دو نسخه واقعی Source و Preview نیستند.
- تست دستی مالک: ۶ کارت صفحه اول، مقالات متفاوت در صفحات بعد، کارکرد قبلی/بعدی و غیرفعال بودن Next در آخرین صفحه؛ باز/بسته شدن Toolbar در دسکتاپ/موبایل و کارکرد لینک‌های تماس. این موارد فقط OWNER-REPORTED هستند.
- گزارش بازبینی و اسکریپت Patch محلی آماده شده‌اند: [C2 Execution Review](../01-24-DEC/Task15-C2-Execution-Review-and-Local-Patch-2026-12-25.md) و [Local Blog Patch Script](../scripts/Task15-C2-Apply-Blog-LocalParityPatch.ps1).

**گیت‌های باز C2:**
1. اجرای اسکریپت فقط روی دو فایل محلی XAMPP، ثبت Backup، PHP lint و Hashهای پس از Patch؛ هر Hash متفاوت باید با Diff توضیح داده شود.
2. Retest مرورگر Blog پس از حذف handlerهای قدیمی، شامل توزیع 6/6/6/6/5، Console و Network.
3. بررسی Keyboard Toolbar: Escape، بازگشت Focus و Tab order؛ مشاهدات پایه قبلی جایگزین این تست نیست.
4. ثبت Performance trace وبلاگ برای LCP واقعی و Tala برای CLS/Layout Shift با شرایط قابل مقایسه.
5. جمع‌بندی نهایی PASS/FAIL/OWNER-REPORTED/NOT TESTED و نگه‌داشتن C2 در OPEN تا تکمیل شواهد.

**محدودیت اجرا در ۲۵ دسامبر:** محیط فعلی به فایل‌های XAMPP و Chrome دسکتاپ مالک دسترسی ندارد؛ بنابراین Patch اجرا نشده و تست مرورگر/Performance جدید ادعا نمی‌شود. هیچ فایل Production، تنظیم Apache/Hosts، Deploy، Rollback، Issue یا Board تغییر نکرده و هیچ کامنتی در Team Board ثبت نشده است.


---

## C5 documentation package update — 28 December 2026

The final documentation pass is recorded in [C5 Final Documentation and Acceptance Readiness](../evidence/C5-FINAL-DOCUMENTATION-AND-ACCEPTANCE-READINESS-2026-12-28.md).

- The latest 25-Dec owner-run Blog local patch evidence is incorporated: PHP lint 2/2 PASS and Source/Preview byte parity PASS at SHA-256 `46CD608F28225495EC80B07C7AD176EA5186F666BBA39866B5F53278E76B5BCA`.
- The earlier 24-Dec retest result (32 PASS / 1 FAIL / 3 INFO / 4 MANUAL_REQUIRED) is retained as a pre-patch result; it is not silently rewritten as a post-patch full-suite PASS.
- The A2 93-row Decision Matrix now reflects the 21-Dec owner disposition for ten same-host rows: KEEP_AS_IS / self-canonical confirmed; no canonical or redirect patch. Exact href capture remains owner-run evidence and is not represented as an independent assistant capture.
- RI7-154 in the Findings Register reflects the local Blog patch while keeping Chrome regression, Toolbar keyboard/focus, Blog LCP and Tala CLS unverified.
- A/B/C status, links to the existing B1/B2 matrices, C1 Change-Control Record, C2 traces/patch evidence, C4 backlog Crosswalk, and the remaining acceptance gates are consolidated in the C5 report.

**Current disposition:** C5 documentation package prepared; C2 remains OPEN/PARTIAL and management review remains required. This is not Task 15 completion or Issue closure. No Production change, Deploy, Rollback, URL Inspection/Indexing request, Board transition or Issue state change was made.
