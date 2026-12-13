# Task 15 — A1 Evidence Package

این پوشه خروجی مرحله A1 از سند `planing/eslahi.md` را نگهداری می‌کند.

## فایل‌ها
- [A1-VALIDATION-REPORT-2026-12-13.md](./A1-VALIDATION-REPORT-2026-12-13.md): گزارش روش، شواهد آرشیوی، محدودیت دسترسی، تصمیم‌ها و معیار پذیرش.
- [A1-FINDINGS-MATRIX.csv](./A1-FINDINGS-MATRIX.csv): ماتریس ردیف‌به‌ردیف ۷ finding، RI7-027 و چهار H1 missing گزارش‌شده.

## وضعیت فعلی
- ۴ Redirect و ۳ Missing Canonical: `BLOCKED` برای capture مستقل جاری.
- RI7-027 Ivan: `ACCEPTED_WITH_LIMITATION`؛ raw HTML دو H1 در دو SPA view دارد و تست route مالک یک H1 قابل مشاهده در هر route را گزارش کرده است.
- چهار H1 missing: `NOT_TESTED` تا استخراج URL/ID دقیق از export اصلی.
- هیچ Patch یا Production change انجام نشده است.
- هیچ کامنتی در Issue #15 ثبت نشده است.

## نکته مهم
خطای دسترسی شبکه از محیط این اجرا، اثبات Down بودن سایت نیست. وضعیت‌های تاریخی 301/200 و missing-canonical نباید به‌عنوان وضعیت جاری بازنویسی شوند. برای تکمیل A1، capture تازه باید از محیطی که به دامنه دسترسی دارد گرفته و همراه raw headers/HTML و timestamp به این پوشه افزوده شود.
