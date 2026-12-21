# Task 15 — Prioritized Execution Reconciliation

**تاریخ اجرا/تطبیق:** ۲۱ دسامبر ۲۰۲۶  
**مرجع:** [plan-21-DEC.md](../planing/plan-21-DEC.md)؛ [سند اجرایی eslahi.md](../planing/eslahi.md)؛ آخرین دستور مدیریت [Issue #15 comment 7875217916](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7875217916).  
**دامنه این گزارش:** اجرای اولویت‌های قابل انجام با شواهد و دسترسی موجود؛ ثبت blockerها و خروجی‌ها.  
**عدم اقدام:** هیچ Production change، Deploy، Rollback، Search Console Inspection/Indexing، Issue comment، Board transition یا Issue closure انجام نشد.

## 1. اولویت‌های ۱ تا ۳ — اجرا شد

### 1.1 ماتریس ID / شاهد / تصمیم

| حوزه | وضعیت قابل اثبات | نوع شاهد | تصمیم/مانع |
|---|---|---|---|
| A1 / Activity 3 | COMPLETE | گزارش‌ها و Captureهای قبلی | هیچ تست مجددی لازم نبود |
| A2 / 93 Canonical Mapping | 93/93 mapping reconciled؛ Source-level work باز | Decision Matrix + گزارش 14 دسامبر | سورس فعلی/Template قابل ویرایش 73 صفحه صنعتی و 10 هدف same-host در مخزن موجود نیست؛ دریافت سورس فعلی یا Waiver صریح مالک لازم است |
| A3 / Activity 6 | COMPLETE_WITH_EVIDENCE_LIMITATIONS | Capture مستقل و گزارش تست دستی مالک | Darokhaneh indexability نامشخص؛ Arka redirect فقط OWNER_RUN_TEST؛ Rich Results خارجی ادعا نشده |
| B1 / Activity 8 | ACCEPTED_WITH_LIMITATION | Capture شش صفحه و گزارش reconciliation | TLS metadata، DOM واقعی و تأیید مرورگر دو URL اصلی در شواهد نیست؛ طبق پذیرش مدیریت تست مجدد انجام نشد |
| B2 / Sitemap | CLOSED_WITH_LIMITATIONS | 53 URL matrix + X-Robots captures | چهار سابقه تاریخی GSC در repo یافت نشد؛ این به معنی عدم بررسی توسط Google نیست |
| B2 / Blog Hub Pagination | OWNER_MANUAL_TEST = PASS | گزارش دستی مالک | تست خودکار کامل PASS نشده؛ مسئولیت طبق دستور مدیریت با مدیریت/دستیار AI ارشیاست؛ به اجراکننده این گزارش واگذار نشد |
| RI7-155 / Nova Pet | LOCAL_PATCH_VALIDATED | Patch محلی و A3؛ Diff مقایسه‌ای با Capture 10 دسامبر | فقط JSON-LD عوض شده؛ Deploy نشده |
| RI7-156 / Pari Gold | LOCAL_PATCH_VALIDATED | Patch محلی و A3؛ Diff مقایسه‌ای با Capture 10 دسامبر | فقط JSON-LD عوض شده؛ Deploy نشده |
| RI7-157 / Takapo | LOCAL_PATCH_VALIDATED_WITH_LIMITATION | Patch محلی و A3؛ Diff مقایسه‌ای با Capture 10 دسامبر | SearchAction/hash-search runtime تأیید نشده؛ Deploy نشده |

**تفکیک نوع آزمون:** `OWNER_RUN_TEST`، `OWNER_REPORTED`، `LOCAL_PATCH_VALIDATED`، `INDEPENDENT_CAPTURE`، `UNKNOWN` و `NOT_TESTED` در این جدول با یکدیگر ادغام نشده‌اند.

### 1.2 سه بسته تصمیم RI7-155/156/157

برای هر Patch محلی، فایل جاری و Capture خام ۱۰ دسامبر خوانده و محتوای خارج از JSON-LD پس از نرمال‌سازی فاصله‌ها مقایسه شد. نتیجه در هر سه مورد: محتوای غیر JSON-LD دقیقاً برابر است؛ تفاوت فقط در بلوک JSON-LD است. این بررسی یک source-diff است، نه تست runtime مرورگر.

| Finding | Patch file / SHA-1 Git blob | Capture baseline / SHA-1 Git blob | اثر Schema |
|---|---|---|---|
| RI7-155 Nova Pet | [nova-pet.html](../activity5/patches/nova-pet.html) — `088cbc925b326b72bc342c7ecb137ec8f0b4f28e` | [10-Dec capture](../Task15-Priority-Audit-20261210-115124/html/025-demos_nova-pet.html) — `e213bd07e532ba0dd7d34f23a3a12b2a13645f4b` | LocalBusiness/PostalAddress به WebPage تبدیل شده؛ داده‌های تلفن، نشانی، ساعت و قیمت عملیاتی حذف شده‌اند |
| RI7-156 Pari Gold | [pari-gold.html](../activity5/patches/pari-gold.html) — `754dd3a1b2bde9ee70029ba26cfd376121e541da` | [10-Dec capture](../Task15-Priority-Audit-20261210-115124/html/027-demos_pari-gold.html) — `d71cf638466f837cd43f8275f997cd079ac707c4` | JewelryStore/PostalAddress به WebPage تبدیل شده؛ تلفن، نشانی، ساعت و sameAs تأییدنشده حذف شده‌اند |
| RI7-157 Takapo | [takapo.html](../activity5/patches/takapo.html) — `489776f0eeb7612aabc6455f39a697fce13fd403` | [10-Dec capture](../Task15-Priority-Audit-20261210-115124/html/030-demos_takapo.html) — `e0d436390ee952ff3cf27c9bb6fca596a2978a1f` | Organization/WebSite/SearchAction/OnlineStore به WebPage ساده تبدیل شده؛ placeholder identity حذف شده؛ runtime search تأیید نشده |

**تست قبلی ثبت‌شده در A3:** برای هر سه، یک JSON-LD script، JSON parse موفق، `@type=WebPage`، URL برابر canonical و نبود فیلدهای عملیاتی فروشگاهی/هویتی تأییدنشده ثبت شده است. این وضعیت صرفاً Local است.

**Regression decision:** چون مقایسه منبع نشان داد بخش غیر JSON-LD در هر سه فایل دقیقاً برابر Capture baseline است، تست کامل runtime/صفحه تکرار نشد. برای هر انتشار احتمالی، تست هدفمند JSON-LD/Canonical و smoke test نمایشی لازم است و مجوز Deploy مستقل می‌خواهد.

**Rollback محلی:** فقط بلوک JSON-LD را از Capture متناظر ۱۰ دسامبر برگردان؛ باقی HTML را دست‌نخورده نگه دار. این Captureها baseline آرشیوی‌اند، نه اثبات نسخه بلافاصله قبل از Production؛ بنابراین rollback زنده آماده/مجاز نیست.

**محدودیت Takapo:** فایل JavaScript اجرایی جست‌وجوی hash در بسته آرشیوی مبنا موجود نبود؛ رفتار runtime و SearchAction تأیید نشده است. SearchAction در Patch جدید درج نشده و نباید ادعای عملکرد آن مطرح شود.

### 1.3 ارجاع مشترک به Issueهای #18 و #12

- [Issue #18](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/18):
  - RAJ-A08 Security Headers: شواهد Passive Security شش صفحه B1 را reuse کن؛ نبود یک Header به‌تنهایی آسیب‌پذیری نیست.
  - RAJ-A09 Blog speed/cache: baseline Lighthouse و cache observation را از B1/C2 reuse کن؛ Audit یا Crawl کامل دوباره اجرا نشود.
  - سایر موارد #18 مستقل باقی می‌مانند؛ هیچ اقدام این گزارش آن‌ها را Done نمی‌کند.
- [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12):
  - خط پایه HTTP/Redirect/Canonical/Headers برای Home، Work، Blog Hub و مقاله نمونه، و شواهد backup/rollback قبلی را به #12 ارجاع بده.
  - هر اصلاح جدید باید Diff، known-good، تست before/after و rollback داشته باشد؛ تصمیم انتشار جداست.
  - Captureهای قبلی برای #12 دوباره اجرا نشدند.

## 2. اولویت ۴ — A2 Current Source Audit

**وضعیت جدید:** `CURRENT_SOURCE_CANONICALS_MATCHED / DEPLOYMENT_ARTIFACTS_RECONCILIATION_OPEN / PRODUCTION_NOT_RECAPTURED`.

- منبع کنترل‌کننده: commit `450eb85c691f6490627cc87a8979e5a7225d7813`؛ package در ریشه `21-DEC-in-progress/`.
- ۷۳/۷۳ مسیر RI7-044–RI7-116 وجود دارد؛ Canonicalهای ۷۳ صفحه با URL مستقل و مسیر مصوب self-canonical هستند.
- ۷۶/۷۶ فایل HTML دقیقاً یک canonical و یک H1 دارند؛ در هیچ‌یک رشته `rajindustrial.ir` پیدا نشد.
- ۱۳/۱۳ JSON معتبرند.
- مقایسه commit قبلی `dca1936d340c1ae0fc83e1e9901a7ff59923d3aa` با commit جدید، تغییر tagهای ۷۶ HTML را نشان می‌دهد؛ sitemap و robots بدون تغییر محتوایی منتقل شده‌اند.
- [گزارش A2 جدید](A2-SOURCE-AUDIT-2026-12-21-UPDATED.md) و [Inventory](A2-SOURCE-PACKAGE-INVENTORY-2026-12-21.csv) مرجع جاری هستند. [گزارش قبلی](A2-SOURCE-AUDIT-2026-12-21.md) و اسکریپت Patch قبلی superseded هستند؛ اسکریپت DO NOT RUN است.
- A2 canonical patch برای ۷۳ صفحه فعلی لازم نیست؛ Production recapture نیز انجام نشده است.

**وابستگی‌های باز:**
1. Sitemap: ۷۴ URL و ۲۲۲ alternate روی دامنه قدیمی؛ یک English insight خارج از ۷۳ ردیف ماتریس وجود دارد.
2. robots.txt: Sitemap directive قدیمی و محل فایل host-root باید مشخص شود.
3. Root CSS: دو reference در `index.html` داخل package موجود نیستند؛ live status نامعلوم است.
4. Webmanifest: start_url و icon مسیر ریشه‌ای دارند؛ PWA scope باید تعیین شود.
5. دو 404: `index,follow` و self-canonical؛ status HTTP واقعی/سیاست indexability نامعلوم.
6. ده Same-host candidate مستقل باقی‌اند.
7. Candidate محلی Sitemap با ۷۴ URL یکتا و ۲۲۲ alternate ساخته شد؛ تمام ۷۴ loc و ۲۲۲ hreflang به فایل HTML متناظر در سورس اشاره می‌کنند. URL انگلیسی اضافه حفظ شده و تصمیم scope مالک هنوز لازم است. گزارش: [A2 Sitemap Candidate Review](A2-SITEMAP-CANDIDATE-REVIEW-2026-12-21.md).

هیچ Production change، Deploy، URL Inspection، Indexing Request یا Team Board comment انجام نشد.

## 3. C1 — H1 Change Control

[H1 Change-Control Record](H1-CHANGE-CONTROL-RECORD-2026-12-21.md) ایجاد شد.

- Source capture مالک: 18/18 فایل دارای یک H1؛ 18/18 HTTP 200؛ self-canonical؛ index/follow.
- Non-H1 comparable SHA-256: 18/18 match با baseline.
- Rendered DOM: Capture مرورگر شکست خورده؛ مقدار صفر به‌عنوان PASS تلقی نشده است.
- مجوز Production: NOT LOCATED؛ کامنت 7650727668 فقط Local/Preview را مجاز می‌کرد؛ کامنت مالک 7651177259 تغییر مستقیم هاست را گزارش کرده و عدم ثبت تأیید جداگانه را تصریح می‌کند.
- Rollback Production: NOT READY/NOT VERIFIED.

**C1 status:** `CHANGE_CONTROL_RECORDED / MANAGEMENT_DISPOSITION_REQUIRED`.

## 4. C2 — CWV Trace

[CWV Trace Follow-up](CWV-TRACE-FOLLOWUP-2026-12-21.md) ایجاد شد.

- فقط Lighthouse auditهای ذخیره‌شده ۱۰ دسامبر بازخوانی شدند؛ audit جدید اجرا نشد.
- Blog Hub LCP baseline: 5.725–5.817s؛ عنصر LCP/URL منبع و فازهای timing در خروجی موجود نیست.
- Tala CLS baseline: 0.289–0.349؛ Layout Shift Regions و impacted nodes در خروجی موجود نیست.
- Search Console project connection در Context جاری Connected است، اما Field CWV p75 یا Trace در ابزارهای موجود این اجرا ارائه نشد.
- ورودی لازم از مالک: Performance trace Blog Hub با LCP marker/element؛ Performance trace Tala با Layout Shift Regions و impacted nodes.

**C2 historical status (superseded 2026-12-21):** `BLOCKED_TRACE_REQUIRED`. Owner traces were later received; see the dated C2 addendum for the current source-level findings and patch candidates.

## 5. C3 — اصلاح ناسازگاری مستندات و Register

اصلاحات مستندشده:
1. Activity 8 crosswalk: چهار زیرصفحه Tala با تصمیم بعدی Item 3 و `index,follow` هم‌راستا می‌شوند؛ ۱۹ مورد noindex عمدی دیگر تغییر نمی‌کنند.
2. ردیف ۷ Activity 8: شواهد Item 4 (۱۳۸ مقصد از ۵۰ مبدأ) افزوده می‌شود، در کنار گراف محدود ۳۲ صفحه؛ ادعای full-site graph وجود ندارد.
3. RI7-144 تا RI7-147: متن بلند قبلی از `validation_status` به `raw_evidence` منتقل شد و مقدار status به `OWNER_REPORTED` کوتاه شد؛ متن قبلی حفظ شده است. CSV همچنان ۱۵۹ ردیف × ۱۶ ستون است.
4. RI7-155/156/157: وضعیت‌های موجود `LOCAL_PATCH_VALIDATED` و `LOCAL_PATCH_VALIDATED_WITH_LIMITATION` حفظ شدند؛ هیچ Production deployment ادعا نشده است.
5. T-SEO-008: `DEFERRED` در Crosswalk جدید صریح ثبت شد.

**C3 status:** `DOCUMENTATION_AND_REGISTER_NORMALIZED`.

## 6. C4 — T-SEO Backlog Crosswalk

[T-SEO Backlog Crosswalk](T-SEO-BACKLOG-CROSSWALK-2026-12-21.md) ایجاد شد.

- T-SEO-001/015 به شواهد شش Case Study متصل شدند.
- T-SEO-002 به B2 Sitemap؛ T-SEO-003/004 به HTML/DOM و orphan/depth evidence؛ T-SEO-005/006/007 به Item 4؛ T-SEO-009/023 به A1/A2؛ T-SEO-010/019 به contextual link map و Item 11؛ T-SEO-011 به C2؛ T-SEO-012 به Schema QA متصل شدند.
- T-SEO-014/016/017/018 به وضعیت تکمیل/تصمیم‌آماده گزارش‌شده مدیریت ارجاع داده شدند؛ محدودیت Depth برای 016 حفظ شد.
- T-SEO-020 superseded؛ T-SEO-021/022 regression-only؛ T-SEO-008 deferred.
- مخزن خصوصی Backlog خوانده نشده است؛ این Crosswalk بر خلاصه رسمی مدیریت در Issue #15 استوار است.

**C4 status:** `COMPLETE_WITH_SOURCE_ACCESS_LIMITATION`.

## 7. جدول نهایی آماده پذیرش / نیازمند تصمیم / باز واقعی

| طبقه | مورد | اقدام بعدی/مسئول |
|---|---|---|
| آماده پذیرش بر اساس شواهد موجود | A1؛ A3 با محدودیت؛ B1 با محدودیت؛ B2 با محدودیت؛ سه Patch محلی RI7-155/156/157؛ Cross-reference #18/#12؛ C3 CSV normalization؛ C4 Crosswalk | مدیریت در Review نهایی؛ تست پذیرفته‌شده تکرار نشود |
| نیازمند تصمیم مدیریت | C1: disposition تغییر مستقیم H1 در Production و کفایت Source vs DOM evidence؛ Darokhaneh indexability؛ هر تصمیم انتشار Patchهای Local | مدیریت/مالک؛ بدون تغییر Production |
| باز واقعی | A2 Source-level 73 صفحه + 10 same-host؛ C2 دو Trace CWV؛ C5 بسته نهایی پس از تعیین تکلیف وابستگی‌ها | مالک برای سورس و Trace؛ اجراکننده برای جمع‌بندی پس از دریافت |
| محدودیت پذیرفته‌شده/ارجاعی | چهار GSC historical record در B2؛ auto Pagination test به مدیریت؛ B1 TLS/DOM؛ A3 manual redirect evidence؛ Takapo runtime | در گزارش نهایی محدودیت بماند؛ مسئولیت‌ها طبق دستور مدیریت حفظ شوند |
| خارج از دامنه این اجرا | Bingbot 403 / T-SEO-008؛ Production/hosting/cache/GTM/WAF/robots/indexing | Deferred؛ Issueهای مرتبط مستقل |

## 8. C5 و وضعیت کل Task 15

بخش‌های C1 تا C4 اکنون خروجی مستند دارند، اما C1 هنوز تصمیم مدیریت می‌خواهد، C2 Trace دریافت شده و source review انجام شده؛ علت ریشه‌ای دو مورد هنوز باز است و A2 سورس فعلی/waiver ندارد. بنابراین C5 فقط پس از دریافت این ورودی‌ها می‌تواند بسته نهایی بدون ابهام تولید کند.

**وضعیت C5:** `PARTIAL / DEPENDENCIES_OPEN`.  
**وضعیت کل Task #15:** `OPEN / REVIEW`؛ این گزارش به معنی Done یا مجوز بستن Issue نیست.

**Commitهای اجرای مستندات:** [بسته اصلی مستندات و وضعیت‌ها — c2a896a89bb76dafaa4df733e59fc9992637da5b](https://github.com/iemawant/development/commit/c2a896a89bb76dafaa4df733e59fc9992637da5b) شامل plan-21-DEC، eslahi.md، گزارش اجرا و اسناد C1–C4 است؛ [ثبت روزنگار اجرا — 31d090fc3401d719c9acc331416cbbbe94629f79](https://github.com/iemawant/development/commit/31d090fc3401d719c9acc331416cbbbe94629f79) جزئیات اجرای همین نوبت را به Execution Log اضافه می‌کند. README و Evidence Index به هر دو ارجاع می‌دهند.


## Addendum — Item 14 status consistency (2026-12-21)

A documentation inconsistency was found: the final Item 14 report (Sections 13–14) and the controlling 21-Dec plan classify Item 14 as **COMPLETE for the agreed scope**, while older README/Evidence Index entries still displayed an interim `PARTIAL / BLOCKED` status. Dated correction addenda were appended to both indexes; the historical entries were not deleted.

The accepted boundary is unchanged: 4,319/4,319 regular files passed archive read/extraction verification, the in-root symlink resolved, and the four approved pre-change files matched 4/4. Database/mail/DNS/cron/hosting-configuration runtime restore was not independently tested; provider-assisted recovery was accepted by the responsible technical owner. The 9-Dec archive is not an accepted rollback source (0/4 match). No Production restore or mutation was performed.


## Addendum — C2 owner Trace and source review (2026-12-21)

The two owner-supplied DevTools traces have now been received and reviewed against the current evidence snapshot. The former `BLOCKED_TRACE_REQUIRED` status is superseded by `TRACE_RECEIVED_SOURCE_REVIEWED_PARTIAL_ROOT_CAUSE_OPEN`.

- Blog Hub: final LCP candidate IMG is lazy (nodeId 1410); current `blog.php` marks every dynamic article-card image lazy. The exact image URL is not mapped yet, so a targeted patch is not applied.
- Tala: CLS contribution 0.2944653; `.worlds` height 707px→379px and one `.world` anchor 409×182px→0×0px. Supplied CSS min-heights conflict with final geometry; reviewed app.js does not mutate those nodes. Live `/assets/rajh-demo.js` is referenced but absent from the evidence package.
- No patch, before/after retest, production change, deploy, hosting change, issue comment or board transition occurred.
- C5 remains dependent on C2 root-cause resolution and other outstanding A2/C1 decisions.

Detailed report: [C2 Trace and Source Review](C2-TRACE-AND-SOURCE-REVIEW-2026-12-21.md).


## Addendum — C2 source mechanism and owner-run confirmations (2026-12-21)

- Blog Hub LCP is the featured image of the newest article, dynamically replaced as new posts are published. Proposed first-card eager + fetchpriority=high patch; all later cards stay lazy. See [C2 Local Patch Candidates](C2-LOCAL-PATCH-CANDIDATES-2026-12-21.md).
- The live Tala Trace contains sourceText for shared /assets/rajh-demo.js and full CSS content for /assets/rajh-demo.css. The script waits for DOMContentLoaded, then inserts a fixed toolbar and normal-flow spacer at the start of body; CSS starts the spacer variable at 0px and JS measures/sets it. The trace's layout stacks name syncBannerHeight and positionDemoHeaderBelowBanner. Late insertion is a confirmed source-level layout-shift mechanism; the exact full .worlds geometry delta still requires same-condition retest.
- Owner confirmed all 10 Same-host pairs, CSS asset existence, root sitemap/robots availability, PWA_NOT_REQUIRED and the 404 owner-run results. Evidence types remain OWNER_RUN_CONFIRMATION / OWNER_RUN_TEST, not independent recapture.
- Owner reports management accepted the direct H1 Production change and Source+hash evidence; this remains OWNER_REPORTED, DOM PASS is not claimed and Production rollback is not ready without exact pre-change backup.
- Current C2 status: ROOT_CAUSE_MECHANISM_IDENTIFIED_PATCH_CANDIDATES_READY_RETEST_PENDING. No patch, deploy, hosting change, board transition or issue comment was performed.
