# Task 18 — Follow-up execution log — 2026-12-28

## Scope and management order
Current Issue #18 and manager comment #7875217589 were re-read. Issue #16 latest manager instruction #7875218262 was also read. Task 18 order remains A03, then A01/A02; UX after that if capacity. Task 16 specifically asks for a full Hamisa preview after Task 18 and warns against parallel edits to portfolio sources. No production changes, deploys, form POSTs to Production, host changes, or Issue comments were made.

## New source inspection and static evidence
- Current `main` recursive tree of `iemawant/development` inspected.
- `raj-tasks/task-18` contains prior reports; no current site source or verified Preview deployment is present there.
- No `raj-tasks/task-16` directory exists in this development repository. Task 16 remains an active issue in `raj-web-ops`; no files there were changed.
- A03: archived main-site contact HTML blob `6d3423dc0c7ac78b80ab26a4cd187b0d7dc20456` has `POST /send-contact.php`; source implementation still not found in accessible repository tree. The independent RAJ INDUSTRIAL endpoint remains out of scope.
- A04: all six archived case-study pages have `main#content`, exactly one H1, and no skip-link. Existing archived `packages.html`/`contact.html` use `<a class="skip-link" href="#content">پرش به محتوا</a>`. Six isolated candidate copies now include that link and `tabindex="-1"` on main.
- A05: four package CTAs are plain `/contact.html` links; no package query value is preserved. Contact form has no package field. Candidate copies now pass allow-listed `?package=<slug>` values and add an editable package selector.
- A02: archived WORK capture blob `9f7bd4035eb6e1dbbf85c662f20fb2e3070dc416` contains two gtag loader URLs, two config calls, two dataLayer initializations; same ID `G-MGMPC3VVZY`. A singleton acceptance specification was created; no Preview source patch.
- A08/A09: reused Task 15 B1 evidence, not recrawled. `CACHE-REPORT.csv` shows no explicit Cache-Control/ETag on BLOG_HUB sample; sampled home/services/work/article/case pages have weak ETags and conditional 304. `SECURITY-OBSERVATIONS.csv` reports HTTPS and mixed-content PASS, while HSTS/CSP/X-Content-Type-Options/Referrer-Policy are NOT OBSERVED in six sampled pages. B1 summary explicitly limits this to passive HTML/header evidence; no active security test.
- Task 15 C2 corrected retest (2026-12-24) is blog PHP runtime evidence, not a Lighthouse before/after comparison for A09.
- A06/A07: current route/source could not be independently verified in this environment; the 13-Dec findings remain historical. Owner decision for internship and current social landing source/physical QR are still required.

## Candidate artifacts created
See [05-preview-candidates](../05-preview-candidates/README.md).
- A03: localhost-only synthetic queue receiver candidate and test form copy. It stores only a request ID, package, timestamp and status; no name/contact/message. It is not a mail server and was not executed.
- A04: six case-study HTML copies with skip-link to existing `#content` and programmatically focusable main. These are isolated candidates, not applied source changes.
- A05: package CTA candidates carry `?package=<slug>`; contact candidate adds an editable package selector and reads only allow-listed query values. No PII is placed in URL. Backend persistence and browser test remain unverified.
- A02: singleton target specification; no Preview source patch.
- A01/A06/A07: owner/source/device blockers documented.

## 20-item status
See [06-20-item-status.csv](../06-20-item-status.csv) for the item-by-item ledger. No item requiring runtime/browser/owner action is falsely marked PASS.

## Not executed
- No local XAMPP/Preview runtime is available to this session; no PHP lint or browser test was run.
- No clean-browser consent/Network or DebugView test.
- No six-page Tab/Enter focus test.
- No four package journey tests or real contact backend persistence test.
- No mobile/desktop viewport test at 320/390/desktop.
- No physical QR scan.
- No current /internship/ or /social-landing/ HTTP retest; previous observations remain historical.
- No new Lighthouse paired run.
- No recurrence of 503 was available to trigger A10 retest.
- No issue comments were posted.

## Safety / rollback
All created files are additive candidate/evidence artifacts under `raj-tasks/task-18`. No archived source, live site, host configuration, DNS, Analytics property, privacy text, or deployment was modified. Candidate HTML/PHP must remain isolated from Production. Rollback is deletion of the additive candidate/evidence files only; no existing site source was overwritten.


## A03 — آزمون ایزوله گیرنده Mock
پس از ساخت گیرنده صف محلی، منطق آن در یک محیط موقت جداگانه با PHP CLI 8.4 بررسی شد:
- `php -l`: بدون خطای syntax.
- ارسال ساختگی: HTTP 200 و یک رکورد صف.
- تکرار همان request ID: HTTP 409؛ همچنان فقط یک رکورد برای شناسه.
- داده نامعتبر: HTTP 422.
- GET: HTTP 405.
- قطع ارتباط با سرور محلی: curl exit 7 / HTTP 000؛ صف تغییری نکرد.
- رکورد صف فقط request ID، package، timestamp و status داشت؛ داده تماس/پیام ذخیره نشد.
- پیام خطای UI در مرورگر/صفحه‌خوان اجرا نشد.

این تست به XAMPP محلی کاربر، Preview یا endpoint اصلی `send-contact.php` وصل نبود و ایمیل/اعلان/مسئول پاسخ را آزمایش نمی‌کند. بنابراین A03 همچنان برای تحویل واقعی در محیط تیمی BLOCKED است؛ زیرمجموعهٔ Mock PASS شده است.
