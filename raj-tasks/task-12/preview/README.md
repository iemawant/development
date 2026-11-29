# Preview — Task 12

## وضعیت
کاربر این سه URL را به‌عنوان Preview صفحات هدف معرفی کرده است:

- Work: `https://rajtm.ir/work.html`
- Blog Hub: `https://rajtm.ir/blog.html`
- Q-001: `https://rajtm.ir/blog/business-growth-barriers.html`

با وجود دریافت URLها، واکشی هر سه از ابزار وب با `DisabledError` ناموفق بود؛ بنابراین فعلاً هیچ status، header، redirect یا HTML زنده‌ای ثبت نشده است. سورس Production نیز در آرشیو Git LFS قرار دارد که فقط pointer آن در دسترس قرار گرفت. این پوشه محل ثبت شواهد Preview و تست قبل/بعد است.

## چیزی که برای شروع تست لازم است
1. خروجی HTML خام و HAR/Network یا خروجی curl برای سه URL؛ ترجیحاً از مرورگر/شبکه کاربر.
2. دریافت بایت‌های واقعی آرشیو LFS و استخراج فایل‌های سورس سه صفحه یا قالب‌های مرتبط.
3. مرجع نسخه سالم و مجوز استفاده از محیط Preview.
4. URLهای Preview از سوی کاربر معرفی شده‌اند؛ نیاز به تأیید محتوای پاسخ دارند.

## چک‌لیست ثبت Preview
برای هر صفحه:
- URL ورودی و URL نهایی
- status هر hop و Location
- headers پاسخ
- canonicalهای HTML خام و DOM
- لینک‌های اصلی و status مقصدها
- Screenshot موبایل/دسکتاپ
- نسخه فایل/commit و زمان تست

## قبل/بعد
- Baseline واقعی هنوز ثبت نشده است.
- هیچ Diff در Preview اعمال نشده است.
- تست بعد از اصلاح انجام نشده است.
- هیچ فایل Production تغییر نکرده است.

پس از دریافت ورودی‌ها، شواهد قبل و بعد با تنظیمات یکسان ثبت و به #12 و #15 پیوند داده می‌شوند.
