# Task 15 — Management T-SEO Backlog Crosswalk

**تاریخ تطبیق:** ۲۱ دسامبر ۲۰۲۶  
**منبع تصمیم:** Issue #15 comment [7545969874](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7545969874)، Review مورخ ۱۲ دسامبر و دستور ۲۰ دسامبر.  
**محدودیت دسترسی:** مخزن خصوصی `raj-ops-hub` در دسترسی این اجرا نیست؛ این Crosswalk فقط خلاصه رسمی مدیریت در Issue و شواهد Task 15 را به هم وصل می‌کند. وضعیت backlog خصوصی را مستقل ادعا نمی‌کند.

## 1. وضعیت شناسه‌ها و ارجاع شواهد

| شناسه | تصمیم/وضعیت کنترل‌کننده | شاهد Task 15 | اقدام این اجرا |
|---|---|---|---|
| T-SEO-001 | آخرین دستور ۹ دسامبر: شش Case Study | [B2-C Six Case Study Matrix](../ALL-eslahi/A14-DEC/B-15-DEC/B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv); [B2 final report](../ALL-eslahi/A14-DEC/B-15-DEC/B2-FINAL-COMPLETION-REPORT-2026-12-15.md) | پوشش HTTP/robots/canonical/Sitemap/Work inbound و GSC evidence reused؛ بدون Inspection جدید |
| T-SEO-002 | Sitemap و indexability | [B2-A 53 URL Matrix](../ALL-eslahi/A14-DEC/B-15-DEC/B2-A-53-URL-MATRIX-2026-12-15.csv); [B2 report](../ALL-eslahi/A14-DEC/B-15-DEC/B2-FINAL-COMPLETION-REPORT-2026-12-15.md) | 53 URL evidence reused؛ اختلاف تاریخی 52/53 حفظ؛ noindex جدید یا درخواست ایندکس انجام نشد |
| T-SEO-003 | HTML اولیه/DOM و وضعیت استخراج | [B2-B Blog Hub reconciliation](../ALL-eslahi/A14-DEC/B-15-DEC/B2-B-BLOG-HUB-RECONCILIATION-2026-12-15.md); [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md) | شواهد HTML/DOM Blog Hub و محدودیت سایر صفحات reused؛ Crawl تکراری انجام نشد |
| T-SEO-004 | Orphan/depth | [Sitemap/indexability/inlink/depth reconciliation](SITEMAP-INDEXABILITY-INLINK-DEPTH-RECONCILIATION-2026-12-09.md); [Item 4 138-target reconciliation](../Task15-Internal-Links-Audit/ITEM4-FINAL-RECONCILIATION-2026-12-10.md) | گراف 32 صفحه و ledger 138 مقصد تکرار نشد؛ پوشش full-site graph ادعا نمی‌شود |
| T-SEO-005 | فقط لینک/خطای واقعی مهم | [Item 4 reconciliation](../Task15-Internal-Links-Audit/ITEM4-FINAL-RECONCILIATION-2026-12-10.md) | 138 مقصد/50 مبدأ؛ 70 مقصد live-check و 0 مقصد broken در همان مجموعه؛ موارد alias و canonical consolidation intentional هستند |
| T-SEO-006 | فقط لینک/خطای واقعی مهم | [Item 4 target disposition](../Task15-Internal-Links-Audit/target-disposition-138.csv) | dispositions موجود reused؛ هیچ تست موازی انجام نشد |
| T-SEO-007 | فقط لینک/خطای واقعی مهم | [Item 4 run summary](../Task15-Internal-Links-Audit/ITEM4-RUN-SUMMARY-2026-12-10.txt) | خطاهای واقعی از false redirect normalization تفکیک شده‌اند؛ 52 false-positive flag اصلاح تفسیری شده، نه تغییر Production |
| T-SEO-008 | **DEFERRED** طبق تصمیم مدیریت؛ Bingbot 403 به پیگیری جداگانه منتقل شده | [Bingbot investigation](BINGBOT-403-INVESTIGATION-2026-12-10.md); [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md) | بازگشایی/آزمون جدید انجام نشد؛ حل‌شده گزارش نمی‌شود |
| T-SEO-009 | Canonical صفحات اولویت‌دار | [A1 report](../ALL-eslahi/A1-VALIDATION-REPORT-2026-12-13.md); [A2 93-row reconciliation](../ALL-eslahi/A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md) | شواهد قبلی reused؛ A2 Source-level همچنان به سورس قابل‌ویرایش/تصمیم مالک وابسته است |
| T-SEO-010 | نقشه لینک‌سازی زمینه‌ای پیشنهادی | [Contextual Internal Link Map](CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md); [Item 11 acceptance](ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md) | پیشنهادها فقط مستند؛ Item 11 Local-only؛ هیچ لینک Production اعمال نشد |
| T-SEO-011 | CWV؛ جداسازی Lab و Field | [Core Web Vitals baseline](CORE-WEB-VITALS-2026-12-10.md); [CWV Trace Follow-up](CWV-TRACE-FOLLOWUP-2026-12-21.md) | baseline reuse؛ Trace برای Blog Hub و Tala لازم است؛ بدون Patch/Deploy |
| T-SEO-012 | Schema QA | [Schema coverage triage](SCHEMA-COVERAGE-TRIAGE-2026-12-09.md); [Schema prioritized QA](SCHEMA-PRIORITIZED-QA-2026-12-10.md); [A3 report](../ALL-eslahi/A3-ACTIVITY6-POSTCHANGE-RECONCILIATION-2026-12-14.md) | QA موجود و سه Patch محلی reused؛ تست Rich Results خارجی ادعا نمی‌شود |
| T-SEO-014 | در خلاصه مدیریت ۹ دسامبر: تکمیل‌شده/تصمیم‌آماده | [Issue directive reconciliation](ISSUE-15-DIRECTIVE-RECONCILIATION-2026-12-09.md); [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md) | هیچ اجرای مجددی انجام نشد؛ وضعیت backlog خصوصی مستقلاً قابل مشاهده نیست |
| T-SEO-015 | دستور جزئی‌تر ۹ دسامبر آن را به همراه T-SEO-001 به شش Case Study متصل می‌کند؛ این دامنه جدیدتر بر خلاصه کلی ۱۴/۱۵/۱۶/۱۷/۱۸ مقدم است | [B2-C matrix](../ALL-eslahi/A14-DEC/B-15-DEC/B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv) | همان شواهد B2-C reused؛ هیچ Inspection جدید انجام نشد |
| T-SEO-016 | تکمیل/تصمیم‌آماده با محدودیت Depth طبق خلاصه مدیریت ۹ دسامبر | [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md); [32-page graph reconciliation](SITEMAP-INDEXABILITY-INLINK-DEPTH-RECONCILIATION-2026-12-09.md) | محدودیت عمق حفظ شد؛ full-site depth ادعا نمی‌شود |
| T-SEO-017 | تکمیل/تصمیم‌آماده طبق خلاصه مدیریت ۹ دسامبر | [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md) | فقط ارجاع؛ تست مجدد انجام نشد |
| T-SEO-018 | تکمیل/تصمیم‌آماده طبق خلاصه مدیریت ۹ دسامبر | [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md) | فقط ارجاع؛ تست مجدد انجام نشد |
| T-SEO-019 | نقشه لینک‌سازی زمینه‌ای پیشنهادی | [Contextual Internal Link Map](CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md); [Item 11](ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md) | پیشنهاد Local/مستند؛ تغییر Production انجام نشد |
| T-SEO-020 | طبق دستور ۹ دسامبر با شواهد جدید جایگزین شده | [A1/A2/A3 evidence index](../ALL-eslahi/README.md) | مورد قدیمی دوباره اجرا نشد؛ شواهد جدیدتر به‌عنوان مرجع استفاده شد |
| T-SEO-021 | فقط Regression، طبق دستور مدیریت | شواهد baseline مرتبط در [Activity 8 crosswalk](ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md) و گزارش‌های A/B | Regression evidence جدیدی در این تطبیق پیدا نشد؛ تست یا Patch مجدد انجام نشد |
| T-SEO-022 | فقط Regression، طبق دستور مدیریت | همان ارجاع T-SEO-021؛ هر Regression باید به شاهد تازه متصل شود | Regression evidence جدیدی در این تطبیق پیدا نشد؛ تست یا Patch مجدد انجام نشد |
| T-SEO-023 | Canonical صفحات اولویت‌دار | [A1 report](../ALL-eslahi/A1-VALIDATION-REPORT-2026-12-13.md); [A2 93-row reconciliation](../ALL-eslahi/A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md) | شواهد reused؛ وابستگی Source-level A2 حفظ شد |

