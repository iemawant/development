# Task 15 — Owner Disposition and Open Items
**Date:** 2026-12-21  
**Scope:** Record owner responses received in the conversation; no production changes and no Team Board comment.

## 1. Owner decisions recorded

| Item | Owner response | Disposition |
|---|---|---|
| Extra English insight `/en/insights/structuring-technical-product-catalogues-b2b/` | Keep it in the Raj Industrial sitemap; do not spend more time treating it as sensitive or a separate blocker. | ACCEPTED_IN_SCOPE; retain in the 74-URL candidate. No further scope question. |
| Raj Industrial stylesheet dependencies | Owner confirms the deployed website displays correctly and the styles/assets are present on hosting. | OWNER_CONFIRMED_PRODUCTION_VISUALS_OK. The package-vs-host asset difference remains a source packaging observation, not a confirmed live defect. No CSS change requested. |
| H1 C1 source evidence | Owner believes Source Capture and matching hashes are sufficient; if a DOM confirmation is required, ask Arshia's agent to perform a live site check. | OWNER_PROPOSES_SOURCE_EVIDENCE_SUFFICIENT; final manager disposition may accept this or request a live DOM capture. Do not repeat the 18-page source audit. |
| H1 Production change authorization | Owner confirms the manager is present and accepts the reported direct Production change. | OWNER_CONFIRMS_MANAGEMENT_ACCEPTANCE. Record as an explicit owner confirmation; do not infer any broader deployment authorization. |
| C2 Chrome traces | Owner will provide the Blog Hub LCP and Tala CLS traces after this step. | BLOCKED_PENDING_OWNER_TRACE. No root cause or patch until traces arrive. |

## 2. Raj Industrial English article

Retain the additional English insight in the local 74-URL Sitemap candidate:
`https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/`

Do not remove it or reopen the 73-row canonical matrix. It remains a separately tracked extra URL, not a newly invented RI7 row.

## 3. Ten same-host canonical candidates — owner review required

These findings are in the legacy RAJ site demo collection, not the Raj Industrial 73-page cohort. On 2026-12-21 the owner opened all ten pairs and confirmed both URLs in each pair belong to the same demo, the displayed content is appropriate to the URL, and the canonical tags point to each page's own URL. Owner disposition: KEEP_AS_IS / SELF_CANONICAL_CONFIRMED. No canonical or redirect changes are requested. The older Item 4 cross-demo target records are superseded by this owner live review; update the register status while preserving the historical raw_evidence.

| Finding | Source URL | Recorded canonical target | Required owner check |
|---|---|---|---|
| RI7-014 | https://rajtm.ir/demos/ambra/shop.html | https://rajtm.ir/demos/ambra-eyewear/shop.html | Compare product/store identity and page content; confirm intentional alias or independent page. |
| RI7-015 | https://rajtm.ir/demos/arka-phone/ | https://rajtm.ir/demos/mobile/ | Compare business identity, page purpose and content; confirm intentional alias or independent page. |
| RI7-017 | https://rajtm.ir/demos/banafsheh/ | https://rajtm.ir/demos/banfseh-cafe/ | Compare business identity, page purpose and content; confirm intentional alias or independent page. |
| RI7-024 | https://rajtm.ir/demos/elora-beauty/ | https://rajtm.ir/demos/elora/ | Compare brand/business identity, page purpose and content; confirm intentional alias or independent page. |
| RI7-031 | https://rajtm.ir/demos/kid-learning/ | https://rajtm.ir/demos/jastokhiz/ | Compare organization, audience, language and page purpose; confirm intentional alias or independent page. |
| RI7-043 | https://rajtm.ir/demos/rahgozar | https://rajtm.ir/demos/rahgozar | Inspect actual rendered canonical tag and slash normalization. Register currently shows source and target as the same no-trailing-slash URL; clarify whether this is merely URL normalization or a stale finding. |
| RI7-119 | https://rajtm.ir/demos/saharkhiz/ | https://rajtm.ir/demos/pache-khoone/ | Compare business identity, page purpose and content; confirm intentional alias or independent page. |
| RI7-120 | https://rajtm.ir/demos/shekofeh/ | https://rajtm.ir/demos/shokoufe-khane/ | Compare business identity, page purpose and content; confirm intentional alias or independent page. |
| RI7-121 | https://rajtm.ir/demos/shoko/ | https://rajtm.ir/demos/shoko-cafe/ | Compare business identity, page purpose and content; confirm intentional alias or independent page. |
| RI7-133 | https://rajtm.ir/demos/voltage/ | https://rajtm.ir/demos/gaming-shop | Compare business identity, page purpose and content; confirm intentional alias or independent page. |

