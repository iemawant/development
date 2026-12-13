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
- Ambra: مالک جایگزینی همه ambra-eyewear با ambra را گزارش کرده؛ Capture پس از اصلاح برای تأیید OG/JSON-LD و دسترسی تصاویر/Shop لازم است.
- Dig-e-Aval: مالک جایگزینی digeaval.example با rajtm.ir/demos/dig-e-aval را گزارش کرده؛ Capture پس از اصلاح و اعتبارسنجی URLهای JSON-LD لازم است.

## Change control
هیچ Production patch، Deploy، Rollback، درخواست Indexing یا Issue comment توسط دستیار انجام نشده است. Redirect/Canonical شامل Classic و Mahrokh با Capture پس از اصلاح PASS شده است. A1 تا دریافت Capture پس از اصلاح متادیتای Ambra و Dig-e-Aval، COMPLETE نهایی نیست.
