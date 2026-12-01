# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazadni2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazadni2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15](https://github.com/arshiayazadni2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** task-12-infrastructure-baseline  
**آخرین بازبینی:** 2026-12-01

## خلاصه اجرایی
خط پایه سه صفحه زنده ثبت شده است (snapshot مورخ 2026-11-29): هر سه HTTP 200، بدون redirect و دارای یک canonical self-referential.

ZIP اختصاصی Blog Hub بررسی شد: `posts.json` دارای 11 رکورد است و هر رکورد با فایل HTML مقاله متناظر است.

**تست‌های محلی تأییدشده توسط کاربر:**
- فهرست وبلاگ، بازشدن مقاله کامل، Pagination در حالت عادی و تصاویر/استایل.
- PHP CLI 8.2.12 و lint چهار فایل PHP بدون خطای syntax.
- وجود دقیقاً یک canonical صحیح در صفحه فهرست و مقاله.
- در حالت JavaScript خاموش، فهرست و لینک مقاله همچنان کار می‌کنند و محتوای کامل مقاله نمایش داده می‌شود. Pagination به دلیل پیاده‌سازی JavaScript محور غیرفعال است و همه مقاله‌ها در یک صفحه نمایش داده می‌شوند؛ این fallback مورد انتظار ثبت شده است.

**تصمیم Review آرشیا:** baseline و بررسی محدود بک‌آپ مرحله‌ای پذیرفته شده، اما این پذیرش تأیید کامل restore یا مجوز Production نیست.

## خروجی‌ها
- [Execution Log](EXECUTION_LOG.md)
- [یافته‌ها و نیازمندی‌ها](requirements-and-findings.md)
- [خط پایه HTTP](deliverables/http-baseline.md)
- [بک‌آپ و rollback](deliverables/backup-and-rollback.md)
- [پیشنهاد اصلاح و تست](deliverables/proposed-change-and-test-plan.md)
- [فهرست شواهد](evidence/README.md)
- [بررسی ZIP اختصاصی Blog Hub](evidence/blog-hub-archive-review-2026-11-30.md)
- [Smoke test محلی](evidence/local-blog-hub-smoke-test-2026-12-01.md)
- [PHP و Canonical محلی](evidence/local-php-and-canonical-check-2026-12-01.md)
- [تست بدون JavaScript](evidence/local-js-disabled-test-2026-12-01.md)
- [پیگیری Review و وابستگی Blog Hub](evidence/review-followup-2026-11-30.md)
- [وضعیت محیط تست](preview/README.md)

## وضعیت معیارها
| معیار | وضعیت |
|---|---|
| خط پایه HTTP سه صفحه | انجام‌شده |
| بررسی ZIP اختصاصی و تطبیق 11 مقاله | انجام‌شده |
| Smoke test فهرست، مقاله، Pagination و تصاویر | تأیید دستی کاربر |
| PHP 8.2.12 و lint چهار فایل مشخص | تأیید دستی کاربر؛ PASS |
| Canonical یکتا، syntax و مقصد صحیح | تأیید دستی کاربر؛ PASS |
| HTML و محتوای مقاله بدون JavaScript | تأیید دستی کاربر؛ PASS |
| Pagination بدون JavaScript | عمداً در دسترس نیست؛ همه مقاله‌ها نمایش داده می‌شوند |
| Known-good و SHA-256 فایل‌های runtime | باز |
| پنل، Basic Auth، session و CSRF | باز |
| سناریوی شکست حذف HTML و یکپارچگی داده | باز |
| Restore آزمایشی روی کپی مستقل | باز |
| تغییر Production | انجام نشده؛ نیازمند مجوز صریح |

## گام‌های باقی‌مانده
1. ثبت Known-good و SHA-256 فایل‌های runtime.
2. تست پنل و CSRF با حساب آزمایشی.
3. تست failure mode حذف مقاله و یکپارچگی JSON.
4. restore آزمایشی روی کپی جدا و ثبت نتیجه.
5. ارسال برای Review نهایی آرشیا.

## خط قرمزها
هیچ تغییری در Production، deploy یا restore واقعی انجام نشده است. هیچ‌یک از تست‌های پنل و restore بدون اجرای واقعی PASS اعلام نمی‌شوند. Issue تا تکمیل موارد باز و پذیرش نهایی آرشیا باز می‌ماند.