### Owner verification result — 2026-12-21

All ten rows: `OWNER_CONFIRMED_SELF_CANONICAL / KEEP_AS_IS`. The owner reports both URLs in each pair are valid pages of the same demo and each page's canonical is self-referential. No source/target equivalence or consolidation change is required. The exact live canonical hrefs were visually checked by the owner but not separately copied into this record; this remains owner-confirmed evidence rather than an independent assistant capture.

### Owner procedure for each row (closed; retained for audit trail)

1. Open both source and target URLs.
2. On the source page, use View Source (Ctrl+U), search for `rel="canonical"`, and copy the exact canonical href.
3. Compare visible page title, logo/business identity, main content, language and intended purpose. Do not decide based only on similar URL names.
4. Choose exactly one disposition:
   - `INTENTIONAL_DUPLICATE_OR_ALIAS`: the source is deliberately a duplicate/alias of the target and should not be indexed separately.
   - `INDEPENDENT_PAGE_SELF_CANONICAL`: the source is a distinct page/demo and should canonicalize to its own final URL.
   - `NEEDS_REVIEW`: unclear; leave unchanged and provide a short reason.
5. For RI7-043, specifically record the exact requested URL, final URL after redirects, and exact canonical href (including trailing slash).
6. Do not edit canonical tags or redirects during this review. A recorded owner disposition is enough to close the evidence/intent question; any resulting code change requires a separate authorized, local-first patch and before/after evidence.

### Evidence to return

For each ID, provide:
- disposition from the three values above;
- copied canonical href from View Source;
- one short note on whether the two pages are the same business/project and whether their content/purpose is equivalent.

Screenshots are optional if the exact URL, canonical href and owner decision are supplied. Do not capture all page source files or create a new full-site crawl.

## 4. Web manifest — plain-language explanation and decision

The `site.webmanifest` file tells browsers how a site should behave if a visitor installs it as an app / adds it to the home screen. The current source uses `start_url: "/"` and icon `/favicon.svg`, which point to the root of `rajtm.ir`, not the Raj Industrial demo subdirectory.

- If Raj Industrial is **not** intended to be installable as a standalone home-screen app, no PWA work is needed for this task; remove/omit its manifest link only if the owner approves that change.
- If it **is** intended to be installable, set the start URL and icon to paths inside `/demos/raj-industrial/`, and set the manifest scope to that demo directory. Test install/launch locally or in Preview before any deployment.

Owner decision (2026-12-21): `PWA_NOT_REQUIRED`. Do not modify the manifest or add standalone install support for the Raj Industrial demo. No production edit is needed.

## 5. Sitemap and robots

Owner confirms both host-level files are located in the hosting document root (`public_html` / `public_html`-equivalent), not inside the Raj Industrial subdirectory. This resolves the deployment-location question.

The exact public URLs must still be verified from an independent HTTP response:
- `https://rajtm.ir/sitemap.xml`
- `https://rajtm.ir/robots.txt`

The attempted live fetch from the assistant environment failed at DNS resolution for `rajtm.ir`; the web page opener also reported the URLs inaccessible. This is an environment/network limitation, **not evidence that the site or URLs are down**. No live HTTP status, content, redirects or headers can be asserted from this attempt.

## 6. 404 status, page design and routing

The current source package contains separate Persian and English 404 HTML pages, each with one H1 and one self-canonical. That does not prove the live server returns HTTP 404 for missing routes.

The assistant attempted to retrieve:
- `https://rajtm.ir/404.html`
- `https://rajtm.ir/demos/404.html`
- `https://rajtm.ir/sitemap.xml`
- `https://rajtm.ir/robots.txt`

Owner confirms `https://rajtm.ir/404.html` opens and its existing design is acceptable. The nested URL `https://rajtm.ir/demos/404.html` did not open and did not display the shared 404 page. The assistant could not independently fetch live HTTP responses due DNS resolution failure in its execution environment. Therefore, exact server status codes remain UNVERIFIED.

Owner decision: do not redesign the existing 404 page. Reuse `/404.html` as the shared error document for missing URLs across the site. Important HTTP/SEO distinction: a missing URL should display the friendly 404 page but return HTTP status `404`, not `200`. Returning `200` for nonexistent pages creates a Soft 404 and misrepresents the resource to search engines. The friendly visual experience does not require a 200 response.

