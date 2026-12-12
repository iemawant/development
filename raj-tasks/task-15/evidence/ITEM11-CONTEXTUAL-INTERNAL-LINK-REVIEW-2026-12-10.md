# Task 15 — Item 11: Contextual Internal-Link Implementation

**Updated:** 2026-12-12  
**Status:** COMPLETE for the approved local implementation and validation scope. Owner-confirmed local functional, responsive and keyboard acceptance has been received; screenshot and separate focus-indicator evidence limitations are disclosed. See the [final implementation and acceptance report](ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md).  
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

## 5. Owner-confirmed local acceptance — 2026-12-12

The owner reports that the 8 candidate files were applied in the local test environment and manually checked:

- All 8 source pages and all 18 contextual links work and lead to the correct destinations.
- Desktop and mobile rendering was reviewed across all 8 pages; all were reported to display correctly.
- Keyboard testing was performed and the correct destinations were activated.
- Screenshots and recordings were unavailable.
- A separate visual focus-indicator assessment was not supplied.
- The final acceptance message did not include an automated local HTTP report; the local results are therefore classified as owner-confirmed manual tests, not independent automated verification.

The local acceptance is accepted for the defined scope with these evidence limitations disclosed.

## 6. Rollback and change control

- Candidate files, source snapshots, diffs, hashes and apply mapping remain under `task15-item11/`.
- The former local backup was unavailable. The live-capture originals are not represented as a verified copy of the owner's former local baseline or a guaranteed rollback source.
- Arshia's written approval covers local experimental implementation only.
- No Production files, hosting settings, sitemap, robots, canonical, redirect or indexability controls were changed. No indexing request was submitted.
- Production deployment remains excluded and requires separate explicit authorization.

## 7. Deliverable and final disposition

**Item 11 is COMPLETE** for the approved local implementation and validation scope.

Acceptance evidence:
- Static candidate verification: 18/18 relationships; 8/8 title and H1 preservation.
- Fresh live destination preflight: 12/12 PASS.
- Owner-confirmed local functional testing: 8/8 pages and 18/18 contextual destinations PASS.
- Owner-confirmed desktop/mobile review: all 8 pages PASS.
- Owner-confirmed keyboard operation and destination activation: PASS.

The screenshot and separate focus-indicator limitations are disclosed. No independent screenshot review or automated local HTTP result is claimed.

Full consolidated report: [ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md](ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md).

**Next active item:** Item 12 — comparable full RAJ Intelligence re-audit. Task #15 remains OPEN / IN PROGRESS; this disposition closes Item 11 only.
