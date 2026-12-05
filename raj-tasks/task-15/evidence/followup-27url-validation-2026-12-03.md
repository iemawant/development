# Task 15 — Follow-up validation of 27 URLs

**Capture bundle:** `raj-tasks/Task15-Followup-20261203-121803/Task15-Followup-20261203-121803.zip`  
**Capture date:** 2026-12-03, HTTP header timestamps between 08:48:03 and 08:49:11 GMT  
**Review method:** ZIP extraction, CSV inspection, raw HTML parsing, and per-file response-header inspection.  
**Scope:** 27 URLs represented in `summary.csv`; 27 HTML files and 27 response-header files.

## 1. HTTP result

- 27/27 requests: HTTP 200.
- 27/27: zero redirects.
- Curl exit code: 0 for all 27 rows.
- The captured `FinalURL` values match the requested URLs (the CSV contains trailing CR characters in the field; these are line-ending artifacts).
- All 27 response-header files lack an `X-Robots-Tag` header.
- This is evidence for the captured request window only; it is not a new live request performed during this review.

## 2. HTML findings

### Multiple H1 in raw HTML — confirmed

| URL | Raw H1 count | Observation |
|---|---:|---|
| `/blog/hazine-tarahi-site.html` | 2 | Both H1 texts are identical; one is in `.container`, the other in `.post-content`. |
| `/blog/menu-online-ya-site-cafe.html` | 2 | Both H1 texts are identical; one is in `.container`, the other in `.post-content`. |
| `/blog/sabt-kasbokar-google-map-neshan-balad.html` | 2 | Two different H1 texts; one is in `.container`, the other in `.post-content`. |
| `/demos/ivan/` | 2 | One H1 `.hero-title` in `.hero-copy`; another H1 `.h1` in `.page-head`. |

These counts were independently confirmed by parsing the saved HTML files, not copied only from the CSV. This establishes multiple H1 elements in the captured source. It does not by itself establish the intended semantic hierarchy or authorize a source/Production edit.

### SPA shell limitation

The saved HTML files for `/demos/cherie/`, `/demos/classic/`, `/demos/khaneh-gard/`, and `/demos/mahrokh/` contain no H1 in the initial HTML. Cherie and Classic are very small HTML shells (1,326 and 1,259 bytes respectively). The saved bundle does not contain a rendered browser DOM. Therefore these four raw-source counts must not be interpreted as proof that the user-visible, JavaScript-rendered pages lack H1. The earlier owner-run rendered-DOM confirmation remains a separate evidence item.

### Canonical observations in this capture

| URL | Canonical in captured HTML |
|---|---|
| `/demos/ivan/` | `https://rajtm.ir/demos/ivan-kohan/` |
| `/demos/chaapkhoneh/` | `https://rajtm.ir/demos/kaghaz/` |
| `/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/` | Same article path on `https://rajindustrial.ir/` |
| `/demos/tala-javaher/about.html` | `https://rajtm.ir/demos/tala-javaher/` |
| `/demos/tala-javaher/contact.html` | `https://rajtm.ir/demos/tala-javaher/` |
| `/demos/tala-javaher/gems.html` | `https://rajtm.ir/demos/tala-javaher/` |
| `/demos/tala-javaher/shop.html` | `https://rajtm.ir/demos/tala-javaher/` |

The three Lumea pages (`about.html`, `contact.html`, `products.html`) have no canonical link in the saved HTML. Cherie, Classic, and Mahrokh also have no canonical link in their saved initial HTML shells.

**Conflict requiring revalidation:** prior work recorded a 3/3 live canonical PASS for Lumea and the owner separately confirmed self-canonical behavior for the four Tala pages. This 2026-12-03 capture instead shows no canonical for the three Lumea HTML files and a project-root canonical for all four Tala subpages. Do not overwrite the earlier evidence or treat this capture as final current-state truth; investigate capture timing, deployment version, and whether the same environment was tested.

### Robots directives

