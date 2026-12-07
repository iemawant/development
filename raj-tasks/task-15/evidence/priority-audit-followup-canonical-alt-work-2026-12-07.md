# Priority audit follow-up — canonical, Work links and image-alt review

**Date:** 2026-12-07  
**Source capture:** `Task15-Priority-Audit-20261207-160026`  
**Production change evidence:** owner-confirmed; no independent live retest transcript attached in this update.

## 1. Owner-confirmed Production changes after the audit capture

The owner reports that the following changes were first applied and tested locally, then applied to the live host:

| URL | Change reported by owner | Evidence status |
|---|---|---|
| https://rajtm.ir/services.html | Removed duplicate canonical link; retained one canonical | OWNER-CONFIRMED |
| https://rajtm.ir/cafe-restaurant.html | Removed duplicate canonical link; retained one canonical | OWNER-CONFIRMED |
| https://rajtm.ir/packages.html | Removed duplicate canonical link; retained one canonical | OWNER-CONFIRMED |
| https://rajtm.ir/contact.html | Removed duplicate canonical link; retained one canonical | OWNER-CONFIRMED |
| https://rajtm.ir/demos/mafia/ | Changed canonical to https://rajtm.ir/demos/mafia/ | OWNER-CONFIRMED |

The owner's sequence was: local edit → local tests → Production deployment. The exact test transcript, HTTP status, redirect count, and post-deployment canonical count/value were not included in the message. Therefore these are recorded as **Owner-confirmed Production changes**, not as independently verified live PASS results.

Important timestamp distinction: the audit capture in `page-audit.csv` still records the pre-change state (two canonical tags on the four core pages and the old `/demos/noir-mafia/` target on Mafia). This is expected because the capture predates the reported edits; it must not be presented as a post-deployment failure.

## 2. Six featured case studies identified from the actual Work link inventory

The six case-study links were found in `same-host-links.csv` with source URL `https://rajtm.ir/work.html`; they were not inferred from demo names:

| Case study | Linked from Work | Present in audited sitemap |
|---|---|---|
| /case-studies/rafting-parsi.html | Yes | Yes |
| /case-studies/raika.html | Yes | Yes |
| /case-studies/hamisa.html | Yes | Yes |
| /case-studies/nova-pet.html | Yes | Yes |
| /case-studies/takapo.html | Yes | Yes |
| /case-studies/pari-gold.html | Yes | Yes |

The six URLs are also present in `page-audit.csv`, each with HTTP 200, one self-canonical, one H1, and `InSitemap=True`. The same capture reports 32 unique sitemap URLs and zero duplicate `loc` entries. These are results from the owner's 2026-12-07 audit capture, not a fresh test run by the assistant.

## 3. Q-002 remains unresolved

Q-001 and Q-003 have source references in the earlier audit preparation. A search of the Task 15 repository records and Issue #15 comments did not identify a confirmed Q-002 URL. No URL is assigned by guess. Q-002 remains an explicit input gap; it must be recovered from the original brief/backlog or confirmed by the owner/Arshia before it is added to the priority set.

## 4. Image-alt counter review — 21 empty-alt instances

The audit counter reports 21 images with an empty `alt` attribute across seven pages. Reviewing the captured raw HTML shows that the counter groups together different use cases; an empty alt is not automatically a defect.

| Page | Empty-alt count | Source-level context | Preliminary interpretation |
|---|---:|---|---|
| /process.html | 1 | RAJ brand mark | Likely decorative/adjacent brand text |
| /playground.html | 2 | RAJ brand marks | Likely decorative/adjacent brand text |
| /demos/tala-javaher/ | 6 | Category-tile images each followed by a visible category label | Likely redundant/decorative in this component |
| /demos/poulad/ | 1 | Empty-source image inside a modal lightbox; title is a separate dynamic element | Dynamic placeholder; inspect runtime JS assignment before deciding |
| /demos/pari-gold/ | 1 | Image inside quick-view modal beside dynamic product name/description | Dynamic placeholder; inspect runtime JS assignment before deciding |
| /demos/aadin/ | 1 | Hero image inside a container marked `aria-hidden="true"` | Decorative by explicit accessibility treatment |
| /demos/lumea/ | 9 | Decorative scent-note SVGs with visible adjacent text labels | Likely redundant/decorative |

The six Tala category images are paired with text labels (گردنبند، گوشواره، انگشتر، دستبند، نیم‌ست، ست کامل). Lumea's note icons are paired with visible category/editorial text. Aadin's hero media wrapper is explicitly `aria-hidden="true"`. These are strong reasons not to replace empty alt text mechanically.

The two modal placeholders (`#lbImage` and `#qvImg`) need a targeted check of their JavaScript update paths to determine whether a meaningful alt is assigned when the image opens. No image-alt patch was made.

## 5. Next stage

