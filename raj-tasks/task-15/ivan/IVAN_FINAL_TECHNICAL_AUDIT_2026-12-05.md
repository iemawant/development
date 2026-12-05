# Ivan Demo — Final Technical Audit

**Audit date:** 2026-12-05  
**URL:** https://rajtm.ir/demos/ivan/  
**Scope:** Metadata/canonical consistency, robots and sitemap, image availability, structured data policy, SPA route headings, browser resource/runtime errors.  
**Evidence basis:** Current source snapshot in `raj-tasks/task-15/ivan/source/` plus PowerShell and browser-console outputs supplied by the site owner. The assistant reviewed the repository snapshot; the live tests below are attributed to the owner and are not represented as independently executed by the assistant.

## 1. Executive result

The Ivan-specific work in this audit passed the checks reported by the owner. The previous canonical migration is consistent with the fresh capture: the primary URL is self-canonical and the legacy alias redirects to it. Open Graph and WebSite JSON-LD URLs in the current source snapshot now use the primary `/demos/ivan/` path. The page and hero image return HTTP 200; the Ivan sitemap returns HTTP 200 and contains the expected page and hero-image URLs. The rendered Home and Shop routes each show exactly one visible H1, and the tested product route renders product content. No broken images, JavaScript runtime errors, or resource errors were reported by the browser test.

The demo remains a demonstration interface. Product cards and their commercial-looking fields are sample content; Product/Offer structured data was removed so that this demo does not publish fabricated inventory or offers as real product entities.

**Result for the Ivan-specific checks in this audit: PASS, with the limitations in section 7.** This does not mean Task #15 as a whole is complete.

## 2. Source changes and current repository state

The current source-of-record is `raj-tasks/task-15/ivan/source/`:

- `index.html`
  - Canonical: `https://rajtm.ir/demos/ivan/`.
  - `og:url` now matches the canonical URL.
  - `og:image` and `twitter:image` now use `https://rajtm.ir/demos/ivan/assets/img/hero.webp`.
  - The remaining JSON-LD is a `WebSite` entity whose `@id` and `url` use the canonical path.
  - No Product/Offer JSON-LD block or `ld-product` placeholder remains.
- `data.js`
  - `SITE.seo.url` and `SITE.seo.image` use the canonical path.
  - One placeholder email value remains: `hello@ivan-kohan.example`. It is not a URL or a legacy route. It should not be mistaken for an `/ivan-kohan/` URL finding.
- `script.js`
  - Product structured-data generation has been removed; the visual product and route rendering remains in place.
  - Repository source review found no legacy `/demos/ivan-kohan/` URL in this file.
- `robots.txt`
  - Allows general crawling and declares the Ivan sitemap URL.
- `sitemap.xml`
  - Contains the primary page URL and the hero image URL.

A historical file, `raj-tasks/task-15/ivan/index (3).html`, is retained outside the current `source/` directory as an earlier snapshot. It contains the pre-fix metadata values and is not the current source-of-record. A repository-wide search that includes historical snapshots can therefore still find the old path. The current source files are the files under `ivan/source/`.

## 3. Owner-reported live HTTP and sitemap tests

| Check | Owner-provided result | Outcome |
|---|---|---|
| `https://rajtm.ir/demos/ivan/` | HTTP 200, `text/html` | PASS |
| `https://rajtm.ir/demos/ivan/assets/img/hero.webp` | HTTP 200, `image/webp` | PASS |
| `https://rajtm.ir/demos/ivan/sitemap.xml` | HTTP 200 | PASS |
| Expected page URL in sitemap | Found | PASS |
| Expected hero image URL in sitemap | Found | PASS |

The earlier fresh capture recorded the legacy URL `/demos/ivan-kohan/` redirecting with HTTP 301 to `/demos/ivan/`. The primary page itself returned HTTP 200 and a self-referencing canonical.

### Robots interpretation

