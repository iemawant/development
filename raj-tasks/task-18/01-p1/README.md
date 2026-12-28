# Task 18 — P1 findings

مبنای فنی: [ممیزی 13 دسامبر 2026](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/82ac054c32d601f7431beda6324cfd566c8f08a2/audits/2026-12-13-raj-main-site-audit.fa.md) و [دستور مدیر 19 دسامبر](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/18#issuecomment-7875217589).

## RAJ-A03 — تحویل واقعی فرم تماس

**اولویت مدیر: گام اول. وضعیت: BLOCKED — endpoint و مقصد آزمایشی سایت اصلی در شواهد در دسترس نیست.**

یافته ممیزی: فرم عمومی در `https://rajtm.ir/contact.html` مشاهده شده و HTML آرشیوی آن به `/send-contact.php` با POST ارسال می‌کند. فیلدهای اصلی name، contact، message و consent هستند؛ honeypot با نام website و فیلدهای اختیاری business، subject و need نیز وجود دارند.

### بررسی ایستای شواهد
- Capture: `raj-tasks/task-15/Task15-Priority-Audit-20261210-115124/html/021-contact_html.html`
- Blob: `6d3423dc0c7ac78b80ab26a4cd187b0d7dc20456`
- Form action: `/send-contact.php`
- Method: `POST`
- فایل `send-contact.php` یا مقصد دریافت آزمایشی متناظر در درخت فعلی شواهد Task 15 پیدا نشد.
- فایل‌های `api/contact.php` و `api/contact-config.php` در `task-15/21-DEC-in-progress` متعلق به Demo مستقل `RAJ INDUSTRIAL` هستند (canonical آن‌ها `/demos/raj-industrial/contact/` است). تنظیماتشان `enabled=false` است و گیرنده تعریف نشده. این endpoint به سایت اصلی تعلق ندارد و استفاده/کپی آن برای بستن A03 مجاز یا مستند نیست.

### ماتریس پذیرش لازم
| حالت | اقدام تستی | وضعیت |
|---|---|---|
| ارسال موفق | فقط Preview + داده ساختگی؛ اثبات دریافت در mailbox/queue آزمایشی و مشخص‌بودن مسئول پاسخ | BLOCKED |
| اعتبارسنجی | ورودی خالی/نامعتبر و نمایش خطا | NOT RUN |
| قطع شبکه | قطع درخواست در محیط تست و پیام قابل فهم | NOT RUN |
| ارسال مجدد | retry و اثبات عدم ثبت duplicate | NOT RUN |
| پیام نتیجه | بررسی پیام موفق/ناموفق با صفحه‌خوان و فوکوس | NOT RUN |
| حریم داده | حذف داده شخصی از log و evidence | شرط همه تست‌ها |

### گام بعدی
1. فایل واقعی `send-contact.php` و وابستگی‌هایش را از Source اصلی/نسخه محلی پیدا و به‌صورت read-only بررسی کن.
2. یک مقصد تست تحت کنترل تیم (mailbox یا queue غیرواقعی) در Preview تعریف و مسئول پاسخ آزمایشی را مشخص کن.
3. تست‌ها را با داده ساختگی اجرا و فقط شناسه تست/زمان/نتیجه را ثبت کن.
4. اگر endpoint یا مقصد تست موجود نیست، مانع را برای تصمیم/تأمین مدیریت ثبت کن؛ به فرم Production درخواست POST نفرست.

---

## RAJ-A01 — حریم خصوصی و Analytics

**وضعیت: تصمیم مالک لازم + آزمون مرورگر NOT RUN.**

ممیزی 13 دسامبر گزارش کرده متن `/privacy.html` وجود ابزار تحلیل شخص ثالث را نفی می‌کند، در حالی که ارجاع Google Analytics در HTML ده پاسخ 200 دیده شده است. این شاهد صرفاً وجود تگ را نشان می‌دهد؛ نوع داده ارسالی، کوکی‌ها، consent state و انطباق حقوقی از آن نتیجه نمی‌شود.

### دو گزینه برای ارشیا
- **گزینه A — حذف Analytics:** حذف تگ از قالب/صفحات هدف در Preview؛ سپس بررسی نبود درخواست به Google Analytics/Tag Manager در مسیرهای منتخب.
- **گزینه B — حفظ Analytics:** ثبت دقیق رفتار واقعی در حالت‌های رضایت؛ سپس بازنویسی متن privacy مطابق رفتار مشاهده‌شده و بررسی تنظیمات داده. این تغییر تأیید حقوقی تلقی نمی‌شود.

### معیارهای آزمون
- مرورگر تمیز، بدون کوکی/Storage قبلی؛ ثبت حالت پیش از انتخاب رضایت، رد/قبول (اگر کنترل consent وجود دارد) و پس از تغییر انتخاب.
- ثبت فقط نام درخواست، host، زمان و state؛ query string حاوی شناسه/اطلاعات شخصی در شواهد منتشر نشود.
- ارسال فرم واقعی ممنوع؛ داده فرم نباید وارد URL، event parameter، page title یا Analytics payload شود.
- وضعیت فعلی: گزارش ممیزی آرشیوی در دسترس؛ Network/consent runtime و تصمیم مالک NOT RUN/PENDING.

---

## RAJ-A02 — تکرار Analytics در work.html

**وضعیت: PASS در تشخیص ایستای Capture / اصلاح Preview و تست یک رویداد NOT RUN.**

فایل بررسی‌شده:
`raj-tasks/task-15/ALL-eslahi/A14-DEC/B-15-DEC/Task15-B1-Capture-20261215-125413/html/WORK.html`

Blob: `9f7bd4035eb6e1dbbf85c662f20fb2e3070dc416`، 72,383 کاراکتر.

شمارش ایستا روی متن کامل فایل:
- `googletagmanager.com/gtag/js?id=`: **2**
- `gtag('config', ...)`: **2**
- شناسه هر دو مقداردهی: `G-MGMPC3VVZY`
- مقداردهی `window.dataLayer`: **2**

این یافته، تکرار کد/مقداردهی را ثابت می‌کند؛ دوبار شمرده‌شدن بازدید را ثابت نمی‌کند.

### اقدام مجاز بعدی
1. Source واقعی سازنده `work.html` را در Preview پیدا کن؛ صرف ویرایش Capture آرشیوی مجاز نیست.
2. در Preview فقط یک بار loader و یک بار config برای شناسه موردنظر باقی بماند.
3. یک بازدید آزمایشی با consent مجاز اجرا شود؛ Network/DebugView باید یک رویداد مورد انتظار نشان دهد.
4. هیچ داده تاریخی Analytics دستکاری نشود؛ Production تغییر نکند.

### وضعیت
- تشخیص static: PASS.
- Preview patch: NOT RUN.
- یک رویداد مورد انتظار در runtime: NOT RUN.


## پیگیری تکمیلی ۲۸ دسامبر

- A03: یک گیرنده صف آزمایشی PHP فقط برای localhost و داده ساختگی، به‌همراه کپی فرم تست آماده شد: [A03 test kit](../05-preview-candidates/A03/A03-TEST-PLAN.md). این ابزار ایمیل ارسال نمی‌کند و داده تماس را ذخیره نمی‌کند؛ منطق آن در PHP 8.4 ایزوله با نتیجه 200/409/422/405 آزموده شد، اما روی XAMPP کاربر یا Preview اجرا نشده است. endpoint واقعی `send-contact.php` همچنان در Source قابل دسترس پیدا نشده.
- A02: [مشخصات singleton](../05-preview-candidates/A02/ANALYTICS-SINGLETON-PATCH.md) آماده شد؛ چون Source Preview در دسترس نبود، هیچ patch روی سایت اعمال نشد.
- A01: [دو گزینه تصمیم مالک](../05-preview-candidates/A01/OWNER-DECISION.md) ثبت شد؛ تصمیم ارشیا و تست clean-browser/Network همچنان لازم است.
