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

## Canonical — تأیید شد
کاربر تأیید کرد هر دو صفحه محلی را از View Source بررسی کرده و canonicalها صحیح هستند. متن قبلی که به شکل لینک Markdown ارسال شده بود صرفاً اشتباه در کپی‌کردن بود و منعکس‌کننده HTML خام نبود.

| صفحه محلی | مقصد canonical تأییدشده |
|---|---|
| صفحه مقاله `/blog/why-smaller-competitors-get-more-customers.html` | `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html` |
| صفحه فهرست `/blog.php` | `https://rajtm.ir/blog.html` |

- در هر صفحه دقیقاً یک canonical وجود دارد.
- syntax خط canonical در سورس خام بررسی و توسط کاربر تأیید شده است.
- مقصد هر canonical، URL متناظر Production است.
- هیچ اصلاحی لازم تشخیص داده نشد و هیچ کدی تغییر نکرد.

## وضعیت
- [x] ثبت نسخه PHP CLI
- [x] lint چهار فایل PHP مشخص‌شده
- [x] تأیید وجود canonical یکتا در هر دو صفحه
- [x] تأیید syntax خام و مقصد canonical هر دو صفحه توسط کاربر
- [ ] بررسی HTML اولیه و رفتار بدون JavaScript
- [ ] تست پنل/Basic Auth/CSRF با حساب آزمایشی
- [ ] Known-good و checksum فایل‌های runtime
- [ ] restore آزمایشی روی کپی محلی جدا

هیچ فایلی در Production تغییر نکرده است.
