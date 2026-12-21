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

These findings are in the legacy RAJ site demo collection, not the Raj Industrial 73-page cohort. Existing Item 4 evidence records source HTTP 200 and a canonical target but does not prove page equivalence or owner intent.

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

### Owner procedure for each row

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

No manifest edit has been made. Owner decision required: `PWA_NOT_REQUIRED` or `PWA_REQUIRED`.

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

The live requests could not be completed because the assistant execution environment could not resolve the domain. Therefore, status-code and redirect behavior remain UNVERIFIED; do not mark PASS or FAIL.

Owner requirement recorded: design one secure, optimized 404 experience and ensure missing routes across site sections display it. Proposed acceptance criteria:
- The server returns a genuine HTTP `404` status for a nonexistent URL (not HTTP 200 and not a redirect to the homepage).
- Existing pages and assets continue returning their normal status and are not rewritten to 404.
- A branded Persian/English experience provides safe navigation to Home, Work/Demos, Blog and Contact; no stack traces, filesystem paths, server details or user-supplied HTML are reflected.
- Search engines receive a real 404 response; do not canonicalize every missing URL to the homepage.
- Server routing is tested for root pages, nested demos, blog URLs, assets and arbitrary nonexistent paths.
- If using Apache `.htaccess`, test the existing Nginx+Apache/DirectAdmin behavior before adopting `ErrorDocument 404`; do not overwrite existing rewrite rules.

No 404 design, routing, server config or Production change has been made yet.

## 7. Current blockers after these owner responses

1. Ten same-host candidates: owner dispositions and exact canonical hrefs required using Section 3.
2. Web manifest: owner to choose PWA_REQUIRED or PWA_NOT_REQUIRED.
3. 404: independent live HTTP verification is still needed from an environment that can resolve the domain; then design/build the shared 404 page and test true 404 routing.
4. C2: Blog Hub and Tala Chrome Performance traces awaited from owner.
5. C1: manager/owner acceptance of source-only evidence should be added to the Change-Control Record; if manager requires DOM, Arshia's agent performs a live check.
6. C5: final package waits on A2 and C1/C2 disposition.

No production file, sitemap, robots, manifest, canonical, redirect or server configuration was modified. No Task 15 issue comment or Project Board update was made by this record.
