# دفتر مرکزی عملیات فنی مقالات راژ

نسخه 1.0 — 2026-11-29  
مالک نگهداری: مسئول عملیات فنی وبلاگ  
مرجع: https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10

این دفتر مرجع وضعیت فنی هر مقاله است. هر ردیف باید به Issue تحریریه، نسخه محتوا، URL/Preview، گزارش آزمون و تصمیم پذیرش متصل شود. مقدار نامعلوم با «نامشخص» ثبت می‌شود؛ خالی بودن خانه به معنی Pass نیست.

## وضعیت‌های مجاز
- NOT_STARTED: هنوز وارد صف فنی نشده.
- WAITING_CONTENT: متن/دارایی/تأیید تحریریه نرسیده.
- IN_QA: ورودی فنی دریافت شده و آزمون در جریان است.
- BLOCKED: آزمون به ورودی یا مجوز مشخص وابسته است.
- CHANGES_REQUIRED: نقص واقعی ثبت شده و اصلاح لازم است.
- READY_FOR_REVIEW: آزمون‌های قابل اجرا با شاهد ثبت شده‌اند؛ بازبینی انسانی لازم است.
- ACCEPTED: پذیرش فنی/مدیریتی ثبت شده است.
- PUBLISHED: انتشار Production با مجوز صریح ثبت شده است.
- POST_RELEASE_QA: آزمون پس از انتشار در حال انجام است.

## موجودی اولیه
| ID | Issue مرجع | موضوع | مرجع محتوا | URL پیشنهادی/شناخته‌شده | وضعیت انتشار در این دفتر | وضعیت QA جاری | مانع/قدم بعد |
|---|---|---|---|---|---|---|---|
| Q-001 | [#5](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/5) و [#6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6) | دلایل رشد نکردن کسب‌وکار | [v1.1](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-001/article-v1.1.md) | https://rajtm.ir/blog/business-growth-barriers.html | گزارش انتشار/ممیزی قبلی در #6 وجود دارد؛ تست مجدد این دوره انجام نشده | BLOCKED برای ممیزی زنده | دسترسی به HTML/HTTP زنده و Blog Hub لازم است |
| Q-002 | [#3](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/3) | توسعه و تحول کسب‌وکار | [v1.1](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-002/article-v1.1.md) | https://rajtm.ir/blog/business-development-transformation-signs.html | URL پیشنهادی در راهنما؛ انتشار جاری مستقلاً تأیید نشده | BLOCKED برای ممیزی زنده | URL واقعی و HTML/HTTP زنده تأیید شود |
| Q-003 | [#4](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/4) | جذب مشتری رقبا | [v1.2](https://github.com/arshiayazdani2020-cmd/raj-web-ops/blob/main/releases/Q-003/article-v1.2.md) | https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html | URL پیشنهادی در راهنما؛ انتشار جاری مستقلاً تأیید نشده | BLOCKED برای ممیزی زنده | URL واقعی و HTML/HTTP زنده تأیید شود |
| BLOG-HUB | مرجع مشترک | فهرست مقالات | نسخه Production نامشخص | https://rajtm.ir/blog.html | صفحه مرجع زنده؛ وضعیت فعلی در این اجرا قابل دریافت نبود | BLOCKED برای ممیزی زنده | HTML اولیه، DOM و صفحه‌بندی لازم است |
| Q-008 | [#11](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/11) | برنامه هفت‌روزه برای فروش راکد | brief در #11؛ نسخه نهایی در دسترس نیست | نامشخص | انتشار تأیید نشده | WAITING_CONTENT | متن نهایی، تصاویر و URL/HTML Preview لازم است |
| LEGACY-04 | موجودی پنج مقاله قدیمی در کامنت #10 | شناسه/عنوان نامشخص | نامشخص | نامشخص | نامشخص | NOT_STARTED | فهرست رسمی Sprint 01 و شناسه‌ها لازم است |
| LEGACY-05 | موجودی پنج مقاله قدیمی در کامنت #10 | شناسه/عنوان نامشخص | نامشخص | نامشخص | نامشخص | NOT_STARTED | فهرست رسمی Sprint 01 و شناسه‌ها لازم است |

LEGACY-04/05 دو جایگاه موقت برای ثبت اختلاف «سه مقاله شناخته‌شده» با «پنج مقاله قدیمی» هستند؛ شناسه یا عنوان واقعی به آن‌ها نسبت داده نشده است.

## فیلدهای لازم برای هر مقاله
| فیلد | توضیح |
|---|---|
| Content owner / reviewer / approver | مسئول نگارش، بازبین و پذیرش محتوا |
| Content version + source commit | نسخه دقیق و مرجع تغییرناپذیر |
| Preview URL + captured at | URL پیش‌نمایش و زمان ثبت |
| Production URL + approval reference | فقط پس از مجوز و انتشار واقعی |
| Template version | نسخه قالب فنی |
| QA run ID | شناسه گزارش آزمون |
| Link/image/canonical/schema/Hub/mobile results | وضعیت و پیوند شواهد هر حوزه |
| Open defects | نقص، شدت، مسئول و موعد |
| Technical acceptance | نام/تاریخ/شاهد پذیرش |
| Release approval | مرجع مجوز مستقل مدیریت |
| Post-release QA | HTTP، robots، sitemap، canonical، OG و regression |

## قاعده به‌روزرسانی
1. هر تغییر وضعیت با تاریخ و مسئول ثبت شود.
2. برای هر PASS، پیوند شاهد و روش آزمون اجباری است.
3. نتیجه‌های قبلی حذف نشوند؛ اصلاح نتیجه با تاریخ و دلیل ثبت شود.
4. PUBLISHED فقط با URL نهایی و مرجع مجوز مدیریت مجاز است.
5. منبع حقیقت محتوایی همچنان Issue/مخزن تحریریه است.
