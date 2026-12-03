# نیازمندی‌ها و یافته‌های Task 10

**آخرین بازبینی:** 2026-11-30  
**Issue اجرا:** [#10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)  
**Issue محتوایی Q-008:** [#11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11)

## 1. دامنه و تصمیم‌ها
- عملیات فنی مستمر برای مقالات وبلاگ و Blog Hub.
- ممیزی Q-001 تا Q-003 و Hub، قالب استاندارد، رجیستری، اتوماسیون و QA محتوای جدید.
- Review آرشیا در 2026-11-30: طراحی فرایند و مستندسازی اولیه پذیرفتنی است؛ اجرای عملی هنوز کامل نیست.
- #12 خط پایه محدود سه URL را فراهم کرده و #15 مرجع ممیزی گسترده است؛ اسکن تکراری انجام نشود.
- پنج مقاله قدیمی و ده موضوع جدید طبق کامنت آرشیا به رجیستری افزوده شدند؛ جزئیات در operations/article-registry.md است.
- مقصد handoff پیشنهادی مدیریت raj-web-ops/docs/blog-operations/ است؛ این اجرا فقط در development/raj-tasks تغییر می‌دهد.

## 2. خط پایه و محدودیت شواهد
- Q-001: https://rajtm.ir/blog/business-growth-barriers.html
- Q-002: https://rajtm.ir/blog/business-development-transformation-signs.html
- Q-003: https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html
- Blog Hub: https://rajtm.ir/blog.html
- [شاهد Task 12](https://github.com/iemawant/development/tree/task-12-infrastructure-baseline/raj-tasks/task-12/evidence) برای Work، Hub و Q-001 در 2026-11-29 HTTP 200، بدون redirect و یک self-canonical ثبت می‌کند. این snapshot فقط همان سه کنترل را پوشش می‌دهد.
- ابزار مرور این اجرا نتوانست صفحات rajtm.ir را باز کند؛ بنابراین هیچ وضعیت HTTP جاری یا آزمون HTML/DOM/mobile جدیدی ادعا نمی‌شود.

## 3. Q-008
Issue #11 عنوان، مخاطب، طرح هفت‌روزه، نویسنده کیانا، بازبین پرنیا، کنترل فنی حسین و پذیرش آرشیا را مشخص می‌کند. اما متن کامل پیش‌نویس، بازخوانی ثبت‌شده، تصاویر نهایی و URL/HTML Preview ارائه نشده‌اند. بنابراین QA لینک، تصویر، metadata، canonical، Schema، کارت Hub و pagination اجرا نشده است؛ وضعیت WAITING_CONTENT/BLOCKED باقی می‌ماند.

## 4. موجودی Sprint 01
فهرست پنج مقاله قدیمی و ده موضوع جدید در رجیستری ثبت شده است. شماره Content Issue و URLهای پنج قدیمی از کامنت آرشیا هستند؛ حساب اجرا به مخزن raj-content-ops دسترسی ندارد. برای ۹ موضوع جدید، عنوان/URL از منبع در دسترس نیست و نامشخص ثبت شده است.

## 5. معیارهای پذیرش
- [x] چک‌لیست و قالب scaffold اولیه وجود دارد.
- [x] رجیستری اولیه و موجودی Sprint 01 ثبت شد.
- [x] نقشه اتوماسیون و مرز انسانی/مدیریتی ثبت شد.
- [x] snapshot محدود HTTP از #12 reuse شد.
- [ ] ممیزی واقعی HTML/DOM/لینک/تصویر/موبایل Q-001 تا Q-003 و Hub تکمیل شود.
- [ ] Q-008 و ده موضوع دیگر پس از تحویل محتوا وارد QA شوند.
- [ ] قالب با سورس واقعی سایت و header/footer/CSS/JS تطبیق یابد.
- [ ] بسته handoff پس از Review در مقصد مجاز تحویل شود.

## 6. مرز اختیار
هیچ تغییر Production، انتشار، تغییر canonical/robots/sitemap یا درخواست index انجام نشده است. انتشار فقط با مجوز صریح مدیریت.
