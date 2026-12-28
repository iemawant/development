# A02 — Analytics singleton candidate

## شاهد منبع
Capture کامل آرشیوی WORK:
- مسیر: `raj-tasks/task-15/ALL-eslahi/A14-DEC/B-15-DEC/Task15-B1-Capture-20261215-125413/html/WORK.html`
- Blob: `9f7bd4035eb6e1dbbf85c662f20fb2e3070dc416`
- شمارش ایستا: loader URL = 2؛ `gtag('config')` = 2؛ مقداردهی `dataLayer` = 2؛ شناسه هر دو config برابر `G-MGMPC3VVZY`.

## Patch پیشنهادی
فقط در Source واقعی Preview، یک loader و یک config برای `G-MGMPC3VVZY` باقی بماند؛ loader دوم و بلوک مقداردهی/config تکراری حذف شود. Capture آرشیوی را ویرایش نکن و از این یافته نتیجه نگیر که رویدادهای تاریخی قطعاً دوبار شمرده شده‌اند.

## پذیرش ایستا
- `googletagmanager.com/gtag/js?id=`: دقیقاً 1
- `gtag('config'`: دقیقاً 1
- مقداردهی `window.dataLayer`: دقیقاً 1
- شناسه config: `G-MGMPC3VVZY`

## پذیرش Runtime
در Preview تمیز، با consent مجاز، یک بازدید آزمایشی اجرا شود؛ Network یا DebugView باید یک رویداد مورد انتظار را نشان دهد. هیچ داده فرم در event parameter نباشد.

**وضعیت:** مشخصات کاندید آماده است؛ Source Preview در دسترس نبود، Patch اعمال نشده و تست یک رویداد اجرا نشده است.
