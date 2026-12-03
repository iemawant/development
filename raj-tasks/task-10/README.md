# Task 10 — عملیات مستمر فنی وبلاگ راژ

**مرجع اجرا:** [Issue #10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)  
**مرجع محتوایی Q-008:** [Issue #11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11)  
**مسئول اجرا:** @iemawant  
**آخرین به‌روزرسانی:** 2026-11-30

## وضعیت واقعی
- [x] خط پایه اسنادی Q-001 تا Q-003 و Blog Hub و چک‌لیست اولیه ثبت شد.
- [x] قالب HTML scaffold، رجیستری اولیه، نقشه اتوماسیون و handoff checklist ایجاد شد.
- [x] Review آرشیا: طراحی فرایند و مستندسازی اولیه پذیرفتنی است؛ اجرای عملی کامل نیست.
- [x] فهرست پنج مقاله قدیمی و ده موضوع Sprint 01 طبق کامنت مدیریت به رجیستری افزوده شد.
- [x] snapshot HTTP سه URL از Task 12 reuse شد؛ اسکن تکراری انجام نشد.
- [ ] ممیزی مرورگری Q-002/Q-003 و Hub و QA کامل Q-001.
- [ ] تطبیق قالب HTML با سورس واقعی سایت.
- [ ] دریافت و اجرای QA روی پیش‌نمایش Q-008.
- [ ] دریافت محتوا و ثبت نسخه/URL/QA ده موضوع جدید.
- [ ] انتقال به raj-web-ops/docs/blog-operations؛ خارج از محدوده مجاز مخزن development و نیازمند مجوز جداگانه.
- [ ] هرگونه انتشار Production؛ فقط با مجوز صریح مدیریت.

## فایل‌ها
- requirements-and-findings.md
- EXECUTION_LOG.md
- deliverables/article-delivery-checklist.md
- deliverables/article-template.html
- operations/article-registry.md
- deliverables/automation-opportunities.md
- evidence/README.md
- deliverables/operational-handoff-checklist.md

## محدودیت‌ها
- تمام تغییرات فقط در raj-tasks/task-10/ مخزن development هستند.
- ابزار مرور این اجرا نتوانست صفحات rajtm.ir را باز کند؛ این خطا HTTP 404 یا قطعی سایت را اثبات نمی‌کند.
- snapshot #12 مربوط به 2026-11-29 است و فقط HTTP 200، بدون redirect و self-canonical را برای Work، Blog Hub و Q-001 مستند می‌کند.
- قالب scaffold هنوز با CSS، header/footer و JS واقعی تطبیق داده نشده است.
- Q-008 متن نهایی، بازخوانی ثبت‌شده، تصاویر و Preview ندارد.
- مخزن raj-content-ops برای حساب اجرا قابل خواندن نیست؛ عنوان/URL موارد جدید جز Q-008 حدس زده نشده‌اند.
- هیچ تغییری در Production، sitemap، robots، canonical یا انتشار انجام نشده است.
- Done فقط با پذیرش صریح مدیریت.