1. Revalidate the five owner-reported canonical changes on Production using a read-only check: HTTP status, redirects, canonical count and exact canonical value.
2. Resolve Q-002 from an authoritative original record; do not infer it.
3. Inspect the Poulad lightbox and Pari Gold quick-view JavaScript to determine dynamic alt behavior. Only then classify any remaining genuine alt defect.
4. Continue the main-site priority-page review (title/description, robots/indexability, schema and internal-link destinations). The current capture's missing `meta robots` values on some pages are not, by themselves, defects.
5. Keep visual/mobile, Core Web Vitals, Search Console/indexation and isolated backup-restore validation as separate uncompleted acceptance checks.

## Limitations

- This document combines the owner's report of deployed changes with source-level analysis of the committed audit capture.
- No new HTTP request to Production was independently executed for the five changes.
- The image review is based on raw HTML snapshots, not browser accessibility-tree inspection or runtime modal interaction.
- No Production file, configuration, sitemap, robots rule or Issue state was changed by this documentation update.

## Next-stage executable check

A read-only Windows PowerShell 5.1 script is now available: [task15-postdeploy-canonical-and-alt-js-check.ps1](../scripts/task15-postdeploy-canonical-and-alt-js-check.ps1). It checks the five reported Production canonical updates (HTTP, final URL, redirect count, canonical count/value) and downloads the Poulad/Pari Gold modal scripts to look for direct alt assignments. It does not modify the website. Run it from Windows and return the generated `report.txt` before classifying the Production changes as independently verified or closing the two dynamic-alt review items.

## Production post-deployment verification — 2026-12-07 16:33:10

Owner-generated read-only report: [report.txt](https://github.com/iemawant/development/blob/main/raj-tasks/task-15/Task15-PostDeploy-Check-20261207-163310/report.txt). PASS for all five URLs: services, cafe-restaurant, packages, contact and demos/mafia. Each returned CurlExit=0, HTTP 200, final URL equal to requested URL, zero redirects, exactly one canonical, and the exact expected self-canonical value. The five findings now have production test evidence supplied by the owner and committed to the repository.

The report also confirms HTTP 200 for both JavaScript assets (Poulad app.js and Pari Gold app.js). It found the expected modal identifiers (lbImage, lbTitle, qvImg, qvName) but did not find direct .alt assignments or setAttribute('alt') patterns for those identifiers. This limited scan is inconclusive: it does not rule out helper functions, aria-label, DOM property aliases, templating, or alt assignment through another variable. Do not mark the modal accessibility checks resolved yet.

No Production files were modified by this check. Next action: inspect the actual modal open/update functions and their image data sources in both JS files, then test the accessibility tree if needed.

## Dynamic modal image alt source review — 2026-12-07

Reviewed the exact committed JavaScript sources supplied under [scripts/js](https://github.com/iemawant/development/tree/main/raj-tasks/task-15/scripts/js). Source-level findings:

- Poulad Club `poulad-app.js`: `showLightbox()` reads the active gallery record and assigns both `$("#lbImage").src = g.src` and `$("#lbImage").alt = g.alt`; the visible caption is separately assigned from `g.caption` to `#lbTitle`. The code therefore does set the image alt dynamically. The content/quality of every `GALLERY[].alt` value and actual browser accessibility-tree behavior were not verified from this function alone.
- Pari Gold `pari-gold-app.js`: `openQv(id)` obtains the product record via `byId(id)`, then assigns `$('#qvImg').src = p.img` and `$('#qvImg').alt = p.name`; the same product name is assigned to `#qvName`. The Quick View image therefore receives the product name as its alt text in source code.

This resolves the earlier automated scan's false negative for direct alt assignment. It does not prove that all alt values are meaningful, nor replace a browser runtime/accessibility-tree check. No code or Production files were changed; source review only. Remaining check: inspect Poulad gallery data for populated, descriptive `alt` values and optionally verify both dialogs in browser.


## Poulad gallery and lightbox — owner browser validation, 2026-12-07

The ten image resources referenced by the Poulad gallery data were individually checked from the live host. Every asset returned HTTP 200, Content-Type image/webp, and a response size above 1 KB (10/10 PASS). The exact asset names and byte sizes are recorded in [Poulad gallery/lightbox browser validation](poulad-lightbox-browser-validation-2026-12-07.md).

After the resource check, the owner manually tested the live page at https://rajtm.ir/demos/poulad/ and confirmed that gallery images, alt text, buttons and lightbox behavior all work correctly. This is classified as **owner-reported browser PASS**, not an assistant-run browser test.

The source review is consistent: Poulad showLightbox() assigns the selected gallery record's g.src and g.alt to the lightbox image. The earlier limited automated scan was therefore a false negative/inconclusive result for this dynamic assignment. No code or Production file was changed during verification.

**Status correction:** the Poulad gallery/lightbox part is verified. The separate Pari Gold Quick View still has source-level alt assignment evidence but no browser result in this batch. Therefore the combined empty-alt finding RI7-148 remains **partially resolved**, not fully closed. No mechanical alt changes were made to decorative images with meaningful adjacent text or explicit aria-hidden treatment.
