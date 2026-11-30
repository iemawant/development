# Task 15 — ممیزی مستمر فنی سایت با RAJ Intelligence

**Issue:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**وابستگی زیرساخت:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**تصمیم/پذیرش زیرساخت:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**ارتباط وبلاگ:** [#10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)  
**آخرین بررسی:** 2026-11-30

## هدف
اجرای ممیزی read-only با برنامه محلی RAJ Intelligence نسخه 1.4 روی دامنه مجاز rajtm.ir (حداکثر ۵۰۰ URL در هر اجرا)، ثبت خروجی خام و یافته‌های معتبر، سپس اولویت‌بندی P0/P1/P2 و پیشنهاد اصلاح‌های محدود و قابل بازبینی.

## نتیجه این نوبت
- دستور شروع آرشیا در Issue #15 خوانده شد: برنامه، ابزار محلی ویندوز است؛ API/webhook/n8n لازم نیست.
- snapshot سه URL در Task 12 reuse می‌شود؛ اسکن تکراری آن سه URL به‌عنوان جایگزین ممیزی گسترده انجام نمی‌شود.
- فایل اجرایی/نصب‌کننده RAJ Intelligence 1.4 در فایل‌ها و منابع GitHub قابل دسترس این اجرا موجود نیست؛ به سیستم Windows کاربر نیز دسترسی مستقیم ندارم. بنابراین اجرای برنامه و خروجی خام آن در این نوبت مسدود است.
- تلاش read-only برای بازکردن Work، Blog Hub و Q-001 از ابزار مرور ناموفق بود؛ این خطا HTTP 404 یا قطعی سایت را اثبات نمی‌کند.
- هیچ یافته P0/P1/P2 بدون خروجی واقعی ثبت نشده است.
- هیچ تغییری در Production انجام نشده است.

## فایل‌ها
- [requirements-and-findings.md](requirements-and-findings.md)
- [EXECUTION_LOG.md](EXECUTION_LOG.md)
- [evidence/README.md](evidence/README.md)

## موارد باز
1. دسترسی به برنامه محلی RAJ Intelligence 1.4 و اجرای read-only توسط محیط Windows.
2. ثبت زمان، نسخه، تنظیمات محافظه‌کارانه، دامنه/URL coverage، خروجی خام غیرحساس و خطاهای ابزار.
3. دسترسی مرورگری/محلی به صفحات Q-002، Q-003 و Blog Hub برای QA دستی مکمل.
4. تکمیل runtime Blog Hub و Known-good طبق تصمیم #13؛ وابستگی blogmaker/posts.json هنوز از ZIP زیرمجموعه موجود نیست.
5. هر اصلاح فقط با Diff، فایل دقیق، تست، backup/rollback و مجوز صریح مدیریت.

## مرز ایمنی
این بسته فقط در iemawant/development/raj-tasks/task-15/ ایجاد می‌شود. هیچ Production، انتشار، فایل خارج از raj-tasks/ یا وضعیت Issue تغییر داده نشده است.
