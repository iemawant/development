# Evidence Index — Task 12

این فهرست بین شواهد تاریخی، بررسی‌های انجام‌شده در این Task و شواهد مفقود تفکیک می‌کند.

## A. مراجع GitHub

| مرجع | چه چیزی را پشتیبانی می‌کند | محدودیت |
|---|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل مورد انتظار Task 12 | جایگزین شواهد تست نیست |
| [کامنت ثبت پیشرفت Task 12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12#issuecomment-7253420035) | لینک‌دهی بسته مستندات و وضعیت اولیه | گزارش اجرایی است، نه داده فنی |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش، stop condition و rollback | تصمیم نهایی استقرار هنوز ثبت نشده |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | محدوده ممیزی مادر و منع دوباره‌کاری | اجرای زنده ممیزی در این Task تکرار نشده |
| [Issue #6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6) | گزارش تاریخی 2026-11-26: Q-001 و Blog Hub هر دو HTTP 200 و self-canonical گزارش‌شده | داده خام headers/canonical/redirect chain در متن Issue موجود نیست |
| [Q-001 retrospective handoff](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-001/retrospective-handoff.md) | URL پیشنهادی اولیه و محدودیت تأیید انتشار | پرونده گذشته‌نگر است |

| [Backup 28 Nov 2026 — LFS pointer](https://github.com/iemawant/raj-asset/blob/main/mother-website/backup-Nov-28-2026-1.tar.gz) | وجود فایل و metadata LFS: OID `sha256:69949e3ab76758784999dd92fb7ac89d263b63625a481123adc29887389ade27`، اندازه 175,581,551 بایت | محتوای آرشیو از کانکتور دریافت نشد؛ هنوز استخراج/اعتبارسنجی نشده |
| [raj-asset .gitattributes](https://github.com/iemawant/raj-asset/blob/main/mother-website/.gitattributes) | تأیید می‌کند بک‌آپ‌های ۴ و ۲۸ نوامبر تحت Git LFS هستند | درباره سلامت محتوای آرشیو چیزی ثابت نمی‌کند |

## B. تلاش‌های بررسی در 2026-11-29

| تلاش | نتیجه | ارزش شاهد |
|---|---|---|
| بازکردن دامنه و سه URL با ابزار مرور | صفحات inaccessible/internal error | اثبات نمی‌کند سایت down است؛ فقط محدودیت ابزار |
| درخواست مستقیم شبکه از محیط اجرا | `Temporary failure in name resolution` | اثبات عدم دسترسی DNS از این محیط در زمان تست |
| دریافت URL از کاربر | `https://rajtm.ir/work.html` | URL دقیق ثبت شد؛ پاسخ HTTP همچنان نامشخص |
| واکشی سه URL معرفی‌شده به‌عنوان Preview | `DisabledError` از ابزار وب | محدودیت ابزار؛ نه اثبات down بودن سایت |
| دریافت آرشیو LFS با GitHub connector | فقط pointer متنی؛ بایت‌های آرشیو دریافت نشد | metadata قابل ثبت است؛ استخراج و بررسی سورس مسدود |

## C. شواهدی که هنوز باید دریافت/ساخته شوند

- [x] URL قطعی Work از کاربر دریافت شد
- [ ] دریافت بایت‌های واقعی آرشیو LFS و استخراج/فهرست فایل‌ها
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


## E. شواهد دریافت‌شده در 2026-11-29

- [خروجی HTTP و HTML زنده سه صفحه](live-http-capture.md): summary، headers، canonical count و SHA-256 HTMLها از ZIP ارسالی کاربر.
- [فهرست و مقایسه زیرمجموعه بک‌آپ](backup-subset-inventory.md): 113 ورودی ZIP، اندازه و SHA-256 آرشیو، مقایسه byte-identical دو صفحه و شکاف Blog Hub.

**محدودیت:** فایل‌های ZIP خام در گفتگو ارائه شدند و در این مرحله به‌عنوان binary attachment در این Repository commit نشده‌اند؛ گزارش‌های متنی بالا یافته‌ها و checksumها را ثبت می‌کنند.
