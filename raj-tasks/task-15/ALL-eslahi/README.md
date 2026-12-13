# Task 15 — A1 Evidence Package

مرجع اجرایی: `planing/eslahi.md`، بخش A1 / Activity 3.

## اسناد
- [A1 Validation Report](./A1-VALIDATION-REPORT-2026-12-13.md): روش، نتایج، طبقه‌بندی شواهد، محدودیت‌ها و تصمیم‌های باقی‌مانده.
- [A1 Findings Matrix](./A1-FINDINGS-MATRIX.csv): هفت Finding اصلی، RI7-027 Ivan و چهار H1 finding با IDهای واقعی RI7-004 تا RI7-007.
- [Capture اولیه 11:00](./Task15-A1-Capture-20261213-110001/): 7 URL، 53 صفحه Sitemap برای source href.
- [Capture تکمیلی 11:13](./A1-FINAL-CAPTURE-MANIFEST-2026-12-13.md): SHA-256، 16 URL، تحلیل DOM failure و محدودیت‌ها.
- [HTTP results](./A1-FINAL-HTTP-RESULTS-2026-12-13.csv): داده‌های استخراج‌شده از CSV بسته 11:13.
- [DOM results](./A1-FINAL-DOM-RESULTS-2026-12-13.csv): شش DOM capture ناموفق؛ صفرها نتیجه معتبر H1 نیستند.

## وضعیت
- چهار Redirect: یک 301 به مقصد 200 و canonical مقصد self؛ از نظر HTTP معتبر.
- RI7-018 Cherie: canonical صحیح؛ False Positive.
- RI7-019 Classic و RI7-037 Mahrokh: Capture پس از اصلاح تأیید کرد هر دو slash URL با 200 و یک canonical self کار می‌کنند و variant بدون slash با یک 301 به مقصد می‌رود.
- RI7-004 تا RI7-007: در HTML خام SPA shell فاقد H1 هستند، اما مالک DOM رندرشده را با یک H1 برای هر صفحه تأیید کرده؛ False Positive و بدون Patch.
- RI7-027 Ivan: دو H1 در دو route container؛ Home و Shop هرکدام یک H1 قابل مشاهده طبق تست گزارش‌شده مالک؛ بدون Patch heading.
- Ambra: Capture پس از اصلاح HTTP 200، یک canonical، یک og:url مطابق canonical، سه JSON-LD و صفر occurrence از ambra-eyewear را تأیید کرد؛ asset fetch مستقل انجام نشده است.
- Dig-e-Aval: Capture پس از اصلاح HTTP 200، یک canonical، یک JSON-LD و صفر occurrence از digeaval.example را تأیید کرد؛ URLهای JSON-LD به مسیر جدید اشاره می‌کنند. مالک اعلام کرده تگ og:url در هاست قرار داده شده است؛ Capture پس از اعمال هنوز بررسی نشده و وضعیت آن OWNER_REPORTED است (خارج از معیار A1).

## Change control
هیچ Production patch، Deploy، Rollback، درخواست Indexing یا Issue comment توسط دستیار انجام نشده است. Redirect/Canonical شامل Classic و Mahrokh با Capture پس از اصلاح PASS شده است. A1 / Activity 3 با Captureهای پس از اصلاح Ambra و Dig-e-Aval معیارهای پذیرش را تکمیل کرده است.


## Activity A2 — 93 Canonical Mapping Decision Matrix
- [گزارش تصمیم‌ماتریس A2](./A2-DECISION-MATRIX-REPORT-2026-12-13.md): تفکیک ۷۳ cross-domain، ۱۹ same-host و RI7-132؛ شواهد تاریخی، خلأها و پرسش‌های مالک.
- [ماتریس ۹۳ رابطه](./A2-CANONICAL-DECISION-MATRIX.csv): تمام Source/Targetها با وضعیت فعلی صریح `NOT_RECAPTURED` و `DECISION_REQUIRED`؛ هیچ قصد یا هم‌ارزی حدس زده نشده است.
- [اسکریپت Capture فقط‌خواندنی PowerShell 5.1](./scripts/Task15-A2-Canonical-Mapping-Capture.ps1): دریافت URLهای یکتا و تهیه مقایسه ۹۳ زوج؛ برای اجرا، فایل CSV را کنار اسکریپت روی Desktop قرار دهید.

**A2 status:** IN PROGRESS. تکمیل نهایی به Capture فعلی Source/Target و تصمیم صریح مالک/مدیریت درباره policy و exceptionها وابسته است. هیچ Production change یا Issue comment انجام نشده است.


## Activity A2 — Owner capture received and reconciled
- [گزارش تطبیق Capture مورخ 2026-12-13](./A2-CAPTURE-RECONCILIATION-REPORT-2026-12-13.md): شمارش ۹۳ زوج، تفکیک ۷۸ خطا، نتایج ۱۹ رابطه same-host، محدودیت ۷۳ مقصد cross-domain و RI7-132.
- [بسته Capture خام مالک](./Task15-A2-Capture-20261213-120512/): فایل‌های SUMMARY/CSV/JSON و HTMLهای دریافت‌شده.
- [ماتریس به‌روزشده ۹۳ رابطه](./A2-CANONICAL-DECISION-MATRIX.csv): status/final URL/canonical/robots واقعی Capture؛ transport failure به‌عنوان خطای دریافت ثبت شده، نه HTTP failure.

**A2 status:** IN PROGRESS — ۷۴ مقصد نیازمند retry محدود؛ موارد 404 و canonicalهای غیرمنتظره نیازمند بررسی؛ هم‌ارزی و intent مالک هنوز تعیین نشده‌اند. هیچ تغییر Production یا کامنت Issue انجام نشده است.
