# Task 15 — Item 11: Contextual Internal-Link Implementation

**Updated:** 2026-12-12  
**Status:** IN PROGRESS — candidate patch and static checks prepared; fresh live destination preflight passed 12/12, while owner-side isolated-local source/relationship HTTP, responsive visual and keyboard acceptance remain outstanding.  
**Authorization:** Arshia's written approval permits experimental local implementation of all 18 relationships only. Production deployment is expressly excluded and requires separate final authorization.

## 1. Scope and source of truth

Implementation follows [the approved recommendation map](CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md): 18 directed relationships across 8 source pages and 12 unique destinations. The map is the source of truth for scope and editorial intent.

The owner-run enriched live capture was received as `Task15-Item11-Enriched-20261210-192305.zip`, audit timestamp `2026-12-10T19:23:21.9710035+03:30`. It contains raw HTML for all 8 source pages and response metadata for all 12 destinations. This live capture is not the user's former local backup and is not hash evidence for the current XAMPP files.

## 2. Live destination preflight

- 12/12 unique destinations returned HTTP 200.
- 12/12 final URLs equal the requested URL (zero redirects).
- 12/12 canonical URLs matched the final URL.
- All 12 were served as `text/html` with UTF-8 detected.
- 11/12 explicitly contained `meta name=robots` = `index, follow`; `/packages.html` had no robots meta value. No `X-Robots-Tag` value was returned for any destination. An absent robots meta is not a noindex directive.
- This 2026-12-10 capture is retained as historical evidence, not the latest live recheck.

### Fresh owner-run live recheck — 2026-12-12

- Reviewed the owner-uploaded CSV and TXT outputs from `Task15-Item11-Live-HTTP-Check`, run at 2026-12-12 11:01:34 +03:30.
- **12/12 PASS:** every destination returned HTTP 200, zero redirects, final URL equal to requested URL, and canonical equal to final URL; zero script errors.
- Raw evidence: [fresh live HTTP recheck report](ITEM11-LIVE-HTTP-RECHECK-2026-12-12.md), [CSV](../task15-item11/Task15-Item11-Live-HTTP-Check/Task15-Item11-Live-HTTP-Results-20261212-110134.csv), [TXT](../task15-item11/Task15-Item11-Live-HTTP-Check/Task15-Item11-Live-HTTP-Summary-20261212-110134.txt).
- This run validates destination availability/canonical behavior only. The script did not report robots directives and does not prove indexation, local source-page link resolution, rendered layout or keyboard behavior.

## 3. Final relationship map

| ID | Source → destination | Final contextual anchor | Placement |
|---|---|---|---|
| R01 | `/cafe-restaurant.html` → `/case-studies/raika.html` | مطالعه موردی منوی دیجیتال کافه رایکا | زیر توضیح پروژه کافه رایکا |
| R02 | `/cafe-restaurant.html` → `/case-studies/hamisa.html` | مطالعه موردی وب‌سایت چندبخشی و هویت بصری باغ همیسا | زیر توضیح پروژه باغ همیسا |
| R03 | `/services.html` → `/case-studies/rafting-parsi.html` | نمونه اجرای وب‌سایت برای کسب‌وکار گردشگری | پاراگراف معرفی حضور دیجیتال |
| R04 | `/blog/business-growth-barriers.html` → `/blog/business-development-transformation-signs.html` | راهنمای تشخیص نیاز به توسعه و تحول کسب‌وکار | جمع‌بندی موانع رشد |
| R05 | `/blog/business-growth-barriers.html` → `/blog/why-smaller-competitors-get-more-customers.html` | راهنمای علت جذب مشتری بیشتر توسط رقبای کوچک‌تر | بررسی مسیر مشتری |
| R06 | `/blog/business-development-transformation-signs.html` → `/blog/business-growth-barriers.html` | راهنمای موانع رشد کسب‌وکارهای باکیفیت | بخش تفاوت رشد فروش و سود |
| R07 | `/blog/business-development-transformation-signs.html` → `/blog/why-smaller-competitors-get-more-customers.html` | راهنمای جذب مشتری در مقایسه با رقبای کوچک‌تر | بخش فروش و جذب مشتری |
| R08 | `/blog/why-smaller-competitors-get-more-customers.html` → `/blog/business-growth-barriers.html` | مقاله چرا بعضی کسب‌وکارها با وجود کیفیت خوب رشد نمی‌کنند | جمع‌بندی مقاله |
| R09 | `/blog/why-smaller-competitors-get-more-customers.html` → `/blog/business-development-transformation-signs.html` | راهنمای توسعه و تحول کسب‌وکار | اقدام بعدی مقاله |
| R10 | `/blog/hazine-tarahi-site.html` → `/services.html` | خدمات طراحی و توسعه راژ | بخش قیمت‌های راژ |
| R11 | `/blog/hazine-tarahi-site.html` → `/packages.html` | بسته‌های همکاری راژ | CTA «قدم بعدی»؛ یک لینک توصیفی حفظ شد و لینک بدنه مجاورِ تکراری به متن ساده تبدیل شد |
| R12 | `/blog/hazine-tarahi-site.html` → `/blog/business-website-type-guide.html` | راهنمای انواع وب‌سایت برای کسب‌وکارها | بخش تعداد و نوع صفحه‌ها |
| R13 | `/blog/menu-online-ya-site-cafe.html` → `/cafe-restaurant.html` | صفحه خدمات کافه و رستوران راژ | بخش نیاز کافه به سایت |
| R14 | `/blog/menu-online-ya-site-cafe.html` → `/case-studies/raika.html` | مطالعه موردی کافه رایکا | بخش نمونه‌های راژ |
| R15 | `/blog/menu-online-ya-site-cafe.html` → `/blog/hazine-tarahi-site.html` | راهنمای هزینه طراحی سایت برای کسب‌وکار کوچک | جمع‌بندی انتخاب منو یا سایت |
| R16 | `/blog/sabt-kasbokar-google-map-neshan-balad.html` → `/services.html` | خدمات راژ | بخش نقش سایت در حضور محلی |
| R17 | `/blog/sabt-kasbokar-google-map-neshan-balad.html` → `/blog/website-customer-acquisition-conversion-guide.html` | راهنمای جذب و تبدیل مشتری از طریق وب‌سایت | بخش نقش سایت در حضور محلی |
| R18 | `/blog/sabt-kasbokar-google-map-neshan-balad.html` → `/blog/business-growth-barriers.html` | راهنمای موانع رشد کسب‌وکار | CTA قدم بعدی |

