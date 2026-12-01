# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** task-12-infrastructure-baseline  
**آخرین بازبینی:** 2026-12-01

## خلاصه اجرایی
خط پایه سه صفحه از خروجی PowerShell کاربر ثبت شده است: هر سه HTTP 200، بدون redirect و با یک canonical self-referential (snapshot مورخ 2026-11-29).

ZIP اختصاصی Blog Hub شامل `blog.php`، `blogmaker/posts.json` با 11 رکورد، فایل‌های مدیریتی PHP و 11 مقاله است. بررسی ایستا نشان داد رکوردها با فایل‌های مقاله متناظرند.

**تأیید محلی جدید، 2026-12-01:** کاربر از طریق XAMPP روی localhost، نمایش فهرست وبلاگ، بازشدن کامل یک مقاله، صفحه دوم Pagination و نمایش صحیح تصاویر/استایل مقاله را دستی تأیید کرد. این smoke test فرانت‌اند است و به‌عنوان اجرای مستقل/تست خودکار یا تأیید پنل مدیریت ثبت نشده است.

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
- [پیگیری Review و وابستگی Blog Hub](evidence/review-followup-2026-11-30.md)
- [وضعیت محیط تست](preview/README.md)

## وضعیت معیارهای Issue #12
| معیار | وضعیت |
|---|---|
| URL، HTTP، redirect، canonical و headers سه صفحه | انجام شد؛ snapshot کاربر مورخ 2026-11-29 |
| بررسی ZIP زیرمجموعه قبلی بک‌آپ | انجام شد؛ فقط همان زیرمجموعه |
| دریافت و بررسی آرشیو اختصاصی Blog Hub | انجام شد؛ 21 ورودی، 18 فایل |
| وجود و parse کردن blogmaker/posts.json | انجام شد؛ 11 رکورد مقاله |
| بررسی ایستای PHP و کنترل‌های امنیتی | انجام شد؛ محدود به static review |
| نمایش فهرست، بازشدن مقاله، Pagination و تصاویر/استایل در localhost | تأیید دستی کاربر؛ 2026-12-01 |
| assetهای عمومی CSS/JS/font/image در نسخه محلی | نمایش ظاهری تأیید شده؛ فهرست و hash Known-good هنوز ثبت نشده |
| اجرای php -l و ثبت نسخه دقیق PHP | باز |
| canonical محلی، HTML اولیه و JS off | باز |
| تست پنل مدیریت، Basic Auth، session و CSRF | باز؛ هنوز تست نشده |
| آزمون سناریوی حذف ناموفق HTML پس از تغییر JSON | باز |
| ثبت Known-good و hash فایل‌های runtime | باز |
| restore آزمایشی روی کپی محلی جدا | باز؛ انجام نشده |
| تصمیم درباره هر تغییر Production | فقط با مجوز صریح مدیریت در #13 |

## گام بعدی
1. نسخه دقیق PHP را ثبت و `php -l` را روی فایل‌های PHP اجرا کن.
2. URL نهایی یک مقاله، canonical و HTML اولیه را بررسی و شواهد غیرحساس ثبت کن.
3. پنل را فقط در محیط آزمایشی و با حساب/تنظیم آزمایشی بررسی کن؛ credential واقعی هاست را در GitHub یا چت قرار نده.
4. Known-good فایل‌ها و hashها را ثبت و restore را فقط روی کپی محلی جدا تست کن.
5. هر نقص واقعی را با Diff محدود، تست و rollback پیشنهادی برای Review آرشیا آماده کن.

## خط قرمزها
- هیچ فایل یا تنظیمی در Production تغییر نکرده است.
- هیچ restore یا rollback واقعی انجام نشده است.
- smoke test محلی توسط کاربر تأیید شده؛ دستیار آن را مستقلاً اجرا نکرده است.
- هیچ Diff ساختگی یا ایراد فرضی ثبت نشده است.
- تأیید Review محلی به‌تنهایی مجوز استقرار نیست؛ انتشار نیازمند مجوز صریح و مشخص مالک/مدیریت در #13 است.
- Issue #12 تا تکمیل موارد باز و پذیرش نهایی، باز می‌ماند.
