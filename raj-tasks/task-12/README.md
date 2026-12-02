# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر و اولویت بعدی:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** `task-12-infrastructure-baseline`  
**آخرین به‌روزرسانی:** 2026-12-02

## خلاصه اجرایی

خط پایه سه صفحه زنده ثبت شده است (snapshot مورخ 2026-11-29): هر سه HTTP 200، بدون redirect و دارای یک canonical self-referential.

ZIP اختصاصی Blog Hub بررسی شد: `posts.json` دارای 11 رکورد است و هر رکورد با فایل HTML مقاله متناظر است.

**تست‌های محلی تأییدشده توسط کاربر:**
- فهرست وبلاگ، بازشدن مقاله کامل، Pagination در حالت عادی و تصاویر/استایل.
- PHP CLI 8.2.12 و lint چهار فایل PHP بدون خطای syntax.
- وجود دقیقاً یک canonical صحیح در صفحه فهرست و مقاله.
- در حالت JavaScript خاموش، فهرست و لینک مقاله همچنان کار می‌کنند و محتوای کامل مقاله نمایش داده می‌شود. Pagination به دلیل پیاده‌سازی JavaScript محور غیرفعال است و همه مقاله‌ها در یک صفحه نمایش داده می‌شوند.
- در 2026-12-02: 11 کارت در DOM، 6 کارت visible، 5 کارت hidden، صفحه 1 از 2 و canonical صحیح. 11 URL یکتا از `blogmaker/posts.json` استخراج شد.

**وضعیت Restore:** Restore واقعی روی هاست اصلی Production انجام شده؛ مالک بالا آمدن و عملکرد صحیح سایت را تأیید کرده و متن پاسخ کتبی پشتیبانی نت‌افراز نیز در مخزن ثبت شده است. پشتیبانی موفقیت Restore، بررسی سلامت سایت و موفقیت تست‌های عملکردی خود را اعلام کرده است. این مورد جایگزین Restore آزمایشی روی کپی مستقل نیست؛ آزمون کپی مستقل همچنان انجام نشده است.

**تصمیم Review آرشیا:** baseline و بررسی محدود بک‌آپ مرحله‌ای پذیرفته شده است؛ این پذیرش به‌تنهایی به معنی بسته‌شدن سایر معیارهای Task 12 یا مجوز تغییرات جدید Production نیست.

## گزارش تجمیعی تحویل

- [گزارش تجمیعی Task 12 — 2026-12-02](DELIVERY_REPORT_2026-12-02.md)
- [Execution Log](EXECUTION_LOG.md)
- [یافته‌ها و نیازمندی‌ها](requirements-and-findings.md)
- [خط پایه HTTP](deliverables/http-baseline.md)
- [بک‌آپ و rollback](deliverables/backup-and-rollback.md)
- [پیشنهاد اصلاح و تست](deliverables/proposed-change-and-test-plan.md)
- [فهرست شواهد](evidence/README.md)

## شواهد اصلی

- [HTML/DOM baseline محلی — 2026-12-02](evidence/local-blog-hub-initial-baseline-2026-12-02.md)
- [بررسی ZIP اختصاصی Blog Hub](evidence/blog-hub-archive-review-2026-11-30.md)
- [Smoke test محلی](evidence/local-blog-hub-smoke-test-2026-12-01.md)
- [PHP و Canonical محلی](evidence/local-php-and-canonical-check-2026-12-01.md)
- [تست بدون JavaScript](evidence/local-js-disabled-test-2026-12-01.md)
- [پیگیری Review و وابستگی Blog Hub](evidence/review-followup-2026-11-30.md)
- [Known-good / SHA-256 / Restore — وضعیت و روش اجرا](evidence/known-good-restore-status-2026-12-02.md)
- [قالب خالی manifest](evidence/known-good-manifest-template.csv)
- [برنامه تست امنیت پنل و یکپارچگی داده](evidence/admin-security-test-plan-2026-12-02.md)
- [وضعیت محیط تست](preview/README.md)
- [شواهد بک‌آپ و بازیابی نت‌افراز](evidence/netafraz-backup-and-restore-2026-12-02.md)
- [Inventory فایل‌های پروژه](evidence/rajtm-file-inventory.csv)
- [SHA-256 manifest (317 فایل)](evidence/rajtm-sha256-manifest.csv)

