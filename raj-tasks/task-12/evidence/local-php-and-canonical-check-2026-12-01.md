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
کاربر ابتدا گزارش کرد در هر یک از دو صفحه محلی یک canonical وجود دارد و سپس مقصدهای زیر را ارائه کرد:

| صفحه محلی | مقصد canonical گزارش‌شده |
|---|---|
| صفحه مقاله `/blog/why-smaller-competitors-get-more-customers.html` | `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html` |
| صفحه فهرست `/blog.php` | `https://rajtm.ir/blog.html` |

این مقصدها به URLهای Production متناظر اشاره می‌کنند؛ بنابراین از نظر انتخاب مقصد، برای نسخه محلی منطقی‌اند و نسخه محلی را به‌عنوان URL مستقل canonical نمی‌کنند.

**محدودیت مهم:** متن ارسالی کاربر در چت به شکل لینک Markdown نمایش داده شده بود. مقصد URLها ثبت شده، اما برای تأیید syntax دقیق attribute در HTML خام (این‌که مقدار `href` فقط URL باشد و براکت/پرانتز Markdown داخل آن نباشد) باید خط canonical از View Source خام بررسی شود. همچنین هنوز پاسخ HTTP و URL نهایی هر دو مقصد Production در همین نوبت دوباره بررسی نشده است.

## وضعیت
- [x] ثبت نسخه PHP CLI
- [x] lint چهار فایل PHP مشخص‌شده
- [x] ثبت مقصد URL canonical مقاله و صفحه فهرست، بر اساس گزارش کاربر
- [ ] تأیید syntax دقیق attribute در HTML خام از View Source
- [ ] بررسی HTML اولیه و رفتار بدون JavaScript
- [ ] تست پنل/Basic Auth/CSRF با حساب آزمایشی
- [ ] Known-good و checksum فایل‌های runtime
- [ ] restore آزمایشی روی کپی محلی جدا

هیچ فایلی در Production تغییر نکرده است.
