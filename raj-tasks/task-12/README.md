# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** task-12-infrastructure-baseline  
**آخرین بازبینی:** 2026-11-30

## خلاصه اجرایی
خط پایه سه صفحه از خروجی PowerShell کاربر ثبت شده است: هر سه HTTP 200، بدون redirect و با یک canonical self-referential. هدرهای مشاهده‌شده و SHA-256 HTMLها در [شاهد HTTP](evidence/live-http-capture.md) آمده‌اند.

زیرمجموعه بک‌آپ 28 نوامبر بررسی شده است: Work و Q-001 با HTML زنده بایت‌به‌بایت یکسان‌اند؛ Blog Hub متفاوت است و فایل‌های runtime لازم برای بازتولید کامل آن در ZIP زیرمجموعه حاضر نیستند.

**تصمیم Review مورخ 2026-11-30:** آرشیا baseline و بررسی محدود بک‌آپ را بدون Patch فعلی مرحله‌ای پذیرفته است. این پذیرش، تأیید کامل بک‌آپ یا restore نیست و هیچ مجوز Production صادر نمی‌کند.

## خروجی‌ها
- [Execution Log](EXECUTION_LOG.md)
- [یافته‌ها و نیازمندی‌ها](requirements-and-findings.md)
- [خط پایه HTTP](deliverables/http-baseline.md)
- [بک‌آپ و rollback](deliverables/backup-and-rollback.md)
- [پیشنهاد اصلاح و تست](deliverables/proposed-change-and-test-plan.md)
- [فهرست شواهد](evidence/README.md)
- [پیگیری Review و وابستگی Blog Hub](evidence/review-followup-2026-11-30.md)
- [وضعیت محیط تست](preview/README.md)

## وضعیت معیارهای Issue #12
| معیار | وضعیت |
|---|---|
| URL، HTTP، redirect، canonical و headers سه صفحه | انجام شد؛ snapshot کاربر مورخ 2026-11-29 |
| بررسی زیرمجموعه بک‌آپ | انجام شد؛ کامل‌بودن کل آرشیو تأیید نشده |
| رویه backup/rollback | مستند شد؛ restore عملی انجام نشده |
| پذیرش مرحله baseline/backup review | پذیرفته‌شده توسط آرشیا در #13 |
| دریافت runtime کامل Blog Hub و blogmaker/posts.json | باز / مسدود |
| تعیین Known-good کامل Blog Hub | باز / وابسته به runtime |
| بازسازی read-only محلی و تست cards/links/canonical/JS/pagination | انجام نشده؛ وابسته به runtime |
| اصلاح محدود با ایراد اثبات‌شده | انجام‌نشده؛ Patch فعلی لازم تشخیص داده نشد |
| تست before/after و restore آزمایشی | انجام نشده؛ Preview/Staging وجود ندارد |
| تصمیم درباره هر تغییر Production | فقط با مجوز صریح مدیریت در #13 |

## گام بعدی
1. دریافت فایل‌های واقعی runtime Blog Hub از بک‌آپ کامل، به‌ویژه blogmaker/posts.json و وابستگی‌های PHP/CSS/JS.
2. بررسی عدم وجود secret یا داده مشتری پیش از انتقال فایل‌ها.
3. بازسازی read-only محلی با PHP سازگار و ثبت Known-good و نتایج HTML اولیه، کارت‌ها، لینک‌ها، canonical، JS و pagination.
4. ارجاع هر ایراد معتبر به #15؛ اسکن گسترده تکراری انجام نشود.

## خط قرمزها
- هیچ فایل یا تنظیمی در Production تغییر نکرده است.
- هیچ restore یا rollback واقعی اجرا نشده است.
- هیچ Diff ساختگی یا ایراد فرضی ثبت نشده است.
- هیچ استقرار Production بدون تأیید صریح مدیریت انجام نمی‌شود.
- Issue #12 باز می‌ماند تا شواهد تکمیلی و پذیرش نهایی.
