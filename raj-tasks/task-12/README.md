# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** task-12-infrastructure-baseline  
**آخرین بازبینی:** 2026-12-01

## خلاصه اجرایی
خط پایه سه صفحه از خروجی PowerShell کاربر ثبت شده است: هر سه HTTP 200، بدون redirect و با یک canonical self-referential (snapshot مورخ 2026-11-29).

ZIP اختصاصی Blog Hub شامل `blog.php`، `blogmaker/posts.json` با 11 رکورد، فایل‌های مدیریتی PHP و 11 مقاله است. بررسی ایستا نشان داد رکوردها با فایل‌های مقاله متناظرند.

**تأیید محلی:** کاربر از طریق XAMPP روی localhost، نمایش فهرست وبلاگ، بازشدن کامل یک مقاله، صفحه دوم Pagination و نمایش صحیح تصاویر/استایل مقاله را دستی تأیید کرد.

**PHP:** کاربر PHP CLI نسخه 8.2.12 را گزارش کرد و lint چهار فایل مشخص‌شده (`blog.php` و سه فایل PHP داخل `blogmaker`) بدون خطای syntax بود.

**Canonical:** کاربر در هر یک از دو صفحه محلی یک canonical مشاهده کرده و مقصدهای زیر را گزارش کرده است:
- مقاله: `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html`
- فهرست: `https://rajtm.ir/blog.html`

این مقصدها به URLهای Production متناظر اشاره می‌کنند و از نظر انتخاب مقصد برای نسخه محلی منطقی‌اند. با این حال، چون خطوط ارسالی در چت به‌صورت Markdown لینک‌دار نمایش داده شدند، syntax دقیق attribute در HTML خام هنوز نیازمند تأیید از View Source است.

**تصمیم Review مورخ 2026-11-30:** آرشیا baseline و بررسی محدود بک‌آپ را بدون Patch فعلی مرحله‌ای پذیرفته است. این پذیرش، تأیید کامل بک‌آپ یا restore نیست و هیچ مجوز Production صادر نمی‌کند.

## خروجی‌ها
- [Execution Log](EXECUTION_LOG.md)
- [یافته‌ها و نیازمندی‌ها](requirements-and-findings.md)
- [خط پایه HTTP](deliverables/http-baseline.md)
- [بک‌آپ و rollback](deliverables/backup-and-rollback.md)
- [پیشنهاد اصلاح و تست](deliverables/proposed-change-and-test-plan.md)
- [فهرست شواهد](evidence/README.md)
- [بررسی ZIP اختصاصی Blog Hub](evidence/blog-hub-archive-review-2026-11-30.md)
- [تأیید smoke test محلی](evidence/local-blog-hub-smoke-test-2026-12-01.md)
- [بررسی PHP و Canonical محلی](evidence/local-php-and-canonical-check-2026-12-01.md)
- [پیگیری Review و وابستگی Blog Hub](evidence/review-followup-2026-11-30.md)
- [وضعیت محیط تست](preview/README.md)

## وضعیت معیارهای Issue #12
| معیار | وضعیت |
|---|---|
| خط پایه HTTP سه صفحه | انجام شد؛ snapshot کاربر مورخ 2026-11-29 |
| بررسی ZIP زیرمجموعه و ZIP اختصاصی Blog Hub | انجام شد؛ محدودیت‌ها ثبت شده |
| parse و تطبیق 11 رکورد posts.json | انجام شد |
| smoke test فهرست، مقاله، Pagination و تصاویر/استایل | تأیید دستی کاربر |
| PHP CLI 8.2.12 و lint چهار فایل مشخص | تأیید دستی کاربر؛ PASS |
| وجود یک canonical در هر یک از دو صفحه محلی | تأیید دستی کاربر |
| مقصد canonical مقاله و فهرست | گزارش شده؛ مقصدها متناظر با URLهای Production هستند |
| syntax دقیق href در HTML خام | باز؛ نیازمند View Source |
| HTML اولیه و JS off | باز |
| پنل مدیریت، Basic Auth، session و CSRF | باز؛ هنوز تست نشده |
| Known-good و hash فایل‌های runtime | باز |
| سناریوی شکست حذف HTML و restore آزمایشی | باز |
| تصمیم هر تغییر Production | فقط با مجوز صریح مدیریت در #13 |

## گام بعدی
1. syntax دقیق خط canonical را از View Source خام تأیید کن.
2. سپس HTML اولیه و رفتار بدون JavaScript را بررسی می‌کنیم.
3. بعد از آن سراغ پنل آزمایشی، Known-good و restore روی کپی محلی جدا می‌رویم.

## خط قرمزها
- هیچ فایل یا تنظیمی در Production تغییر نکرده است.
- هیچ restore یا rollback واقعی انجام نشده است.
- تست‌های محلی دستی توسط کاربر انجام و گزارش شده‌اند؛ دستیار آن‌ها را مستقلاً اجرا نکرده است.
- تأیید Review محلی به‌تنهایی مجوز استقرار نیست؛ انتشار نیازمند مجوز صریح و مشخص مالک/مدیریت در #13 است.
- Issue #12 تا تکمیل موارد باز و پذیرش نهایی، باز می‌ماند.
