# ماتریس شواهد Task 10

**تاریخ:** 2026-11-29  
**مرجع اصلی:** [Issue #10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)  
**نمونه:** [Q-008 / Issue #11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11)

## تعریف وضعیت
- PASS: آزمون واقعی با شاهد قابل بررسی انجام شده.
- FAIL: آزمون واقعی نقص را نشان داده.
- UNKNOWN: شواهد کافی موجود نیست.
- BLOCKED: ورودی یا مجوز لازم در دسترس نیست.
- N/A: خارج از مرحله/دامنه؛ دلیل ذکر شده است.

## شواهد پایه و اجرای نمونه

| ID | معیار | شاهد/منبع | نتیجه | توضیح |
|---|---|---|---|---|
| B-01 | Q-001 baseline | [Issue #5](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/5)، [Issue #6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6)، فایل‌های Q-001 | PASS برای ثبت سابقه | گزارش ممیزی Issue #6 به‌عنوان گزارش موجود ثبت شده، نه تست مجدد در این تسک |
| B-02 | Q-002 baseline | [Issue #3](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/3)، [راهنمای اجرا](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-002/implementation-guide.md) | PASS برای ثبت سابقه | Issue بسته و راهنما قابل خواندن است؛ اجرای مجدد/وضعیت زنده ادعا نمی‌شود |
| B-03 | Q-003 baseline | [Issue #4](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/4)، [راهنمای اجرا](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-003/implementation-guide.md) | PASS برای ثبت سابقه | Issue بسته و راهنما قابل خواندن است؛ تست جدید انجام نشده |
| B-04 | Blog Hub baseline | راهنماهای Q-002/Q-003 و Issue #6 | PASS برای ثبت الزام‌ها | نسخه جاری سورس/Production در این مخزن در دسترس نیست؛ وضعیت زنده UNKNOWN |
| Q8-01 | brief و عنوان Q-008 | [Issue #11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11) | PASS | عنوان کاری، مخاطب، مسئولان، طرح هفت‌روزه و معیارهای محتوایی خوانده شد |
| Q8-02 | متن نهایی Q-008 | متن کامل مقاله/نسخه تحریریه | BLOCKED | در منابع قابل دسترسی این اجرا پیدا نشد |
| Q8-03 | URL/HTML پیش‌نمایش | فایل HTML یا URL preview | BLOCKED | Issue #11 فقط brief را دارد؛ لینک یا فایل پیش‌نمایش ارائه نشده است |
| Q8-04 | لینک‌های داخلی Q-001/Q-002 | URLهای نهایی و وضعیت انتشار | BLOCKED | باید مقصدهای واقعی و انتشار تأییدشده پیش از افزودن لینک بررسی شوند |
| Q8-05 | لینک‌های خارجی | فهرست منابع و hrefهای صفحه نمونه | BLOCKED | متن و HTML مقاله در دسترس نیست |
| Q8-06 | تصاویر و Alt | فایل‌های باینری، URL، ابعاد، حجم و alt | BLOCKED | هیچ دارایی Q-008 در مخزن بررسی‌شده پیدا نشد |
| Q8-07 | canonical و metadata | raw HTML / View Source پیش‌نمایش | BLOCKED | URL نهایی و HTML واقعی در دسترس نیست |
| Q8-08 | کارت Blog Hub | HTML اولیه و DOM با/بدون JS | BLOCKED | نسخه پیش‌نمایش Blog Hub ارائه نشده است |
| Q8-09 | صفحه‌بندی | تست صفحه اول/بعدی و JS روشن/خاموش | BLOCKED تا مرحله تست | طبق Issue #10، کنترل عملیاتی در مرحله مناسب انتشار انجام می‌شود |
| Q8-10 | sitemap / robots | sitemap و robots پس از انتشار | N/A برای پیش‌نمایش؛ BLOCKED تا مجوز انتشار | در این مرحله تست واقعی انجام نشده و نباید انجام‌شده گزارش شود |
| Q8-11 | برگه پیش‌نمایش QA | [q-008-preflight.html](../preview/q-008-preflight.html) | PASS | برگه QA مبتنی بر brief ساخته شده؛ جایگزین مقاله یا تست صفحه واقعی نیست |

## شواهد و ملاحظات
- وضعیت‌های baseline فقط می‌گویند مرجع در GitHub خوانده و ثبت شده است؛ به معنای اجرای دوباره همه آزمون‌های قدیمی نیست.
- پاسخ 404 برای مخزن ارجاع‌شده raj-content-ops دریافت شد؛ از آن مخزن داده‌ای استفاده نشده است.
- هیچ اسکرین‌شات از صفحه زنده یا نتیجه مرورگر جعل نشده است.
- هیچ تست واقعی روی لینک‌ها، canonical، کارت، صفحه‌بندی یا sitemap Q-008 انجام نشده است.
- برای تبدیل موارد Q8-02 تا Q8-08 به آزمون قابل اجرا، فایل متن نهایی، تصاویر و HTML/URL پیش‌نمایش لازم است.

## مسیرهای داخلی
- [چک‌لیست تحویل مقاله](../deliverables/article-delivery-checklist.md)
- [برگه پیش‌نمایش QA Q-008](../preview/q-008-preflight.html)
- [گزارش اجرا](../EXECUTION_LOG.md)
