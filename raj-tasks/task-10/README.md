# Task 10 — عملیات مستمر فنی وبلاگ راژ

**مرجع اجرا:** [Issue #10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)  
**مرجع محتوایی Q-008:** [Issue #11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11)  
**مسئول اجرا:** @iemawant  
**آخرین به‌روزرسانی:** 2026-11-29

## هدف
تبدیل خط پایه Q-001 تا Q-003 و Blog Hub و چک‌لیست اولیه به یک عملیات مستمر: ممیزی دوره‌ای، قالب فنی تکرارپذیر، رجیستری مقالات، نقشه خودکارسازی و مسیر تحویل به مخزن عملیات فنی.

## وضعیت واقعی این مرحله
- [x] بازبینی مجدد Issue #10 و کامنت‌های آن
- [x] بررسی پیام خصوصی مدیریت به‌عنوان دامنه تکمیلی
- [x] بازخوانی اسناد Q-001 تا Q-003 و سوابق Issueهای #3 تا #6
- [x] ثبت گزارش ممیزی اسنادی و تلاش دسترسی زنده
- [x] ایجاد قالب فنی HTML خنثی با placeholderهای صریح و حفاظت noindex پیش‌نمایش
- [x] ایجاد دفتر مرکزی رجیستری مقالات و وضعیت‌ها
- [x] ایجاد نقشه خودکارسازی و مرز اتصال RAJ Intelligence
- [x] ایجاد چک‌لیست انتقال به مخزن عملیات فنی
- [x] ثبت محدودیت‌های دسترسی و ورودی‌های لازم
- [ ] اجرای ممیزی زنده Q-001 تا Q-003 و Blog Hub
- [ ] تطبیق قالب HTML با سورس واقعی و کامپوننت‌های Production راژ
- [ ] اجرای اتصال واقعی به RAJ Intelligence
- [ ] تکمیل شناسه و اطلاعات پنج مقاله قدیمی از فهرست رسمی Sprint 01
- [ ] دریافت و اجرای QA روی HTML/URL پیش‌نمایش Q-008
- [ ] انتقال بسته به مخزن اصلی عملیات فنی پس از تعیین مقصد و پذیرش
- [ ] انتشار/تغییر Production؛ فقط با مجوز صریح مدیریت

## فایل‌ها
- [requirements-and-findings.md](requirements-and-findings.md): دامنه، خط پایه و شکاف‌های ورودی
- [EXECUTION_LOG.md](EXECUTION_LOG.md): اقدامات و نتایج واقعی
- [deliverables/article-delivery-checklist.md](deliverables/article-delivery-checklist.md): چک‌لیست فنی
- [deliverables/article-template.html](deliverables/article-template.html): scaffold HTML قابل تکرار؛ نیازمند تطبیق با قالب واقعی سایت
- [operations/article-registry.md](operations/article-registry.md): دفتر مرکزی مقالات
- [deliverables/automation-opportunities.md](deliverables/automation-opportunities.md): ماتریس خودکارسازی و طرح اتصال RAJ Intelligence
- [evidence/README.md](evidence/README.md): ماتریس شواهد و وضعیت آزمون‌ها
- [evidence/baseline-re-audit-2026-11-29.md](evidence/baseline-re-audit-2026-11-29.md): ممیزی مجدد Q-001 تا Q-003 و Blog Hub
- [deliverables/operational-handoff-checklist.md](deliverables/operational-handoff-checklist.md): چک‌لیست انتقال به مخزن عملیات فنی
- [preview/q-008-preflight.html](preview/q-008-preflight.html): برگه QA مبتنی بر brief؛ نه مقاله نهایی

## محدودیت‌ها و مرز اختیار
- تمام تغییرات فقط در مسیر raj-tasks/task-10/ مخزن development انجام شده‌اند.
- صفحات rajtm.ir از محیط دسترسی فعلی قابل دریافت نبودند؛ این موضوع اثبات‌کننده 404 یا قطعی سایت نیست.
- فایل قالب HTML scaffold است و هنوز با سورس واقعی سایت، CSS، header/footer و قراردادهای تولیدی تطبیق داده نشده است.
- مخزن/endpoint/credential قابل انتساب به RAJ Intelligence در اتصال فعلی شناسایی نشد؛ اتصال اجرا نشده است.
- فهرست پنج مقاله قدیمی و مخزن raj-content-ops قابل دریافت نبودند؛ شناسه‌ها حدس زده نشده‌اند.
- هیچ تغییری در Production، sitemap، robots، canonical یا انتشار انجام نشده است.
- هیچ تستی که اجرا نشده Pass اعلام نمی‌شود.
- Issue پس از تحویل Review می‌شود؛ Done فقط با پذیرش صریح مدیریت.
