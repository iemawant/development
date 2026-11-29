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
| B-01 | Q-001 baseline | [Issue #5](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/5)، [Issue #6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6)، فایل‌های Q-001 | PASS برای ثبت سابقه | گزارش ممیزی Issue #6 سابقه موجود است، نه تست مجدد این تسک |
| B-02 | Q-002 baseline | [Issue #3](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/3)، [راهنمای اجرا](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-002/implementation-guide.md) | PASS برای ثبت سابقه | Issue بسته و راهنما قابل خواندن است؛ تست جاری ادعا نمی‌شود |
| B-03 | Q-003 baseline | [Issue #4](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/4)، [راهنمای اجرا](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-003/implementation-guide.md) | PASS برای ثبت سابقه | Issue بسته و راهنما قابل خواندن است؛ تست جاری ادعا نمی‌شود |
| B-04 | Blog Hub baseline | راهنماهای Q-002/Q-003 و Issue #6 | PASS برای ثبت الزام‌ها | نسخه جاری سورس/Production در دسترس نیست؛ وضعیت زنده UNKNOWN |
| B-05 | ممیزی مجدد زنده چهار URL | [گزارش ممیزی 2026-11-29](baseline-re-audit-2026-11-29.md) | BLOCKED | ابزار وب نتوانست صفحات را دریافت کند؛ این موضوع HTTP 404 را اثبات نمی‌کند |
| Q8-01 | brief و عنوان Q-008 | [Issue #11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11) | PASS | عنوان، مخاطب، مسئولان، طرح هفت‌روزه و معیارها خوانده شد |
| Q8-02 | متن نهایی Q-008 | متن کامل مقاله/نسخه تحریریه | BLOCKED | در منابع قابل دسترسی این اجرا پیدا نشد |
| Q8-03 | URL/HTML پیش‌نمایش | فایل HTML یا URL preview | BLOCKED | Issue #11 فقط brief را دارد |
| Q8-04 | لینک‌های داخلی Q-001/Q-002 | URLهای نهایی و وضعیت انتشار | BLOCKED | مقصد واقعی و انتشار تأییدشده باید بررسی شود |
| Q8-05 | لینک‌های خارجی | فهرست منابع و hrefهای صفحه نمونه | BLOCKED | متن و HTML مقاله در دسترس نیست |
| Q8-06 | تصاویر و Alt | فایل‌های باینری، URL، ابعاد، حجم و alt | BLOCKED | دارایی نهایی Q-008 پیدا نشد |
| Q8-07 | canonical و metadata | raw HTML / View Source پیش‌نمایش | BLOCKED | URL نهایی و HTML واقعی در دسترس نیست |
| Q8-08 | کارت Blog Hub | HTML اولیه و DOM با/بدون JS | BLOCKED | نسخه پیش‌نمایش Hub ارائه نشده |
| Q8-09 | صفحه‌بندی | تست صفحه اول/بعدی و JS روشن/خاموش | BLOCKED تا مرحله تست | اجرای عملی در مرحله مناسب و با ورودی Hub لازم است |
| Q8-10 | sitemap / robots | sitemap و robots پس از انتشار | N/A برای پیش‌نمایش؛ BLOCKED تا مجوز انتشار | تست واقعی انجام نشده |
| Q8-11 | برگه preflight | [q-008-preflight.html](../preview/q-008-preflight.html) | PASS | برگه QA مبتنی بر brief است؛ مقاله یا تست صفحه واقعی نیست |
| OPS-01 | رجیستری مرکزی | [article-registry.md](../operations/article-registry.md) | PASS برای ایجاد ساختار | دو ردیف legacy placeholder هستند تا فهرست قطعی برسد |
| OPS-02 | قالب فنی | [article-template.html](../deliverables/article-template.html) | PASS برای scaffold | هنوز با سورس واقعی سایت تطبیق داده نشده |
| OPS-03 | نقشه اتوماسیون | [automation-opportunities.md](../deliverables/automation-opportunities.md) | PASS برای طراحی | اتصال RAJ Intelligence انجام نشده |
| OPS-04 | handoff | [operational-handoff-checklist.md](../deliverables/operational-handoff-checklist.md) | PASS برای آماده‌سازی سند | انتقال واقعی نیازمند مخزن مقصد و پذیرش است |

## ملاحظات
- وضعیت baseline می‌گوید مرجع در GitHub خوانده و ثبت شده؛ نه اینکه همه آزمون‌های قدیمی دوباره اجرا شده باشند.
- هیچ اسکرین‌شات یا نتیجه مرورگر جعل نشده است.
- هیچ تست زنده روی لینک‌ها، canonical، کارت، صفحه‌بندی یا sitemap Q-008 انجام نشده است.
- برای تبدیل موارد BLOCKED به آزمون واقعی، HTML/URL preview و تصاویر لازم است.
- تغییرات Production صفر است.

## مسیرهای داخلی
- [چک‌لیست تحویل مقاله](../deliverables/article-delivery-checklist.md)
- [قالب فنی مقاله](../deliverables/article-template.html)
- [رجیستری مرکزی](../operations/article-registry.md)
- [نقشه خودکارسازی](../deliverables/automation-opportunities.md)
- [گزارش ممیزی مجدد](baseline-re-audit-2026-11-29.md)
- [برگه پیش‌نمایش QA Q-008](../preview/q-008-preflight.html)
- [گزارش اجرا](../EXECUTION_LOG.md)