## وضعیت معیارها

| معیار | وضعیت |
|---|---|
| خط پایه HTTP سه صفحه | انجام‌شده؛ snapshot محدود 2026-11-29 |
| بررسی ZIP اختصاصی و تطبیق 11 مقاله | انجام‌شده؛ static review |
| Smoke test فهرست، مقاله، Pagination و تصاویر | تأیید دستی کاربر |
| PHP 8.2.12 و lint چهار فایل مشخص | تأیید دستی کاربر؛ PASS |
| Canonical یکتا، syntax و مقصد صحیح | تأیید دستی کاربر؛ PASS |
| HTML و محتوای مقاله بدون JavaScript | تأیید دستی کاربر؛ PASS |
| DOM baseline: 11 / 6 / 5 و صفحه 1 از 2 | تأیید خروجی Console کاربر |
| فایل مستقل HTML اولیه و raw HTTP capture | باز؛ ذخیره فایل تأیید نشده |
| تصویر موبایل | باز؛ فایل شاهد دریافت نشده |
| Inventory کل پروژه (3,910 فایل / 188.05 MB) | ثبت‌شده؛ scope کل پروژه و نه فقط runtime |
| SHA-256 manifest (317 فایل / 0 خطا) | ثبت‌شده؛ subset انتخاب‌شده، نه کل runtime |
| SHA-256 manifest (317 فایل / 0 خطا) | ثبت‌شده؛ subset انتخاب‌شده، نه کل runtime |
| Known-good کامل فایل‌های runtime | باز؛ scope دقیق runtime هنوز باید تأیید شود |
| رویه بک‌آپ خودکار/دستی و دو مسیر بازیابی نت‌افراز | اعلام‌شده توسط مالک؛ مستند شد |
| Restore واقعی Production و تأیید کتبی پشتیبانی | انجام‌شده؛ شاهد مکتوب ثبت شده |
| Restore آزمایشی روی کپی مستقل، hash comparison و smoke test | باز؛ هنوز اجرا نشده |
| پنل، Basic Auth، session و CSRF | باز؛ static review موجود، runtime test انجام نشده |
| سناریوی شکست حذف HTML و یکپارچگی داده | باز؛ runtime test انجام نشده |
| تغییر کد/Deploy در Production | انجام نشده؛ نیازمند مجوز صریح |

## گام‌های باقی‌مانده

1. ذخیره و افزودن HTML اولیه، raw HTTP response و screenshot موبایل.
2. شناسایی مجموعه کامل فایل‌های runtime و تکمیل SHA-256 manifest.
3. اجرای Restore فقط روی کپی مستقل، مقایسه hash و smoke test.
4. تست پنل و CSRF با حساب و داده آزمایشی؛ تست failure mode حذف فقط روی کپی disposable.
5. تکمیل گزارش هر مورد با وضعیت، فایل شاهد و قدم بعد؛ سپس Review آرشیا.
6. طبق دستور آرشیا، پس از این مسیر محدود اولویت اصلی به Issue #15 منتقل شود.

## خط قرمزها

Restore واقعی Production با موفقیت گزارش و توسط پشتیبانی نت‌افراز به‌صورت مکتوب تأیید شده است؛ اما Restore آزمایشی روی کپی مستقل و تست‌های پنل/CSRF هنوز اجرا نشده‌اند و PASS محسوب نمی‌شوند. هیچ تغییر کد یا Deploy در Production انجام نشده است. بسته مستندات برای Review آرشیا آماده است؛ پذیرش نهایی و وضعیت Issue با ایشان است.


## تأییدیه مکتوب پشتیبانی نت‌افراز — 2026-12-02
متن کامل پیام پشتیبانی که موفقیت بازیابی بک‌آپ، بررسی سلامت سایت و موفقیت تست‌های عملکردی را اعلام می‌کند، در [این سند شواهد](../evidence/netafraz-support-restore-confirmation-2026-12-02.md) ثبت شده است. این تأییدیه به‌عنوان مدرک مکتوب ارائه‌شده توسط مالک ثبت می‌شود؛ جزئیات تست‌ها و RTO/RPO در پیام مشخص نشده‌اند.
