# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12 — فاز بعد راژ | زیرساخت فنی | حسین](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع تصمیم استقرار:** [#13 — فاز بعد راژ | زیرساخت فنی | آرشیا](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15 — ممیزی و رفع مستمر ایرادات سایت با RAJ Intelligence](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**مسئول بسته:** @iemawant  
**شاخه مستندات:** `task-12-infrastructure-baseline`  
**تاریخ ثبت:** 2026-11-29

## خلاصه وضعیت

این بسته، خط پایه قابل اثبات از شواهد موجود را ثبت می‌کند، رویه بک‌آپ/بازگشت امن را مستند می‌سازد و یک اصلاح محدود کاندید را برای تصمیم #13 مشخص می‌کند.

**وضعیت تحویل: ناقص از نظر آزمون زنده و Diff قابل اعمال.** URL Work و لینک بک‌آپ ۲۸ نوامبر دریافت شد. فایل بک‌آپ در Git LFS است و ابزار فقط pointer را دریافت کرد؛ محتوای آرشیو و فایل‌های سورس هنوز استخراج نشده‌اند. واکشی سه URL Preview نیز با محدودیت ابزار ناموفق بود. بنابراین مقادیر زنده، مسیر فایل Production و نتیجه تست قبل/بعد جعل نشده‌اند.

## فایل‌ها

- [requirements-and-findings.md](requirements-and-findings.md) — دامنه، وابستگی‌ها و یافته‌های قابل اثبات
- [EXECUTION_LOG.md](EXECUTION_LOG.md) — گزارش دقیق اجرا و محدودیت‌ها
- [deliverables/http-baseline.md](deliverables/http-baseline.md) — ماتریس URL، HTTP، redirect، canonical و headers
- [deliverables/backup-and-rollback.md](deliverables/backup-and-rollback.md) — رویه بررسی بک‌آپ و بازگشت امن
- [deliverables/proposed-change-and-test-plan.md](deliverables/proposed-change-and-test-plan.md) — اصلاح محدود پیشنهادی، Diff مفهومی و تست‌های لازم
- [evidence/README.md](evidence/README.md) — فهرست شواهد و وضعیت اعتبار آن‌ها
- [preview/README.md](preview/README.md) — وضعیت پیش‌نمایش و تست قبل/بعد

## تفکیک مسئولیت بین Issueها

- #15 مرجع ممیزی مستمر است؛ این بسته اسکن گسترده و تکراری ۵۰۰ URL انجام نمی‌دهد.
- #12 بسته محدود زیرساخت برای ثبت شواهد سه صفحه و آماده‌سازی تغییر است.
- #13 مرجع تصمیم درباره دامنه اثر، زمان، معیار پذیرش و شرط rollback است.
- هیچ تغییر Production یا استقرار بدون تأیید صریح مدیریت انجام نمی‌شود.

## وضعیت معیارها

| معیار | وضعیت |
|---|---|
| استخراج شواهد تاریخی Q-001 و Blog Hub | انجام شد؛ تاریخی، نه تست جاری |
| URL دقیق Work | دریافت شد: `https://rajtm.ir/work.html`؛ تست زنده هنوز انجام نشده |
| HTTP/redirect/canonical/header جاری هر سه صفحه | مسدود؛ URLها دریافت شدند اما واکشی از ابزار ناموفق بود |
| مستندسازی بک‌آپ و rollback | انجام شد؛ LFS pointer و metadata بک‌آپ ۲۸ نوامبر شناسایی شد؛ آرشیو واقعی هنوز استخراج/اعتبارسنجی نشده |
| اصلاح کوچک و Diff با مسیر دقیق فایل | کاندید مشخص شد؛ مسیر سورس و تأیید وجود ایراد لازم است |
| تست قبل/بعد در Preview | انجام نشده؛ محیط Preview و سورس در دسترس نیست |
| تصمیم استقرار | در اختیار آرشیا در #13 |

## خط قرمزها

- هیچ تغییری خارج از `raj-tasks/task-12/` در مخزن `iemawant/development` انجام نشده است.
- هیچ فایلی از سایت زنده تغییر نکرده و هیچ بک‌آپی جابه‌جا یا بازگردانی نشده است.
- Task 10 و Task 11 دست‌نخورده باقی مانده‌اند.
- هیچ مقدار نامعلوم با حدس پر نشده است.
