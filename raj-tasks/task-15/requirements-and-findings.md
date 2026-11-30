# نیازمندی‌ها و یافته‌ها — Task 15

**تاریخ:** 2026-11-30  
**Issue:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**زیرساخت:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**تصمیم مدیریت:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)

## دامنه مصوب
- RAJ Intelligence نسخه 1.4، برنامه محلی Windows، حداکثر ۵۰۰ URL در هر اجرا.
- اجرای read-only فقط روی دامنه مجاز راژ با تنظیمات محافظه‌کارانه.
- ثبت نسخه، زمان، تنظیمات، پوشش URL، خروجی خام غیرحساس، خطاهای ابزار و یافته‌های معتبر.
- کنترل HTTP/404/redirect، canonical، sitemap/robots/indexability، inlinks/orphan، metadata، headings، Schema، تصاویر، HTML اولیه/DOM، موبایل، cache، headers، HTTPS و قابلیت استخراج محتوا.
- ابتدا P0، سپس P1 و P2؛ اصلاح فقط در محیط ایزوله با Diff/backup/test/rollback و مجوز مستقل مدیریت.
- روز هفتم ممیزی مجدد با تنظیمات قابل مقایسه و گزارش قبل/بعد.

## وابستگی‌ها و شواهد موجود
| مورد | وضعیت | شاهد/توضیح |
|---|---|---|
| Task #12 baseline سه URL | موجود، قابل reuse | [live-http-capture.md](https://github.com/iemawant/development/blob/task-12-infrastructure-baseline/raj-tasks/task-12/evidence/live-http-capture.md)، snapshot کاربر مورخ 2026-11-29 |
| تصمیم #13 | ثبت‌شده | پذیرش مرحله‌ای baseline و backup review بدون Patch فعلی؛ هیچ مجوز Production صادر نشده |
| RAJ Intelligence 1.4 | BLOCKED | فایل برنامه در منابع قابل دسترس GitHub/این اجرا موجود نیست؛ سیستم Windows کاربر قابل کنترل از این محیط نیست |
| اجرای crawl گسترده | NOT RUN | هیچ crawl واقعی اجرا نشده؛ نسخه، زمان و coverage قابل ثبت نیست |
| دسترسی مرورگری rajtm.ir | BLOCKED | ابزار مرور این اجرا نتوانست صفحات را باز کند؛ هیچ HTTP status از آن به دست نیامد |
| Blog Hub runtime | BLOCKED | blog.php به blogmaker/posts.json وابسته است؛ فایل در ZIP زیرمجموعه Task 12 موجود نیست |
| Preview/Staging | ندارد | طبق تأیید کاربر، فقط Production در دسترس تیم است |
| Production change approval | صادر نشده | طبق #13، هر تغییر نیازمند مجوز صریح و دامنه/زمان/rollback مشخص است |

## قواعد اعتبار یافته
- یافته باید URL، زمان، ابزار/نسخه، شاهد خام، شدت، علت ریشه‌ای یا فرضیه برچسب‌خورده، و وضعیت داشته باشد.
- false positiveها با دلیل حذف یا به حالت نیازمند بررسی منتقل شوند.
- نتیجه baseline سه URL فقط برای همان snapshot معتبر است و جایگزین crawl 500 URL نیست.
- خطای ابزار مرور، اثبات 404/Down بودن سایت نیست.
- هیچ تست اجرا‌نشده PASS نمی‌شود.
- اسکن Production فقط read-only و در دامنه مجاز است؛ تغییر سایت ممنوع بدون مجوز.

## معیارهای پذیرش
- [ ] اجرای واقعی RAJ Intelligence 1.4 با ثبت نسخه/زمان/تنظیمات/coverage و خروجی خام.
- [ ] جدول یافته‌ها با ID، URL، شاهد، شدت، علت، وضعیت و اقدام پیشنهادی.
- [ ] تطبیق با backlog موجود و حذف تکراری‌ها.
- [ ] کنترل مکمل موارد خارج از توان ابزار.
- [ ] اصلاح‌های مجاز در محیط ایزوله با Diff، backup، test و rollback.
- [ ] ممیزی مجدد روز ۷ و گزارش مقایسه‌ای.

## ریسک‌ها
- اجرای crawl بدون کنترل نرخ می‌تواند فشار غیرضروری به هاست وارد کند؛ اجرای ابزار تا دریافت باینری و تأیید تنظیمات متوقف است.
- نبود Preview مانع تست امن تغییرات سایت می‌شود.
- ناقص بودن runtime بک‌آپ Blog Hub مانع بازسازی کامل محلی است.
- نبود خروجی خام RAJ Intelligence هر گونه شمارش یا رتبه‌بندی مشکلات را غیرقابل اتکا می‌کند.
