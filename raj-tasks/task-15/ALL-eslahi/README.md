# Task 15 — A1 Evidence Package

این پوشه خروجی مرحله A1 از سند `planing/eslahi.md` را نگهداری می‌کند.

## فایل‌ها
- [A1-VALIDATION-REPORT-2026-12-13.md](./A1-VALIDATION-REPORT-2026-12-13.md): گزارش روش، شواهد آرشیوی، Capture مورخ ۱۳ دسامبر، تصمیم‌ها و معیار پذیرش.
- [A1-FINDINGS-MATRIX.csv](./A1-FINDINGS-MATRIX.csv): ماتریس هفت یافته اصلی، RI7-027 و چهار URL دقیق H1 missing.
- [Task15-A1-Capture-20261213-110001](./Task15-A1-Capture-20261213-110001/): خروجی read-only شامل CSV، raw HTML و response headers.

## وضعیت فعلی
- چهار Redirect: یک 301 به مقصد 200 برای هرکدام ثبت شده؛ chain از نظر HTTP سالم است. برای aliasها، intent و منبع لینک باید با محدوده شواهد موجود سنجیده شود.
- RI7-018 (Cherie): canonical صحیح و منطبق ثبت شده؛ Missing Canonical در این مورد False Positive است.
- RI7-019 (Classic) و RI7-037 (Mahrokh): canonical بدون slash انتهایی است؛ تست URL بدون slash هنوز لازم است.
- Ambra: canonical صحیح است، اما چند URL قدیمی در OG/JSON-LD دیده شده است.
- Dig-e-Aval: canonical صحیح است، اما دامنه placeholder در JSON-LD دیده شده است.
- RI7-027 Ivan: `ACCEPTED_WITH_LIMITATION`؛ DOM مستقل برای تکمیل مقایسه raw/route لازم است.
- چهار H1 missing اکنون دقیقاً شناسایی شده‌اند: Cherie، Classic، Khaneh-Gard و Mahrokh؛ Capture تازه raw/DOM هنوز لازم است.
- هیچ Patch محلی، Production change یا Issue comment انجام نشده است.

## نکته مهم
Capture مورخ ۱۳ دسامبر فقط وضعیت همان زمان را اثبات می‌کند. نبود source href در اسکن ۵۳ URL Sitemap، نبود لینک در کل سایت را ثابت نمی‌کند. خطای دسترسی شبکه از محیط دستیار نیز اثبات Down بودن سایت نیست. A1 تا انجام تست no-slash و Capture raw/DOM چهار H1 و Ivan، نهایی و قابل بستن نیست.