## 4. Implementation and static validation

- 17 contextual links were added to the 8 source HTML files.
- R11 already existed in the body. One descriptive contextual link was retained; the adjacent generic duplicate body anchor was changed to plain text. Navigation links were not counted as contextual links.
- Candidate HTML now contains exactly one contextual body anchor for each of the 18 approved relationships.
- All anchors are ordinary `<a href>` links with descriptive Persian text; no `target=_blank` was added.
- The distinction between executed projects (Raika, Hamisa, Rafting Parsi) and conceptual showcases (Nova Pet, Takapo, Pari Gold) is preserved.
- Static relationship test: **18/18 PASS** (one contextual paragraph anchor per relationship).
- Source structure: **8/8 PASS** for title and H1-count preservation.
- Per-file SHA-256 and unified diffs are included in the local staging package.
- The eight candidate HTML files are committed under [candidate-patch](../task15-item11/candidate-patch/) with static verification and an apply map. They remain isolated candidate artifacts and have not been copied into the site's Production tree.

## 5. Local acceptance still required

The candidate was reconstructed from the live HTML capture because the previous local backup is unavailable. It is not safe to claim acceptance in the owner's local browser environment yet.

Owner-side acceptance:
1. Keep a separate backup of the current isolated local site.
2. Copy the contents of `patched-site-root/` into the corresponding paths in the isolated local site only.
3. Run `verify-item11-local.ps1` against the local base URL; require 18/18 relationships and 12/12 destinations to pass.
4. Open all eight pages at desktop and mobile widths; verify link placement, wrapping, no clipping/overflow and no disruption to page content.
5. Keyboard-test tab order, visible focus and Enter activation for the added links.
6. Save screenshots and local CSV test reports under Task 15 evidence and return them for final review.

The current execution environment has no installed Playwright browser binary and no Windows PowerShell runtime. Therefore rendered desktop/mobile checks, keyboard interaction, and Windows PowerShell parser/runtime validation are not claimed as PASS.

## 6. Rollback and change control

- The local package contains original live-capture snapshots, candidate copies, per-file diffs and SHA-256 hashes.
- Rollback in the isolated local environment: restore the owner's own pre-patch local files. Use the package's `original-site-root/` only if the owner confirms the live capture is the intended baseline for that local environment.
- No Production file, hosting setting, sitemap, robots, redirect or indexability directive was modified.
- Production deployment remains explicitly unauthorized.

## 7. Deliverable and disposition

The owner received `Task15-Item11-Local-Staging-Patch.zip`, containing original and patched HTML, diffs, destination preflight, relationship tests, file hashes, a PowerShell local verification script and rollback instructions.

**Item 11 remains IN PROGRESS.** The candidate implementation and static evidence are prepared, but local HTTP/rendered desktop-mobile/keyboard acceptance must be returned and reviewed before the item is complete. No Issue #15 completion comment is posted before that gate passes.
