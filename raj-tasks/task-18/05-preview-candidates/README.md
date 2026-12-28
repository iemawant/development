# Task 18 — Candidate Preview Package

**هشدار دامنه:** تمام HTMLهای این پوشه کپیِ شواهد آرشیوی Task 15 هستند؛ نه Source جاری سایت و نه Preview تأییدشده. هیچ‌یک را روی Production آپلود نکنید.

## A03 — تست ساختگی محلی
- [برنامه تست](./A03/A03-TEST-PLAN.md)
- [گیرنده صف محلی PHP](./A03/send-contact-test.php)
- [کپی فرم برای تست](./A03/contact-test.html)

Receiver فقط درخواست loopback را می‌پذیرد، داده ساختگی را validate می‌کند و فقط شناسه تست، بسته، زمان و وضعیت را در صف محلی می‌نویسد. ایمیل یا پیام واقعی نمی‌فرستد. منطق receiver در PHP 8.4 محیط ایزوله آزموده شده؛ روی XAMPP کاربر یا Preview نصب/اجرا نشده است.

## A04 — شش کاندید میانبر پرش
- [رایکا](./A04/case-studies/raika.html)
- [همیسا](./A04/case-studies/hamisa.html)
- [رفتینگ پارسی](./A04/case-studies/rafting-parsi.html)
- [نوا پت](./A04/case-studies/nova-pet.html)
- [تکاپو](./A04/case-studies/takapo.html)
- [پری گلد](./A04/case-studies/pari-gold.html)

هر کاندید لینک skip به `#content` و `tabindex="-1"` روی main دارد. تست Tab/Enter و focus در مرورگر و هماهنگی با Task 16 هنوز لازم است.

## A05 — کاندید انتقال بسته به تماس
- [نسخه کاندید بسته‌ها](./A05/packages.html)
- [نسخه کاندید فرم تماس](./A05/contact.html)

چهار CTA شناسه مجاز بسته را در query string می‌فرستند؛ فرم یک select قابل ویرایش دارد و مقدار مجاز را از URL می‌خواند. هیچ داده شخصی در URL قرار نمی‌گیرد. ذخیره سمت سرور و تست مرورگر تأیید نشده است.

## سایر تصمیم‌ها/موانع
- [A01 تصمیم حریم خصوصی](./A01/OWNER-DECISION.md)
- [A02 مشخصات Analytics singleton](./A02/ANALYTICS-SINGLETON-PATCH.md)
- [A06 تصمیم مسیر کارآموزی](./A06/OWNER-DECISION.md)
- [A07 مانع Source و QR](./A07/SOCIAL-LANDING-BLOCKER.md)

این بسته کاندیدهای بازبینی است؛ هیچ Patch روی Source اصلی/Preview جاری اعمال نشده و هیچ تست Runtime در این نشست اجرا نشده است.