- Captured meta robots `noindex, follow`: Khaneh-Gard and all four Tala Javaher subpages.
- The remaining 22 rows have no meta robots directive or explicitly use `index, follow` (including one spelling variant, `index,follow`).
- No captured response contains `X-Robots-Tag`.
- Whether each demo should be indexable is a product/owner decision. The presence of `noindex` is confirmed in the capture; defect status is not.

### Other canonical and indexability points

- Ivan has a canonical target different from the requested URL, while the HTTP request itself returned 200 without redirect.
- Chaapkhoneh returns 200 without redirect but canonicalizes to the Kaghaz path.
- The Raj Industrial article canonicalizes to the corresponding article on the separate `rajindustrial.ir` domain. This may be intentional cross-domain canonicalization and must be checked against ownership/content equivalence before classification.
- These are captured-source observations, not automatic defect classifications.

## 3. CSV parser limitations

The CSV reports `InternalLinkCount=0` for 18 rows. Independent parsing of the corresponding saved HTML shows anchors in several of those files (for example Khaneh-Gard and Mahrokh). The CSV's internal-link counter is therefore not reliable as a blanket zero/nonzero verdict. The counts also cannot be treated as counts of same-site links without filtering and validating each destination. A dedicated internal-link extraction should be run before using this field for acceptance.

The CSV's H1 counts of zero for the four SPA shells reflect the initial HTML capture, not a browser-rendered DOM. Use the rendered-DOM evidence for those pages.

## 4. What this bundle does not prove

- It does not include a rendered DOM, screenshots, mobile QA, or visual regression evidence.
- It does not include `robots.txt` or `sitemap.xml`; sitemap coverage and robots directives cannot be validated from this bundle.
- It does not prove Google indexation or Search Console status.
- It does not provide a complete schema, image-alt, performance, or accessibility audit.
- It does not authorize or document any Production change.
- It does not establish whether the canonical/noindex choices above are intentional.

## 5. All 27 URLs in the capture

1. https://rajtm.ir/demos/cherie/
2. https://rajtm.ir/demos/classic/
3. https://rajtm.ir/demos/khaneh-gard/
4. https://rajtm.ir/demos/mahrokh/
5. https://rajtm.ir/demos/dig-e-aval/
6. https://rajtm.ir/demos/dig-e-aval/menu.html
7. https://rajtm.ir/demos/khanehno/
8. https://rajtm.ir/demos/watch-gallary/
9. https://rajtm.ir/blog/hazine-tarahi-site.html
10. https://rajtm.ir/blog/menu-online-ya-site-cafe.html
11. https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html
12. https://rajtm.ir/demos/ivan/
13. https://rajtm.ir/demos/lumea/about.html
14. https://rajtm.ir/demos/lumea/contact.html
15. https://rajtm.ir/demos/lumea/products.html
16. https://rajtm.ir/demos/tala-javaher/about.html
17. https://rajtm.ir/demos/tala-javaher/contact.html
18. https://rajtm.ir/demos/tala-javaher/gems.html
19. https://rajtm.ir/demos/tala-javaher/shop.html
20. https://rajtm.ir/
21. https://rajtm.ir/services.html
22. https://rajtm.ir/work.html
23. https://rajtm.ir/blog.html
24. https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html
25. https://rajtm.ir/blog/logo-visual-identity-branding-difference.html
26. https://rajtm.ir/demos/chaapkhoneh/
27. https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/

## 6. Next actions

1. Keep the three blog H1 findings and Ivan's two-H1 observation open for source/template review; do not edit Production.
2. Reconcile Lumea and Tala canonical discrepancies with a fresh, same-environment capture and the previously recorded owner-run evidence.
3. Confirm whether Khaneh-Gard and Tala demo noindex directives are intentional.
4. Confirm whether Ivan and Chaapkhoneh canonical destinations are intentional and equivalent.
5. Validate internal links with a corrected same-host URL extractor.
6. Continue the separate sitemap/robots, rendered/mobile, schema, image-alt, and six-case-study audit work.

**Status:** evidence bundle analyzed and documented; findings remain open for owner/Arshia classification. Task #15 is not marked Done.
