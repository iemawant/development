# Task 12 — زیرساخت فنی راژ: خط پایه، بک‌آپ و اصلاح محدود

**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مرجع پذیرش/تصمیم:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه مستندات:** task-12-infrastructure-baseline  
**آخرین بازبینی:** 2026-11-30

## خلاصه اجرایی
خط پایه سه صفحه از خروجی PowerShell کاربر ثبت شده است: هر سه HTTP 200، بدون redirect و با یک canonical self-referential.

ZIP اختصاصی جدید Blog Hub از مسیر `raj-tasks/Blog Hub/blog-hub.zip` بررسی و استخراج تحلیلی شد. این آرشیو 11 مقاله، `blog.php`، `blogmaker/posts.json` و فایل‌های مدیریتی PHP را دارد. مانع قبلیِ نبودن `posts.json` مربوط به ZIP زیرمجموعه 113 ورودی بود و با آرشیو اختصاصی جدید برطرف شده است.

**تصمیم Review مورخ 2026-11-30:** آرشیا baseline و بررسی محدود بک‌آپ را بدون Patch فعلی مرحله‌ای پذیرفته است. این پذیرش، تأیید کامل بک‌آپ یا restore نیست و هیچ مجوز Production صادر نمی‌کند.

## خروجی‌ها
- [Execution Log](EXECUTION_LOG.md)
- [یافته‌ها و نیازمندی‌ها](requirements-and-findings.md)
- [خط پایه HTTP](deliverables/http-baseline.md)
- [بک‌آپ و rollback](deliverables/backup-and-rollback.md)
- [پیشنهاد اصلاح و تست](deliverables/proposed-change-and-test-plan.md)
- [فهرست شواهد](evidence/README.md)
- [بررسی ZIP اختصاصی Blog Hub](evidence/blog-hub-archive-review-2026-11-30.md)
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
| دارایی‌های مشترک CSS/JS/font/image | خارج از ZIP؛ باید از Known-good فراهم شوند |
| تنظیم Basic Auth والد برای /blogmaker/ | در ZIP نیست؛ نیازمند تأیید تنظیمات Apache/DirectAdmin |
| اجرای PHP و بازسازی محلی Blog Hub | باز؛ هنوز اجرا نشده |
| تست cards/links/canonical/JS/pagination | باز؛ وابسته به اجرای محلی و assetها |
| restore آزمایشی و تست before/after | انجام نشده؛ Preview/Staging وجود ندارد |
| تصمیم درباره هر تغییر Production | فقط با مجوز صریح مدیریت در #13 |

## گام بعدی
1. فراهم‌کردن دارایی‌های مشترک CSS/JS/font/image در محیط محلی از منبع Known-good.
2. تأیید تنظیم Basic Auth در فایل .htaccess والد یا تنظیمات Apache/DirectAdmin؛ رمزها و hashها نباید در GitHub یا چت ارسال شوند.
3. اجرای محلی با نسخه PHP سازگار و تست read-only صفحه Blog Hub و پنل مدیریت.
4. بررسی HTML اولیه، تعداد کارت‌ها، لینک‌ها، canonical، رفتار JS و pagination؛ ثبت Known-good و نتایج.
5. ارجاع یافته‌های واقعی به #15؛ اسکن گسترده تکراری انجام نشود.

## خط قرمزها
- هیچ فایل یا تنظیمی در Production تغییر نکرده است.
- هیچ restore یا rollback واقعی اجرا نشده است.
- هیچ Diff ساختگی یا ایراد فرضی ثبت نشده است.
- هیچ استقرار Production بدون تأیید صریح مدیریت انجام نمی‌شود.
- Issue #12 باز می‌ماند تا تست محلی و پذیرش نهایی.