## 2. قواعد حل تعارض

1. برای T-SEO-015، دستور جزئی ۹ دسامبر درباره شش Case Study از خلاصه کلی همان کامنت اولویت دارد.
2. T-SEO-020 superseded است؛ آن را به‌عنوان فعالیت تازه باز نکن.
3. T-SEO-021/022 regression-only هستند؛ بدون شاهد Regression تازه، تست/patch مجدد مجاز نیست.
4. T-SEO-008 در این بسته `DEFERRED` می‌ماند؛ علت Bingbot 403 حل‌شده تلقی نمی‌شود.
5. این Crosswalk جایگزین دسترسی مستقیم به مخزن خصوصی نیست؛ فقط خلاصه تصمیمی است که مدیریت در Issue #15 ثبت کرده است.

## 3. جمع‌بندی

- شناسه‌های جاری به شواهد Task 15 یا تصمیم صریح مدیریت متصل شدند.
- موارد تکمیل‌شده/تصمیم‌آماده بدون تکرار حفظ شدند.
- موارد regression-only بدون شاهد تازه اجرا نشدند.
- T-SEO-008 به‌صورت DEFERRED حفظ شد.
- T-SEO-015 با دستور دقیق‌تر شش Case Study تطبیق یافت.

**C4: COMPLETE — crosswalk بر مبنای خلاصه رسمی مدیریت و شواهد موجود.** هیچ private backlog file خوانده نشده و هیچ Issue/Board comment یا status update انجام نشده است.
