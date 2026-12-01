# Evidence Index — Task 12

## مراجع
| مرجع | کاربرد |
|---|---|
| [Issue #12](https://github.com/arshiayazadani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل Task |
| [Issue #13](https://github.com/arshiayazadni2020-cmd/raj-web-ops/issues/13) | معیار پذیرش و تصمیم استقرار |
| [Issue #15](https://github.com/arshiayazadni2020-cmd/raj-web-ops/issues/15) | ممیزی مادر |
| [RAJ Intelligence 7.0](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json) | گزارش crawl |
| [ZIP Blog Hub](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) | سورس Blog Hub و 11 مقاله |

## شواهد
| فایل | محتوا | محدودیت |
|---|---|---|
| [live-http-capture.md](live-http-capture.md) | HTTP، redirect، canonical و headers سه صفحه زنده | snapshot مورخ 2026-11-29 |
| [backup-subset-inventory.md](backup-subset-inventory.md) | بررسی ZIP زیرمجموعه قدیمی | فقط همان زیرمجموعه |
| [blog-hub-archive-review-2026-11-30.md](blog-hub-archive-review-2026-11-30.md) | بررسی ZIP اختصاصی و 11 پست | static review |
| [local-blog-hub-smoke-test-2026-12-01.md](local-blog-hub-smoke-test-2026-12-01.md) | فهرست، مقاله، Pagination و تصاویر | تأیید دستی کاربر |
| [local-php-and-canonical-check-2026-12-01.md](local-php-and-canonical-check-2026-12-01.md) | PHP 8.2.12، lint چهار فایل و canonical | تأیید دستی کاربر |
| [local-js-disabled-test-2026-12-01.md](local-js-disabled-test-2026-12-01.md) | HTML، فهرست و محتوای مقاله بدون JS | تأیید دستی کاربر؛ Pagination به JS وابسته است |
| [backup-and-rollback.md](../deliverables/backup-and-rollback.md) | رویه backup/rollback | restore هنوز انجام نشده |
| [review-followup-2026-11-30.md](review-followup-2026-11-30.md) | تصمیم مرحله‌ای آرشیا | مجوز Production نیست |

## موارد باز
- [ ] ثبت Known-good و checksum فایل‌های runtime
- [ ] تست پنل و CSRF فقط با حساب آزمایشی
- [ ] آزمون سناریوی شکست حذف HTML و یکپارچگی JSON
- [ ] restore آزمایشی روی کپی محلی جدا
- [ ] Review نهایی آرشیا

## اعتبار شواهد
تست‌های PHP lint، canonical، smoke test و JS-off از گزارش مستقیم کاربر ثبت شده‌اند؛ دستیار آن‌ها را مستقلاً اجرا نکرده است. هیچ Production change یا restore انجام نشده است.
