# Evidence Index — Task 12

این فهرست منابع، شواهد مستقیم و محدودیت‌های باقی‌مانده را تفکیک می‌کند.

## A. مراجع

| مرجع | کاربرد |
|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل Task |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش، تصمیم استقرار و rollback |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | ممیزی مادر؛ از تکرار اسکن جلوگیری می‌کند |
| [Issue #6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6) | شاهد تاریخی Q-001 و Blog Hub در 2026-11-26 |
| [بک‌آپ کامل 28 Nov در Git LFS](https://github.com/iemawant/raj-asset/blob/main/mother-website/backup-Nov-28-2026-1.tar.gz) | pointer و metadata LFS؛ محتویات کامل استخراج نشده |

## B. شواهد فنی دریافت‌شده در 2026-11-29

| فایل | محتوای شاهد | محدودیت |
|---|---|---|
| [live-http-capture.md](live-http-capture.md) | خروجی PowerShell کاربر: HTTP 200، صفر redirect، self-canonical، headers و SHA-256 هر سه صفحه | snapshot زمان capture؛ ZIP خام در این repo commit نشده |
| [backup-subset-inventory.md](backup-subset-inventory.md) | 113 ورودی ZIP، اندازه و SHA-256، مقایسه صفحات بک‌آپ و زنده | فقط زیرمجموعه بک‌آپ است؛ کامل‌بودن آرشیو را ثابت نمی‌کند |
| [backup-and-rollback.md](../deliverables/backup-and-rollback.md) | رویه و وضعیت بررسی backup/rollback | restore واقعی انجام نشده |

## C. وضعیت محیط

کاربر تأیید کرده راژ فقط سایت اصلی Production را دارد و Preview/Staging جداگانه‌ای وجود ندارد. بنابراین URLهای Work، Blog Hub و Q-001 صفحات Production هستند و نه Preview.

## D. موارد باز

- [ ] دریافت/استخراج آرشیو کامل Git LFS و بررسی سلامت آن
- [ ] دریافت `blogmaker/posts.json` و فایل‌های runtime وابسته برای بازسازی Blog Hub
- [ ] تعیین Known-good کامل برای Blog Hub
- [ ] انتخاب اصلاح فقط در صورت وجود یافته معتبر و قابل بازتولید
- [ ] تصمیم آرشیا در #13 درباره پذیرش بسته بدون Patch یا مجوز تغییر Production

## E. قاعده اعتبار

- داده HTTP زنده در این بسته از خروجی PowerShell ارائه‌شده توسط کاربر است.
- خطای واکشی ابزار مرور به معنی down بودن سایت نیست.
- تفاوت فایل بک‌آپ و خروجی زنده به‌تنهایی اثبات خرابی Production نیست.
- تست before/after و restore که انجام نشده‌اند، Pass علامت نمی‌خورند.
- هیچ رمز، token یا داده حساس مشتری در این بسته قرار نمی‌گیرد.

## F. پیگیری Review — 2026-11-30

- [review-followup-2026-11-30.md](review-followup-2026-11-30.md): تصمیم مرحله‌ای آرشیا در #13 و وابستگی‌های باز runtime Blog Hub.
- وضعیت: baseline و backup review پذیرفته شده‌اند؛ runtime Blog Hub و Known-good کامل همچنان BLOCKED هستند.
- هیچ مجوز Production یا تأیید restore ثبت نشده است.
