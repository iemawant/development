# Task 15 — Ivan and Canonical/Robots fresh-capture review

**Review date:** 2026-12-05  
**Capture directory:** `raj-tasks/task-15/Task15-Recheck-20261205/`  
**Capture header timestamps:** 2026-12-05 09:03 GMT  
**Production changes:** None.  
**Issue comments:** None.

## 1. Evidence reviewed

The user-provided fresh capture was read directly from the repository. It includes response headers, raw HTML and summary files for Ivan, Ivan-Kohan alias, Lumea (root and three subpages), Tala Javaher (root and four subpages), and Khaneh-Gard.

Relevant saved evidence:
- Ivan response summary: `Task15-Recheck-20261205/demos_ivan-summary.txt`
- Ivan response headers: `Task15-Recheck-20261205/demos_ivan-headers.txt`
- Ivan raw HTML: `Task15-Recheck-20261205/demos_ivan.html`
- Ivan-Kohan alias summary/headers: `demos_ivan-kohan-summary.txt`, `demos_ivan-kohan-headers.txt`
- Khaneh-Gard raw HTML/summary: `demos_khaneh-gard.html`, `demos_khaneh-gard-summary.txt`
- Per-URL summaries and headers for Lumea and Tala are stored alongside them in the same folder.

The following observations are from the supplied curl capture and static raw HTML, not a browser-rendered DOM audit.

## 2. Ivan — canonical now consistent; legacy alias redirects

### Fresh HTTP result
- `https://rajtm.ir/demos/ivan/`: HTTP 200, final URL unchanged, 0 redirects.
- Canonical count: 1.
- Canonical: `https://rajtm.ir/demos/ivan/`.
- No meta robots directive was present.
- The captured response headers contain no `X-Robots-Tag`.
- `https://rajtm.ir/demos/ivan-kohan/`: HTTP 301 then HTTP 200 at `https://rajtm.ir/demos/ivan/`.
- The final alias response has the same 26,754-byte body as the primary page.

**Conclusion:** RI7-026 (canonicalised Ivan to Ivan-Kohan) is stale relative to this fresh capture. The old path now redirects to the current primary URL, and the final page's canonical is self-referential. Treat this finding as resolved by the current capture.

### Ivan H1 — do not change heading levels yet
The raw HTML contains two H1 elements:
1. `#view-home`: «گذشته، در دستان شما»
2. `#view-shop`: «مجموعه‌ی اشیاء»

The second H1 is inside `<div id="view-shop" class="view" hidden>`; the first is in the home view. These are separate SPA route views, not two simultaneous visible page headings in the initial state. The curl summary counts both because it parses the entire HTML source, including hidden route content.

**Conclusion:** RI7-027 is not sufficient evidence of two simultaneously visible H1s. Do not downgrade the shop heading to H2 based on this raw-source count. Still perform a browser-rendered check on both routes independently: home route should show one H1, shop route should show one H1.

### Ivan social/schema metadata mismatch — new confirmed issue
Although the canonical is now `/demos/ivan/`, the same raw HTML still has:
- `og:url` = `https://rajtm.ir/demos/ivan-kohan/`
- `og:image` = `https://rajtm.ir/demos/ivan-kohan/assets/img/hero.webp`
- JSON-LD WebSite and Store `@id` / `url` values use the old `/demos/ivan-kohan/` path.

The alias redirects, so these URLs may still resolve, but they are inconsistent with the declared canonical. Update the Open Graph URL, image URL, and JSON-LD IDs/URLs to the canonical `/demos/ivan/` path after confirming that the corresponding asset exists at the canonical path. This is a metadata consistency issue, separate from the canonical tag itself.

## 3. Lumea — all four canonical tags now self-referential

Fresh summary results:
- Root `/demos/lumea/`: HTTP 200, 0 redirects, exactly one canonical to itself.
- `about.html`: HTTP 200, 0 redirects, exactly one self-canonical.
- `contact.html`: HTTP 200, 0 redirects, exactly one self-canonical.
- `products.html`: HTTP 200, 0 redirects, exactly one self-canonical.
- No meta robots directive appears in any of the four summaries.
- The captured response headers do not show an `X-Robots-Tag`.