The Ivan directory's own `robots.txt` declares `https://rajtm.ir/demos/ivan/sitemap.xml`. The domain-level `https://rajtm.ir/robots.txt` continues to declare the site's root sitemap, `https://rajtm.ir/sitemap.xml`, and does not separately list the Ivan sitemap. The owner's test result `RootRobotsHasIvanSitemap: False` is therefore **not treated as a failure** and does not justify changing the root robots file. No root `robots.txt` change is part of this audit.

## 4. Structured data decision

The Ivan page retains the `WebSite` JSON-LD entity. Product and Offer structured data were removed because the demo's inventory, pricing, stock and offer-like fields are illustrative sample data rather than verified real commercial listings.

The owner's source/live checks reported:

- `ProductSchemaFound: False`
- `OfferSchemaFound: False`

This is the intended outcome for this demo. It avoids presenting sample product/offer data to search engines as factual structured commerce data. Product UI functionality was not removed.

## 5. Rendered SPA route and browser checks

The owner ran the route checks in the browser after the changes:

| Route | Visible view | Visible H1 count | Result |
|---|---:|---:|---|
| Home `#/` | Yes | 1 — «گذشته، در دستان شما» | PASS |
| Shop `#/shop` | Yes | 1 — «مجموعه‌ی اشیاء» | PASS |
| Product `#/product/{slug}` | Yes | Product content exists; title «آینه‌ی میناکاری گل‌ومرغ | ایوان کهن» | PASS |

The browser check also reported:

- No broken images.
- No JavaScript runtime errors.
- No resource loading errors.
- The tested core resources (`data.js`, `script.js`, `styles.css`, `/assets/rajh-demo.js`, `/assets/rajh-demo.css`) returned HTTP 200.

The two H1 elements in the raw HTML belong to separate SPA views. The browser check confirms one visible H1 on each of the Home and Shop routes; therefore the raw-source count is not evidence of two simultaneously visible H1s. No heading-level patch was needed.

## 6. Findings register correction

The earlier reconciliation note referred to the Ivan metadata mismatch as RI7-132. During final register reconciliation, a pre-existing RI7-132 row for the Volta canonical finding was found. To prevent duplicate IDs, the Ivan metadata finding has been assigned **RI7-143**. The original Volta RI7-132 record is retained unchanged.

RI7-143 is now recorded as resolved by owner-reported production validation, with the exact evidence and limitations preserved. This status does not claim an independent post-change crawl by the assistant.

## 7. Limitations and remaining work

The following checks are not established by this Ivan audit:

1. Every product slug and every product detail route was not individually tested; one product route was used as a representative route check.
2. Every button, form, cart, filter, search and interactive state was not exhaustively tested.
3. No independent post-change live crawl was executed by the assistant. Live HTTP and browser-console results are owner-provided evidence.
4. No Core Web Vitals / Lighthouse performance run, accessibility audit, visual regression comparison, Google Rich Results Test, Search Console indexing inspection, or ranking-impact measurement is included.
5. The domain-level root sitemap's full coverage and indexing suitability remain part of the wider Task #15 audit, not this Ivan-specific test.
6. The placeholder email `hello@ivan-kohan.example` remains in the sample data; it is not the old URL path. The historical pre-fix HTML snapshot remains retained for audit traceability.

## 8. Rollback and change boundary

The source changes documented here are limited to the Ivan demo's metadata/schema behavior and URL references. The owner applied the production changes and supplied the validation outputs. No domain-level root `robots.txt` change was made or recommended. No site-wide indexability policy was changed as part of this Ivan audit.

If a future regression appears, compare the live files with the current source snapshot under `ivan/source/` and restore only the affected Ivan file from the verified pre-change backup. Do not restore the historical `index (3).html` snapshot wholesale without reviewing its stale metadata.

## 9. Final status

**Ivan-specific technical audit: PASS for the checks listed above.**  
**Task #15: remains In progress.** Other Task #15 findings and acceptance items remain open; this report does not mark the task Done or request closure.
