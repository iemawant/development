# A08 / A09 / A10 — شواهد قابل استفاده از Task 15

## A08 — هدرهای دفاعی
منبع: `Task15-B1-Capture-20261215-125413/SECURITY-OBSERVATIONS.csv` و `SUMMARY.txt`.
- شش صفحه نمونه: HTTPS و mixed-content scan برابر PASS.
- HSTS، CSP، X-Content-Type-Options و Referrer-Policy در همان شش نمونه NOT OBSERVED.
- TLS metadata در capture موجود نیست؛ این به‌معنی شکست TLS نیست.
- B1 تصریح می‌کند این بررسی passive است؛ هیچ active security/auth/vulnerability test انجام نشده.

**وضعیت Task 18:** شواهد قبلی reuse شد؛ تست جدید یا تغییر میزبان انجام نشد. اگر Preview ایجاد شد، فقط gapهای لازم را passive بررسی کن؛ CSP ابتدا Report-Only و تست فرم/چت/فونت/رسانه/Analytics؛ HSTS فقط پس از تأیید آمادگی دامنه‌های مشمول.

## A09 — سرعت و کش بلاگ
منبع: `Task15-B1-Capture-20261215-125413/CACHE-REPORT.csv`.
- BLOG_HUB در capture: HTTP 200؛ Cache-Control خالی؛ ETag خالی؛ conditional request اجرا نشده.
- HOME/SERVICES/WORK/BLOG_ARTICLE/CASE_STUDY در همان capture: ETag ضعیف و پاسخ conditional برابر 304.
- این داده صرفاً یک capture تاریخی است؛ نبود Cache-Control برای HTML به‌تنهایی باگ نیست.
- Task15 C2 retest مورخ 24 دسامبر PHP runtime، تعداد کارت‌ها و اولویت تصویر را بررسی کرده؛ Lighthouse قبل/بعد هم‌شرایط برای اصلاح A09 نیست.

**وضعیت Task 18:** شواهد cache reuse شد؛ دو اجرای Lighthouse موبایل قبل/بعد در این نوبت موجود نیست؛ بهبود سرعت ادعا نمی‌شود.

## A10 — 503 گذرا
ممیزی ۱۳ دسامبر یک 503 گذرا در مسیر خانه→تماس ثبت کرده و بازخوانی/GET مستقل 200 بوده است. دستور مدیر می‌گوید فقط در صورت تکرار، زمان/شبکه برای تطبیق با لاگ میزبان ثبت شود.

**وضعیت Task 18:** هیچ شاهدی از تکرار جدید در این نشست وجود نداشت؛ بنابراین retest شرطی فعال نشد. مشاهده تاریخی به‌عنوان خرابی پایدار گزارش نمی‌شود.
