# Evidence Index — Task 15

**آخرین بررسی:** 2026-11-30

## شواهد موجود
| ID | موضوع | منبع | وضعیت | محدودیت |
|---|---|---|---|---|
| INF-01 | baseline Work/Blog Hub/Q-001 | [Task 12 live HTTP capture](https://github.com/iemawant/development/blob/task-12-infrastructure-baseline/raj-tasks/task-12/evidence/live-http-capture.md) | PASS برای snapshot 2026-11-29 | سه URL محدود؛ نه crawl گسترده |
| INF-02 | تصمیم فنی/عدم Patch | [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716) | ثبت‌شده | پذیرش مرحله‌ای، نه پایان Task 12 یا مجوز Production |
| INF-03 | بررسی بک‌آپ زیرمجموعه | [Task 12 backup inventory](https://github.com/iemawant/development/blob/task-12-infrastructure-baseline/raj-tasks/task-12/evidence/backup-subset-inventory.md) | PASS برای ZIP زیرمجموعه | کل LFS و runtime Blog Hub تأیید نشده |
| RUN-01 | اجرای RAJ Intelligence 1.4 | خروجی برنامه محلی Windows | BLOCKED / NOT RUN | باینری در دسترس نیست و سیستم Windows کاربر از این محیط قابل کنترل نیست |
| WEB-01 | دسترسی مرورگری سه URL | تلاش بازکردن Work، Hub و Q-001 در 2026-11-30 | BLOCKED | ابزار صفحه را باز نکرد؛ HTTP status مشخص نیست |
| APP-01 | وابستگی Blog Hub | Task 12 backup inventory | BLOCKED | blogmaker/posts.json و runtime کامل در ZIP زیرمجموعه وجود ندارد |

## اجرای برنامه — قالب ثبت الزامی
پس از دریافت خروجی واقعی، این موارد ثبت شوند:
- نسخه برنامه و checksum فایل اجرایی، در صورت امکان و بدون انتشار فایل محرمانه
- تاریخ/ساعت شروع و پایان و timezone
- تنظیمات crawl، سقف URL، concurrency/rate limit و allowlist
- تعداد URLهای discovered/crawled/skipped/failed
- فایل خام خروجی و نسخه پالایش‌شده غیرحساس
- شناسه یافته، URL، نوع، شدت، شاهد، علت، وضعیت و پیشنهاد
- خطاهای ابزار و مواردی که به بررسی دستی نیاز دارند

## منع جعل شواهد
این پوشه فعلاً فقط مراجع baseline و blockers را ثبت می‌کند. هیچ screenshot، crawl report، HTTP status جاری یا یافته P0/P1/P2 ساختگی ثبت نشده است.
