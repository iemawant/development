# نیازمندی‌ها و یافته‌ها — Task 12

**تاریخ:** 2026-11-30  
**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مراجع:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) · [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)

## 1. دامنه و مراجع
- ثبت خط پایه HTTP، redirect، canonical و headers برای Work، Blog Hub و Q-001.
- بررسی runtime Blog Hub و وابستگی‌های PHP/JSON/CSS/JS در محیط ایزوله.
- مستندسازی backup/rollback؛ restore آزمایشی فقط روی نسخه محلی جدا.
- اصلاح محدود فقط با ایراد اثبات‌شده، Diff، Known-good و تست.
- #15 مرجع ممیزی مادر است؛ این Task اسکن گسترده را تکرار نمی‌کند.
- #13 مرجع تصمیم و مجوز هر تغییر Production است.

## 2. یافته‌های HTTP زنده
خروجی PowerShell کاربر در 2026-11-29 ثبت کرده است:
- Work، Blog Hub و Q-001 هر سه HTTP 200 بوده‌اند.
- هر سه redirect count صفر و final URL برابر URL درخواست‌شده داشته‌اند.
- هر HTML دقیقاً یک canonical self-referential داشته است.
- headers و SHA-256 در [live-http-capture.md](evidence/live-http-capture.md) آمده‌اند.
این داده snapshot همان زمان است و به معنی ممیزی کامل سایت نیست.

## 3. ZIP اختصاصی Blog Hub
[blog-hub.zip](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) با اندازه 111,782 بایت و Git blob SHA `876fd843c13a4668f9dc3169dc88ba360e8e5a3d` دریافت و استخراج تحلیلی شد:
- 21 ورودی: 18 فایل و 3 پوشه.
- شامل `blog.php`، `blog.html`، `blogmaker/posts.json`، پنل `index.php`، handlerهای `save-post.php` و `delete-post.php`، .htaccess و 11 مقاله HTML.
- `posts.json` معتبر parse شد و 11 رکورد دارد؛ هر رکورد به فایل HTML متناظر در ZIP اشاره می‌کند.
- بنابراین مانع قبلیِ نبودن `posts.json` در ZIP زیرمجموعه 113 ورودی، برای این ZIP اختصاصی جدید برقرار نیست.
- جزئیات و بررسی ایستای امنیتی در [blog-hub-archive-review-2026-11-30.md](evidence/blog-hub-archive-review-2026-11-30.md) آمده است.

## 4. وابستگی‌ها و موارد نیازمند تأیید
- دارایی‌های مشترک خارج از ZIP هستند: `/assets/img/raj-mark.png`، `/assets/fonts/vazirmatn-arabic.woff2`، `/assets/css/style.css`، `/assets/css/raj-contact-dock.css`، `/assets/js/raj-contact-dock.js` و `/assets/js/main.js`.
- PHP پنل مدیریت به متغیرهای Apache Basic Auth یعنی `AUTH_TYPE=Basic` و `REMOTE_USER=rajblog` متکی است. .htaccess داخل ZIP فقط دسترسی به `posts.json` را مسدود می‌کند؛ تنظیم احراز هویت والد/هاست در ZIP نیست و باید از مدیر هاست تأیید شود.
- اسکن الگوهای محدود credential مقدار آشکار password/API key/private key پیدا نکرد؛ این بررسی، secret scanner تخصصی نیست.
- اجرای PHP و تست runtime هنوز انجام نشده است.
- بک‌آپ کامل Git LFS به‌طور مستقل استخراج و تأیید نشده است؛ ZIP اختصاصی Blog Hub به‌تنهایی سلامت کل بک‌آپ را اثبات نمی‌کند.

## 5. ریسک‌ها و بررسی‌های لازم
1. سه fetch_failed گزارش RAJ Intelligence، از جمله مقاله `why-smaller-competitors-get-more-customers.html`، با وجود موجود بودن HTML در ZIP؛ نیازمند بررسی HTTP مستقل.
2. وابستگی‌های CSS/JS/font/image باید از منبع Known-good فراهم شوند تا بازسازی بصری معتبر باشد.
3. تنظیم Basic Auth باید در parent .htaccess یا تنظیمات Apache/DirectAdmin تأیید شود؛ هیچ password یا hash ارسال/ثبت نشود.
4. مسیر delete ابتدا JSON را ذخیره و سپس HTML را حذف می‌کند؛ شکست unlink می‌تواند فایل HTML یتیم باقی بگذارد. این مورد در تست محلی پوشش داده شود.
5. نبود Preview/Staging، تست تغییرات روی Production را ناموجه می‌کند؛ هیچ Production change مجاز نیست.

## 6. وضعیت معیارها
- [x] خط پایه سه URL با شاهد کاربر ثبت شد.
- [x] ZIP اختصاصی Blog Hub دریافت و فهرست شد.
- [x] posts.json parse و 11 رکورد با فایل‌های مقاله تطبیق داده شد.
- [x] بررسی ایستای محدود PHP و secret-pattern scan انجام شد.
- [ ] تأیید parent Basic Auth و تهیه shared assets.
- [ ] اجرای محلی PHP و تست read-only صفحات/پنل.
- [ ] تست cards, links, canonical, JS on/off و pagination.
- [ ] ثبت Known-good و در صورت نیاز restore آزمایشی محلی.
- [ ] تصمیم پذیرش نهایی در #13.

## 7. شروط توقف
- فایل/مسیر حساس یا secret شناسایی شود.
- احراز هویت پنل مدیریت در هاست تأیید نشود.
- assetهای لازم یا نسخه PHP سازگار مشخص نباشد.
- Known-good یا مجوز تغییر نامشخص باشد.
- هر اقدام مستلزم تغییر Production باشد و مجوز صریح نداشته باشد.
