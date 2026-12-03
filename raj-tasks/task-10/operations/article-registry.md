# دفتر مرکزی عملیات فنی مقالات راژ

نسخه 1.1 — 2026-11-30  
مرجع: https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10

این دفتر مرجع وضعیت فنی هر مقاله است. مقدار نامعلوم با «نامشخص» ثبت می‌شود؛ خالی بودن خانه به معنی Pass نیست.

## وضعیت‌های مجاز
NOT_STARTED، WAITING_CONTENT، IN_QA، BLOCKED، CHANGES_REQUIRED، READY_FOR_REVIEW، ACCEPTED، PUBLISHED و POST_RELEASE_QA مطابق تعریف نسخه پیشین معتبرند.

## موجودی پایه
| ID | Issue مرجع | موضوع | مرجع محتوا | URL | وضعیت QA / مانع |
|---|---|---|---|---|---|
| Q-001 | #5/#6 | دلایل رشد نکردن کسب‌وکار | v1.1 | https://rajtm.ir/blog/business-growth-barriers.html | snapshot HTTP در #12 موجود؛ سایر QAها باز |
| Q-002 | #3 | توسعه و تحول کسب‌وکار | v1.1 | https://rajtm.ir/blog/business-development-transformation-signs.html | انتشار/HTML جاری تأیید نشده |
| Q-003 | #4 | جذب مشتری رقبا | v1.2 | https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html | انتشار/HTML جاری تأیید نشده |
| BLOG-HUB | مرجع مشترک | فهرست مقالات | نسخه Production نامشخص | https://rajtm.ir/blog.html | snapshot HTTP #12؛ runtime/pagination باز |
| Q-008 | #11 | برنامه هفت‌روزه برای فروش راکد | brief در #11 | نامشخص | WAITING_CONTENT؛ پیش‌نویس/بازخوانی/تصاویر/Preview موجود نیست |

## به‌روزرسانی موجودی Sprint 01 — 2026-11-30
منبع: کامنت بازبینی آرشیا در [Issue #10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10#issuecomment-7270591574). داده‌های ارائه‌شده به رجیستری افزوده شده‌اند؛ عنوان یا URL نامعلوم حدس زده نشده است.

### پنج مقاله قدیمی
| Content Issue | URL | شناسه رجیستری | وضعیت |
|---:|---|---|---|
| #14 | https://rajtm.ir/blog/business-website-type-guide.html | LEGACY-14 | NOT_STARTED |
| #15 | https://rajtm.ir/blog/logo-visual-identity-branding-difference.html | LEGACY-15 | NOT_STARTED |
| #16 | https://rajtm.ir/blog/website-customer-acquisition-conversion-guide.html | LEGACY-16 | NOT_STARTED |
| #17 | https://rajtm.ir/blog/business-process-automation-guide.html | LEGACY-17 | NOT_STARTED |
| #18 | https://rajtm.ir/blog/crm-what-is-when-business-needs-it.html | LEGACY-18 | NOT_STARTED |

### ده موضوع جدید
| Article ID | اولویت | Content Issue | عنوان/URL | وضعیت |
|---|---|---:|---|---|
| Q-008 | P1 | #4 | عنوان در raj-web-ops #11؛ URL نامشخص | WAITING_CONTENT |
| Q-051 | P1 | #5 | نامشخص | WAITING_CONTENT |
| Q-068 | P1 | #6 | نامشخص | WAITING_CONTENT |
| Q-088 | P1 | #7 | نامشخص | WAITING_CONTENT |
| Q-082 | P1 | #8 | نامشخص | WAITING_CONTENT |
| Q-097 | P1 | #9 | نامشخص | WAITING_CONTENT |
| Q-119 | P1 | #10 | نامشخص | WAITING_CONTENT |
| Q-138 | P2 | #11 | نامشخص | WAITING_CONTENT |
| Q-147 | P2 | #12 | نامشخص | WAITING_CONTENT |
| Q-025 | P2 | #13 | نامشخص | WAITING_CONTENT |

**محدودیت منبع:** آرشیا اعلام کرده دسترسی حساب اجرا به مخزن raj-content-ops برابر none است. شماره Content Issue و اولویت‌ها طبق کامنت مدیریت ثبت شده‌اند؛ محتوای آن Issueها قابل خواندن نیست. برای ۹ موضوع جدید، عنوان و URL نامعلوم باقی مانده است.

ردیف‌های LEGACY-04/05 نسخه 1.0 placeholderهای تاریخی بودند؛ برای حفظ سابقه حذف نشده‌اند. پنج مقاله قدیمی اکنون با شناسه‌های LEGACY-14 تا LEGACY-18 ثبت شده‌اند.

## فیلدهای لازم برای هر مقاله
Content owner/reviewer/approver، content version/source commit، Preview URL/captured at، Production URL/approval reference، template version، QA run ID، نتایج link/image/canonical/schema/Hub/mobile، open defects، technical acceptance، release approval و post-release QA.

## قاعده به‌روزرسانی
1. هر تغییر وضعیت با تاریخ و مسئول ثبت شود.
2. برای هر PASS، پیوند شاهد و روش آزمون اجباری است.
3. نتیجه‌های قبلی حذف نشوند؛ اصلاح نتیجه با تاریخ و دلیل ثبت شود.
4. PUBLISHED فقط با URL نهایی و مرجع مجوز مدیریت مجاز است.
5. منبع حقیقت محتوایی همچنان Issue/مخزن تحریریه است.
