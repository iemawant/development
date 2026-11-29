# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** `task-12-infrastructure-baseline`  
**تاریخ آخرین بازبینی:** 2026-11-29

## خلاصه اجرایی

خط پایه سه صفحه از خروجی PowerShell کاربر ثبت شده است: هر سه HTTP 200، بدون redirect و با یک canonical self-referential. هدرهای مشاهده‌شده و SHA-256 HTMLها در [شاهد HTTP](evidence/live-http-capture.md) آمده‌اند.

زیرمجموعه بک‌آپ 28 نوامبر نیز بررسی شده است: Work و Q-001 با HTML زنده بایت‌به‌بایت یکسان‌اند؛ Blog Hub متفاوت است و فایل‌های runtime لازم برای بازتولید کامل آن در ZIP زیرمجموعه حاضر نیستند. جزئیات در [فهرست بک‌آپ](evidence/backup-subset-inventory.md) آمده است.

**محدودیت محیط:** راژ فقط سایت اصلی Production را دارد و Preview/Staging جداگانه‌ای وجود ندارد. بنابراین تست قبل/بعدِ اصلاح بدون تغییر Production ممکن نیست. هیچ اصلاحی روی Production اعمال نشده و با توجه به canonical صحیح صفحات، کاندید قبلی canonical کنار گذاشته شده است.

## خروجی‌ها

- [Execution Log](EXECUTION_LOG.md)
- [یافته‌ها و نیازمندی‌ها](requirements-and-findings.md)
- [خط پایه HTTP](deliverables/http-baseline.md)
- [بک‌آپ و rollback](deliverables/backup-and-rollback.md)
- [پیشنهاد اصلاح و تست](deliverables/proposed-change-and-test-plan.md)
- [فهرست شواهد](evidence/README.md)
- [وضعیت محیط تست](preview/README.md)

## وضعیت معیارهای Issue #12

| معیار | وضعیت |
|---|---|
| URL، HTTP، redirect، canonical و headers سه صفحه | انجام شد؛ بر اساس خروجی PowerShell مورخ 2026-11-29 |
| بررسی زیرمجموعه بک‌آپ | انجام شد؛ کامل‌بودن کل آرشیو تأیید نشده |
| رویه backup/rollback | مستند شد؛ restore عملی انجام نشده |
| اصلاح محدود با ایراد اثبات‌شده | انجام‌نشده؛ در سه صفحه ایراد canonical مشاهده نشد و ایراد دیگری با شواهد فعلی اثبات نشده |
| Diff واقعی، مسیر فایل و Known-good برای اصلاح | مسدود؛ هنوز اصلاح معتبر و سورس/runtime کامل Blog Hub مشخص نیست |
| تست قبل/بعد در Preview | غیرقابل اجرا؛ Preview/Staging وجود ندارد |
| تصمیم درباره هر تغییر Production | در اختیار آرشیا/مدیریت در #13 |

## خط قرمزها و تصمیم ایمنی

- هیچ فایل یا تنظیمی در Production تغییر نکرده است.
- هیچ restore یا rollback واقعی اجرا نشده است.
- هیچ Diff ساختگی یا ایراد فرضی به‌عنوان یافته ثبت نشده است.
- هیچ استقرار Production بدون تأیید صریح مدیریت انجام نمی‌شود.
- Task 10 و Task 11 دست‌نخورده باقی مانده‌اند.

## وضعیت تحویل

بخش خط پایه و مستندسازی بک‌آپ قابل بازبینی است. اما تحویل کامل مطابق همه معیارهای #12/#13 به علت نبود Preview و نبود ایراد معتبر برای اصلاح، هنوز ممکن نیست. برای بستن نهایی، آرشیا باید در #13 مشخص کند آیا تحویل مستندات و عدم نیاز به Patch در این محیط Production-only را می‌پذیرد یا اصلاحی را با مجوز و پنجره تغییر Production درخواست می‌کند.