Acceptance criteria:
- The server returns a genuine HTTP `404` status for a nonexistent URL (not HTTP 200 and not a redirect to the homepage).
- Existing pages and assets continue returning their normal status and are not rewritten to 404.
- A branded Persian/English experience provides safe navigation to Home, Work/Demos, Blog and Contact; no stack traces, filesystem paths, server details or user-supplied HTML are reflected.
- Search engines receive a real 404 response; do not canonicalize every missing URL to the homepage.
- Server routing is tested for root pages, nested demos, blog URLs, assets and arbitrary nonexistent paths.
- If using Apache `.htaccess`, test the existing Nginx+Apache/DirectAdmin behavior before adopting `ErrorDocument 404`; do not overwrite existing rewrite rules.

No 404 design, routing, server config or Production change has been made yet. Next implementation step: inspect existing DirectAdmin Nginx+Apache routing and `.htaccess`, then configure the existing `/404.html` as the shared custom error document without replacing existing rewrite rules. Verify a nonexistent root URL and a nonexistent nested `/demos/...` URL both render the same page and return HTTP 404; verify valid pages/assets remain unaffected.

## 7. Current blockers after these owner responses

1. Ten Same-host rows: owner-confirmed self-canonical; update of Findings Register completed without production changes.
2. Web manifest: PWA_NOT_REQUIRED; no work needed.
3. 404 routing: reuse existing `/404.html`; configure shared custom error response and preserve genuine HTTP 404. Requires server configuration review and live status-code tests.
4. C2: Blog Hub and Tala Chrome Performance traces awaited from owner.
5. C1: owner confirms source-only evidence is sufficient and manager accepts the reported Production change; only if formal DOM confirmation is requested, Arshia's agent performs a live check.
6. C5: final package waits on C2 and 404 routing verification.

No production file, sitemap, robots, manifest, canonical, redirect or server configuration was modified. No Task 15 issue comment or Project Board update was made by this record.


## Addendum — owner confirmations and final evidence received (2026-12-21)

### A2 owner confirmations
- Owner opened all 10 Same-host URL pairs and confirmed both URLs in each pair belong to the same demo, displayed content matches the URL, and each canonical points to its own URL. Keep all 10 unchanged; no redirect/canonical patch is required. This is recorded as OWNER_RUN_CONFIRMATION, not independent recapture.
- Owner confirmed both referenced CSS files exist on the live host and the site renders correctly. The archived source package is incomplete for those assets; this is not a confirmed Production defect.
- Owner confirmed the live root sitemap and robots files are present at the document root and open successfully. The English article is intentionally retained in the sitemap. Their full response bodies/headers were not captured independently in this execution environment; preserve the evidence type as OWNER_RUN_CONFIRMATION.
- Owner decision: Raj Industrial does not need standalone PWA installation; no manifest change.

### 404 owner-run acceptance evidence
Owner supplied a corrected PowerShell foreach run with these outcomes:
- `/404.html`: HTTP 200 (expected for the direct 404 document URL).
- `/demos/not-found-test-20261221/`: HTTP 404.
- `/blog/not-found-test-20261221/`: HTTP 404.
- The three downloaded bodies have identical SHA-256: `E66EF4FDF5F9C81843A2FD7ACDC3173C4437DA0DE872F3EE7C980246DBF216A8`.

This demonstrates that the existing friendly 404 body is served for the tested nonexistent nested demo/blog routes while retaining a real 404 status. The direct `/404.html` resource correctly returns 200. This is OWNER_RUN_TEST evidence; no server configuration or Production file was changed in this execution.

### C1 owner-reported disposition
Owner explicitly reports that management accepted the direct Production change and that the owner considers Source Capture plus non-H1 hash comparison sufficient. Owner also stated that a live DOM capture should only be requested if management requires it, in which case Arshia's agent can perform it. Record this as OWNER_REPORTED_MANAGEMENT_ACCEPTANCE / SOURCE_EVIDENCE_ACCEPTED; do not claim independent confirmation from a new manager comment. DOM browser PASS remains unclaimed. Rollback Production remains not ready unless the exact pre-change backup is available.

### Remaining review boundary
These confirmations close the corresponding owner-input questions but do not independently validate the live sitemap/robots response bodies, Production rollback readiness, or browser DOM. Management review is still required before Issue #15 is closed.
