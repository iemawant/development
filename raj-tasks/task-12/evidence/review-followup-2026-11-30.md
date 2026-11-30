# پیگیری Review و وابستگی Blog Hub — 2026-11-30

## تصمیم ثبت‌شده مدیریت
در [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716)، آرشیا پذیرش مرحله‌ای خط پایه و بررسی محدود بک‌آپ را بدون Patch فعلی تأیید کرد.

این تصمیم، تأیید کامل آرشیو LFS یا restore نیست و مجوز تغییر Production/انتشار محسوب نمی‌شود. Issue #12 تا تکمیل شواهد runtime و پذیرش نهایی باز می‌ماند.

## شواهد قابل reuse
[شاهد HTTP مورخ 2026-11-29](live-http-capture.md) برای Work، Blog Hub و Q-001:
- HTTP 200
- صفر redirect
- final URL برابر URL درخواست
- دقیقاً یک canonical خودارجاع

این snapshot جایگزین crawl گسترده #15 یا QA runtime نیست.

## اصلاح وضعیت وابستگی Blog Hub
در بررسی قبلی ZIP زیرمجموعه 113 ورودی، `blogmaker/posts.json` وجود نداشت؛ این blocker فقط درباره همان ZIP زیرمجموعه بود.

در 2026-11-30 کاربر ZIP اختصاصی جدید [blog-hub.zip](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) را در مخزن قرار داد. آرشیو جدید دریافت و استخراج تحلیلی شد و شامل:
- `blog.php` و `blog.html`
- `blogmaker/posts.json` با 11 رکورد مقاله
- `index.php`، `save-post.php`، `delete-post.php` و .htaccess
- 11 فایل HTML مقاله

بنابراین مانع نبودن `posts.json` برای این آرشیو جدید رفع شده است. جزئیات در [blog-hub-archive-review-2026-11-30.md](blog-hub-archive-review-2026-11-30.md) ثبت شده است.

## موانع باقی‌مانده برای بازسازی محلی
1. assetهای مشترک سایت در ZIP جدید نیستند: CSS، JS، فونت و تصویر لوگو با مسیرهای /assets ارجاع شده‌اند.
2. فایل .htaccess داخل blogmaker فقط posts.json را Deny می‌کند. پنل PHP به Basic Auth والد با `AUTH_TYPE=Basic` و `REMOTE_USER=rajblog` متکی است؛ تنظیم والد/هاست در ZIP موجود نیست و باید تأیید شود.
3. اجرای PHP، پنل مدیریت، pagination و مقایسه خروجی runtime هنوز انجام نشده است.
4. ریسک ترتیب حذف: delete ابتدا JSON را ذخیره و سپس فایل HTML را حذف می‌کند؛ شکست unlink می‌تواند فایل یتیم باقی بگذارد.

## اقدام بعدی
- فراهم‌کردن assetهای مشترک از منبع Known-good و تأیید تنظیم Basic Auth بدون افشای credential.
- اجرای محلی با نسخه PHP سازگار و read-only؛ بررسی HTML اولیه، کارت‌ها، لینک‌ها، canonical، JS و pagination.
- ثبت Known-good و نتیجه تست‌های تکرارپذیر.
- restore آزمایشی فقط روی نسخه محلی جدا، نه سایت اصلی.

هیچ فایل Production تغییر نکرده است. هیچ مجوزی برای تغییر Production صادر نشده است.
