# پیگیری Review و وابستگی Blog Hub — 2026-11-30

## تصمیم ثبت‌شده مدیریت
در [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716)، آرشیا پذیرش مرحله‌ای خط پایه و بررسی محدود بک‌آپ را بدون Patch فعلی تأیید کرد.

این تصمیم:
- پذیرش مرحله baseline و روش rollback است.
- تأیید سلامت کامل آرشیو LFS یا موفقیت restore نیست.
- مجوز تغییر Production یا انتشار نیست.
- Issue #12 را نمی‌بندد؛ شواهد تکمیلی و پذیرش نهایی باقی است.

## شواهد قابل reuse
[شاهد HTTP مورخ 2026-11-29](live-http-capture.md) برای Work، Blog Hub و Q-001 ثبت کرده است:
- HTTP 200
- صفر redirect
- final URL برابر URL درخواست
- دقیقاً یک canonical خودارجاع

این snapshot جایگزین crawl گسترده #15 یا QA runtime نیست.

## وابستگی runtime باز
طبق [موجودی ZIP زیرمجموعه](backup-subset-inventory.md):
- blog.php به blogmaker/posts.json وابسته است.
- فایل blogmaker/posts.json و پوشه runtime در ZIP زیرمجموعه 113 ورودی موجود نیست.
- آرشیو کامل Git LFS فقط pointer/metadata قابل دسترس داشته و در این اجرا استخراج نشده است.

بنابراین:
- بازسازی محلی Blog Hub هنوز انجام نشده است.
- Known-good کامل Blog Hub تعیین نشده است.
- restore آزمایشی انجام نشده است.
- تفاوت HTML استاتیک بک‌آپ با HTML زنده به‌تنهایی باگ Production محسوب نمی‌شود.

## اقدام بعدی
1. دریافت فایل‌های واقعی runtime از بک‌آپ کامل با حفظ ساختار مسیر.
2. پیش از اشتراک‌گذاری، حذف secret، credential و داده مشتری.
3. بازسازی read-only محلی با PHP سازگار.
4. ثبت HTML اولیه، کارت‌ها، لینک‌ها، canonical، JS روشن/خاموش و pagination.
5. ثبت Known-good و محدودیت‌ها؛ restore آزمایشی فقط روی نسخه محلی جدا.

## مرز تغییر
هیچ فایل Production تغییر نکرده است. هیچ مجوزی برای تغییر Production صادر نشده است.