**Conclusion:** The prior missing/misdirected canonical findings RI7-032 through RI7-035 are resolved in this fresh capture. This supersedes the older 27-URL capture for current state.

## 4. Tala Javaher — canonical fixed on most pages; gems canonical and duplicate robots remain

Fresh summary results:
- Root `/demos/tala-javaher/`: HTTP 200, 0 redirects, one self-canonical, no meta robots.
- `about.html`: HTTP 200, 0 redirects, one self-canonical, one `noindex, follow`.
- `contact.html`: HTTP 200, 0 redirects, one self-canonical, one `noindex, follow`.
- `gems.html`: HTTP 200, 0 redirects, one canonical pointing to `https://rajtm.ir/demos/tala-javaher/gems` (without `.html`), and **two identical** `noindex, follow` meta directives.
- `shop.html`: HTTP 200, 0 redirects, one self-canonical, and **two identical** `noindex, follow` meta directives.

**Conclusions:**
- RI7-123, RI7-125 and RI7-130 (about/contact/shop canonical-to-root findings) are resolved in this fresh capture.
- RI7-124 and RI7-126 (noindex on about/contact) are confirmed present, but whether these pages should be indexable is an owner decision.
- RI7-127 remains a canonical mismatch on `gems.html`: the declared canonical omits `.html`. The capture did not request the canonical destination `/gems`, so its HTTP status, content equivalence and redirect behavior remain unverified.
- RI7-128 and RI7-131 are confirmed noindex directives. Both gems and shop have duplicate identical robots meta tags. This duplication should be cleaned up once the indexation policy is confirmed.
- The fresh root canonical is self-referential, superseding the older cross-domain `zarnegar.gallery` capture for current state.

## 5. Khaneh-Gard — canonical self, noindex remains

Fresh capture:
- HTTP 200, final URL unchanged, 0 redirects.
- Exactly one self-canonical: `https://rajtm.ir/demos/khaneh-gard/`.
- Meta robots: `noindex, follow`.
- No `X-Robots-Tag` was present in the captured headers.
- Static raw HTML has an empty `<main id="main">` and zero H1 because content is loaded by JavaScript.

**Conclusion:** RI7-028 canonical correction remains verified. RI7-029 noindex is confirmed present, but intended indexability is unresolved. The zero H1 in raw HTML is not proof of a rendered H1 issue; verify the browser-rendered DOM after the app loads.

## 6. Current status summary

| Page / finding | Fresh evidence | Status / next action |
|---|---|---|
| Ivan canonical | Self-canonical; alias 301 to /ivan/ | Resolved |
| Ivan H1 | Two H1 in different SPA route containers; shop view hidden in initial HTML | No HTML heading patch; browser-check each route |
| Ivan OG + JSON-LD | Still reference /ivan-kohan/ | Confirm asset path, then align metadata to /ivan/ |
| Lumea root + 3 subpages | All self-canonical; no robots directives | Canonical findings resolved |
| Tala root/about/contact/shop | Self-canonical | Canonical findings resolved |
| Tala gems.html | Canonical points to /gems without .html | Verify /gems destination and align intended URL |
| Tala about/contact noindex | One noindex each | Confirm whether intentional |
| Tala gems/shop noindex | Two duplicate noindex tags each | Confirm policy, then remove duplicate tag |
| Khaneh-Gard canonical | Self-canonical | Resolved |
| Khaneh-Gard noindex | noindex, follow | Confirm whether demo should be indexed |
| Khaneh-Gard H1 | No H1 in raw shell; JS app mounts into empty main | Browser-rendered DOM check |

## 7. Owner decisions required before robots edits

Please confirm the intended indexation policy:
1. Should the four Tala Javaher subpages (about, contact, gems, shop) remain `noindex`, or should they be indexable?
2. Should Khaneh-Gard remain `noindex` as a demo, or should it be indexed?

No robots/canonical/Production changes were made as part of this review. No Issue comment was posted.


## 8. Owner-reported Production changes and validation — 2026-12-05

