# بررسی PHP و Canonical محلی — 2026-12-01

## محیط
کاربر خروجی دستورات را از PowerShell در مسیر `C:\xampp\htdocs\rajtm` ارائه کرده است.

- PHP CLI: **8.2.12**
- PHP executable: `C:\xampp\php\php.exe`

## نتایج php -l
کاربر دستور lint را برای `blog.php` و فایل‌های PHP مستقیم داخل `blogmaker` اجرا کرد. هر چهار فایل بدون خطای syntax گزارش شدند:

| فایل | نتیجه |
|---|---|
| `blog.php` | No syntax errors detected |
| `blogmaker/delete-post.php` | No syntax errors detected |
| `blogmaker/index.php` | No syntax errors detected |
| `blogmaker/save-post.php` | No syntax errors detected |

**محدودیت:** این lint فقط همین چهار فایل را پوشش می‌دهد؛ ادعای lint تمام فایل‌های PHP احتمالی در کل بک‌آپ نیست. خروجی توسط کاربر اجرا و گزارش شده است.

## Canonical
کاربر گزارش کرد در هر یک از دو صفحه بررسی‌شده، یک canonical وجود داشته است.

**محدودیت:** مقدار `href` و تطبیق آن با URL نهایی صفحه هنوز ثبت/تأیید نشده است. بنابراین فقط یکتایی ظاهری canonical در دو صفحه ثبت می‌شود، نه صحت مقصد یا self-referential بودن آن‌ها.

## وضعیت
- [x] ثبت نسخه PHP CLI
- [x] lint چهار فایل PHP مشخص‌شده
- [x] گزارش یک canonical در هر یک از دو صفحه بررسی‌شده
- [ ] ثبت URL دقیق `href` canonical صفحه فهرست
- [ ] ثبت URL دقیق `href` canonical مقاله و مقایسه با URL نهایی
- [ ] بررسی HTML اولیه و رفتار بدون JavaScript
- [ ] تست پنل/Basic Auth/CSRF با حساب آزمایشی
- [ ] Known-good و checksum فایل‌های runtime
- [ ] restore آزمایشی روی کپی محلی جدا

هیچ فایلی در Production تغییر نکرده است.
