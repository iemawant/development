# A03 — Local synthetic receiver test kit

این بسته یک **صف آزمایشی محلی** می‌سازد؛ سرویس ایمیل واقعی نیست و تحویل به مسئول پاسخ‌گویی را اثبات نمی‌کند.

## فایل‌ها
- `contact-test.html`: کپی آرشیوی فرم با action موقت `/send-contact-test.php` و شناسه تست.
- `send-contact-test.php`: فقط روی loopback/localhost/rajtm-local.test و فقط با POST مجاز است.
- صف در `sys_get_temp_dir()/raj-task18-contact-test-queue.jsonl` ذخیره می‌شود؛ فقط request ID، package، timestamp و status ثبت می‌شود، نه نام/راه تماس/متن پیام.

## نصب فقط در کپی محلی ایزوله
1. از سایت محلی یک کپی مستقل و قابل بازگشت بساز؛ فایل‌ها را در ریشه همان کپی قرار بده.
2. مطمئن شو vhost فقط به loopback اشاره می‌کند؛ فایل‌ها را روی Production یا هاست عمومی قرار نده.
3. فرم را فقط با داده ساختگی زیر تست کن:
   - Name: `RAJ QA TEST`
   - Contact: `qa+task18@example.invalid`
   - Message: `SYNTHETIC TEST ONLY — no real customer data`
   - Consent: checked
   - Package: یکی از مقادیر مجاز یا خالی
4. پاسخ موفق باید HTTP 200 و پیام ثبت در صف محلی بدهد. سپس صف را فقط از روی request ID بررسی کن؛ اطلاعات تماس در صف ذخیره نمی‌شود.
5. برای تست duplicate، همان POST و همان `qa_request_id` را دوباره بفرست؛ پاسخ مورد انتظار 409 است و تعداد رکوردهای همان ID باید یک بماند.
6. برای اعتبارسنجی، هر بار یک فیلد لازم را خالی/نامعتبر کن؛ پاسخ مورد انتظار 422 است.
7. برای network failure، endpoint را موقتاً از دسترس خارج یا درخواست را در DevTools مسدود کن؛ ثبت نشدن رکورد و پیام قابل فهم را بررسی کن.
8. با صفحه‌خوان، عنوان/پیام پاسخ را بررسی کن. پاسخ HTML دارای `role="status"` و `aria-live="polite"` است.

## داده ساختگی مجاز
- نام دقیق: `RAJ QA TEST`
- راه ارتباطی: `qa+task18@example.invalid`
- متن پیام باید با `SYNTHETIC TEST ONLY` شروع شود.
- consent باید فعال باشد.
- شناسه تست باید با `RAJ18-` شروع شود.

## محدودیت قطعی
- این Mock فقط دریافت در صف محلی را آزمایش می‌کند؛ ایمیل، اعلان، مسئول پاسخ، SMTP، و endpoint اصلی `send-contact.php` را نمی‌آزماید.
- هیچ‌یک از تست‌ها در این نوبت اجرا نشده‌اند؛ دسترسی اجرایی به XAMPP/Preview محلی کاربر وجود ندارد.
- پس از تست، صف `%TEMP%/raj-task18-contact-test-queue.jsonl` فقط در محیط محلی پاک شود.
- این فایل را هرگز روی Production قرار نده.