The owner subsequently confirmed that the following changes were made directly on the live hosting account and that each was tested and validated successfully. These are owner-reported production results; no independent live request was executed by the assistant in this update.

### Tala Javaher — gems canonical
- On `https://rajtm.ir/demos/tala-javaher/gems.html`, the canonical was changed to the exact self-referencing URL:
  `<link rel="canonical" href="https://rajtm.ir/demos/tala-javaher/gems.html" />`
- Owner reports that the change was tested and verified on the live host.
- RI7-127 is therefore recorded as resolved by owner-reported production validation.

### Tala Javaher — duplicate robots directives
- Duplicate robots meta directives were removed from `gems.html` and `shop.html`.
- The owner confirms that exactly one robots directive remains on each page and that both live pages passed validation.
- The remaining robots directive was not reported as changed; the prior captured value was `noindex, follow`. This record therefore closes only the duplicate-directive defect, not the broader indexation policy for all Tala subpages.
- RI7-128 and RI7-131 are recorded as duplicate cleanup completed; noindex retained as previously observed.

### Khaneh-Gard — robots policy changed
- The live page's robots directive was changed to:
  `<meta name="robots" content="index, follow">`
- The owner reports completing tests and validation successfully on the production host.
- RI7-029 is recorded as resolved by owner-reported production validation, with index/follow now the intended directive.

### Evidence classification and scope
- The above deployment and test results are attributed to the owner's direct production work and explicit confirmation.
- This assistant did not independently fetch the live pages after these changes in this update; the previous 2026-12-05 capture remains the pre-change baseline.
- No production files were changed by the assistant. No Issue comment was posted. Task #15 remains open; this update does not mark the task Done.


## 9. Final Ivan validation — owner-reported results, 2026-12-05

The owner subsequently supplied PowerShell and browser-console results for the live Ivan demo. These results post-date the raw capture described above and supersede the open metadata mismatch conclusion in section 2 for the current source/live version, subject to the evidence classification below.

### Metadata and structured data
- Current source snapshot under `ivan/source/` has canonical and `og:url` set to `https://rajtm.ir/demos/ivan/`.
- `og:image` and `twitter:image` use the hero image under the canonical path.
- WebSite JSON-LD `@id` and `url` use the canonical path.
- Product/Offer JSON-LD and the `ld-product` placeholder are absent. The demo product UI remains, but sample inventory/price/stock is not emitted as Product/Offer structured data.
- The owner's source/live checks report no legacy route URL, no Product schema and no Offer schema. The placeholder email `hello@ivan-kohan.example` remains in `data.js`; it is not a URL. The archived pre-fix `ivan/index (3).html` still contains historical metadata and is not the current source-of-record.

### Live tests supplied by owner
- Primary page: HTTP 200, `text/html`.
- Hero image: HTTP 200, `image/webp`.
- Ivan sitemap: HTTP 200; expected page and image URLs both found.
- Home route: visible, exactly one visible H1 («گذشته، در دستان شما»).
- Shop route: visible, exactly one visible H1 («مجموعه‌ی اشیاء»).
- Product route: content exists; title «آینه‌ی میناکاری گل‌ومرغ | ایوان کهن».
- No broken images, JavaScript runtime errors or resource errors were reported; the tested JS/CSS resources returned HTTP 200.

### Robots interpretation
The Ivan-local `robots.txt` declares the Ivan sitemap. The domain-level root robots file continues to declare only the root sitemap. The reported `RootRobotsHasIvanSitemap=False` is expected and is not a defect; no root robots edit was made.

### Finding ID collision correction
The earlier note referred to the Ivan metadata mismatch as RI7-132. The register already uses RI7-132 for the Volta canonical finding. To preserve unique IDs, the Ivan metadata finding is now **RI7-143**; the Volta RI7-132 row remains unchanged. RI7-143 is marked resolved on the basis of owner-reported live validation and current source review, not an independent assistant-run post-change crawl.

Detailed scope, evidence classification, limitations and rollback are in [Ivan Final Technical Audit](../ivan/IVAN_FINAL_TECHNICAL_AUDIT_2026-12-05.md).

No domain-level robots change was made. Task #15 remains In progress.
