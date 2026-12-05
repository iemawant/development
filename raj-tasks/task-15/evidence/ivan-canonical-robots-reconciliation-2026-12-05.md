# Task 15 — Ivan H1 and Canonical/Robots evidence reconciliation

**Review date:** 2026-12-05  
**Scope:** Read-only review of existing Task 15 evidence and RAJ Intelligence 7.0 snapshot.  
**Production changes:** None.  
**Issue comments:** None.

## Sources reopened

- `raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json` — blob SHA `10bd7f07387a00f58ca396a760272608390b9c1d`.
- `raj-tasks/task-15/evidence/followup-27url-validation-2026-12-03.md` — blob SHA `0bf6714c7df4bd0395a61161cb5608a7182dc962`.
- `raj-tasks/task-15/FINDINGS_REGISTER.csv` — blob SHA `7581e41a2e16ec241c65656ae0226116041df40c`.
- `raj-tasks/task-15/VALIDATION_LOG_2026-12-02.md` — blob SHA `737e30763dbfdd3c5138f42176b41a6d6df5c3ae`.
- Issue #15 and all available comments were reopened. The issue remains open.

## A. Ivan — multiple H1

The 2026-12-03 27-URL capture and the raw Intelligence snapshot both record two H1 elements on `https://rajtm.ir/demos/ivan/`:

1. `.hero-copy .hero-title`: «گذشته، در دستان شما»
2. `.page-head .h1`: «مجموعه‌ی اشیاء»

The page outline records two H1 headings, with the remaining page sections mostly H2/H3. This is a confirmed observation in the saved source capture, not a fresh 2026-12-05 live DOM test.

**Initial semantic recommendation:** preserve the hero H1 and evaluate changing the collection section heading to H2. Do not patch until current HTML, rendered DOM, and CSS/layout impact are inspected. The repository code search did not locate the Ivan source file, so an editable source/build file has not yet been identified.

### Ivan canonical

The same saved capture records:

- Request URL: `https://rajtm.ir/demos/ivan/`
- Canonical: `https://rajtm.ir/demos/ivan-kohan/`
- HTTP: 200, no redirect in the capture.

The issue comment history later says the owner had corrected Ivan and Chaapkhoneh canonical to their own URLs. The 2026-12-03 saved capture and later owner-reported correction therefore conflict or represent different capture/deployment times. Current live canonical and final URL are **UNRESOLVED**. No change is recommended until a fresh same-run check confirms the current state and intended URL.

## B. Lumea — canonical discrepancy

The 27-URL capture records:
- `/demos/lumea/about.html`: no canonical in saved HTML.
- `/demos/lumea/contact.html`: no canonical in saved HTML.
- `/demos/lumea/products.html`: no canonical in saved HTML.
- `/demos/lumea/`: canonical to `https://rajtm.ir/demos/lumead/`.

However, a later Issue progress comment says the three Lumea subpages were fixed and a live test found exactly one self-canonical on each (3/3 PASS).

These statements cannot both describe the same deployed state and time. The capture is evidence of the state at its own capture time only; the later user-reported/live test must not be discarded. Current state requires a fresh capture of all four URLs in one run, recording status, redirect chain/final URL, canonical count/value, meta robots and X-Robots-Tag.

## C. Tala Javaher — canonical and noindex discrepancy

The 27-URL capture records for each of the four subpages:
- `about.html`, `contact.html`, `gems.html`, `shop.html`
- Canonical points to the project root `https://rajtm.ir/demos/tala-javaher/`.
- Meta robots is `noindex, follow`.

The owner later reported checking all four pages and confirming a unique self-canonical on each. The report does not include an independent raw response transcript for that confirmation. Therefore the capture and owner confirmation conflict; current canonical state is **UNRESOLVED**.

The noindex evidence is separate from the canonical conflict. A later self-canonical confirmation does not establish that noindex was removed. Whether the four pages should be indexable is an owner/product decision. Do not remove noindex or change canonicals without confirmation of each page's indexation intent.

The root page itself was recorded in the Intelligence snapshot with canonical `https://zarnegar.gallery/`. That is a separate cross-domain canonical decision and requires confirmation that the external domain is the intended primary/owner-controlled equivalent before classification.

## D. Khaneh-Gard — canonical fixed, indexability unresolved

The register records the placeholder canonical `https://example.com/demos/khaneh-gard/` as corrected to self-canonical and Production live HTTP/canonical test PASS as part of the five-page test. The owner-run rendered DOM test separately confirmed one H1.

The 27-URL capture records `noindex, follow` for Khaneh-Gard. The previous five-page canonical test did not establish the robots/indexability state. Canonical and robots are independent controls. Current noindex presence and intended policy must be checked separately. Do not remove noindex solely because self-canonical is present.

## E. Current classification and next verification

| Area | Evidence state | Current classification | Next action |
|---|---|---|---|
| Ivan H1 | Two H1 in 2026-12-03 raw capture | Valid observation; current live state not freshly retested | Obtain current HTML + rendered DOM; identify editable source; visual-safe local patch only if still duplicated |
| Ivan canonical | Capture points to ivan-kohan; later owner report says corrected | Conflicting / unresolved | Fresh same-run HTTP+HTML capture and confirm intended primary URL |
| Lumea 3 subpage canonicals | Capture missing; later 3/3 live PASS reported | Conflicting / unresolved | Fresh same-run capture of root + 3 subpages |
| Lumea root canonical | Capture points to lumead | Unresolved | Confirm domain/path ownership and intended canonical |
| Tala 4 subpage canonicals | Capture points to project root; owner later says self-canonical | Conflicting / unresolved | Fresh same-run capture of all four pages |
| Tala 4 subpage noindex | Present in 2026-12-03 capture | Presence captured; intent unresolved | Check current meta/header and ask owner which pages should be indexable |
| Tala root external canonical | Points to zarnegar.gallery in snapshot | Intent unresolved | Confirm whether zarnegar.gallery is the intended primary domain |
| Khaneh-Gard noindex | Present in 2026-12-03 capture | Presence captured; intent unresolved | Fresh meta/header check and owner indexation decision |

## F. Required fresh evidence bundle

Run one read-only capture from the owner's Windows machine for these URLs in a single session:
- `https://rajtm.ir/demos/ivan/`
- `https://rajtm.ir/demos/ivan-kohan/` (check whether it exists and what it serves)
- `https://rajtm.ir/demos/lumea/`
- `https://rajtm.ir/demos/lumea/about.html`
- `https://rajtm.ir/demos/lumea/contact.html`
- `https://rajtm.ir/demos/lumea/products.html`
- `https://rajtm.ir/demos/tala-javaher/`
- `https://rajtm.ir/demos/tala-javaher/about.html`
- `https://rajtm.ir/demos/tala-javaher/contact.html`
- `https://rajtm.ir/demos/tala-javaher/gems.html`
- `https://rajtm.ir/demos/tala-javaher/shop.html`
- `https://rajtm.ir/demos/khaneh-gard/`

For each URL retain: requested URL, HTTP status, effective URL, redirect count, response headers, raw HTML, canonical elements, meta robots, H1 tags. Also record X-Robots-Tag from headers. For Ivan, capture rendered DOM H1 count/text and a screenshot after JavaScript finishes.

No Production changes, index requests, or Issue comments were made during this review.
