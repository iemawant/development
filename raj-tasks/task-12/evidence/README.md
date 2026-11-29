# Evidence Index — Task 12

این فهرست بین شواهد تاریخی، بررسی‌های انجام‌شده در این Task و شواهد مفقود تفکیک می‌کند.

## A. مراجع GitHub

| مرجع | چه چیزی را پشتیبانی می‌کند | محدودیت |
|---|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل مورد انتظار Task 12 | جایگزین شواهد تست نیست |
| [کامنت آرشیا در #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12#issuecomment-7252650403) | رابطه با #15 و ارجاع تصمیم استقرار به #13 | دستور اجرایی است، نه داده فنی |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش، stop condition و rollback | تصمیم نهایی استقرار هنوز ثبت نشده |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | محدوده ممیزی مادر و منع دوباره‌کاری | اجرای زنده ممیزی در این Task تکرار نشده |
| [Issue #6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6) | گزارش تاریخی 2026-11-26: Q-001 و Blog Hub هر دو HTTP 200 و self-canonical گزارش‌شده | داده خام headers/canonical/redirect chain در متن Issue موجود نیست |
| [Q-001 retrospective handoff](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-001/retrospective-handoff.md) | URL پیشنهادی اولیه و محدودیت تأیید انتشار | پرونده گذشته‌نگر است |

## B. تلاش‌های بررسی در 2026-11-29

| تلاش | نتیجه | ارزش شاهد |
|---|---|---|
| بازکردن دامنه و سه URL با ابزار مرور | صفحات inaccessible/internal error | اثبات نمی‌کند سایت down است؛ فقط محدودیت ابزار |
| درخواست مستقیم شبکه از محیط اجرا | `Temporary failure in name resolution` | اثبات عدم دسترسی DNS از این محیط در زمان تست |
| جست‌وجوی URL Work در Issueها و مستندات قابل دسترسی | URL قطعی پیدا نشد | Work URL همچنان Unknown |

## C. شواهدی که هنوز باید دریافت/ساخته شوند

- [ ] URL قطعی Work و منبع تأیید آن
- [ ] خروجی خام HTTP headers برای هر سه URL
- [ ] redirect trace هر URL
- [ ] HTML خام هر سه صفحه و استخراج canonical دقیق/تعداد
- [ ] Screenshot یا Preview URL قبل از تغییر
- [ ] سورس فایل هدف و مسیر دقیق
- [ ] مرجع Known-good (نسخه/commit/backup ID) و checksum
- [ ] Diff واقعی و تست بعد از تغییر
- [ ] شواهد rollback آزمایشی یا روش بازگردانی قابل اثبات
- [ ] لینک گزارش نهایی #15 و تصمیم آرشیا در #13

## D. قاعده اعتبار

- گزارش Issue #6 فقط به‌عنوان شاهد تاریخی استفاده می‌شود.
- خطای ابزار دسترسی، وضعیت سلامت سایت را تعیین نمی‌کند.
- تست انجام‌نشده با Pass علامت نمی‌خورد.
- Screenshot یا HAR تولیدنشده به‌عنوان فایل شاهد معرفی نمی‌شود.
- هیچ داده ورود، رمز، token یا بک‌آپ حساس در این پوشه یا Issue قرار نگیرد.
