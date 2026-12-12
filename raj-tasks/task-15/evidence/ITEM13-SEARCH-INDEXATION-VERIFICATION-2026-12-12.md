# Task 15 — Item 13: Search indexation verification (Google Search Console)

**Execution date:** 2026-12-12  
**Project:** RAJ Website Performance — Task 15  
**Project ID:** `6b0c1a3c-ae03-4255-92d1-c07c5b71ceeb`  
**Verified property:** `sc-domain:rajtm.ir`  
**Status:** COMPLETE — indexation evidence captured for all URLs returned by the connected property's 3-month page-performance report.  
**Production changes by this audit:** None.  
**Team Board comments:** None posted.

## 1. Scope and method

- Re-read OpenSEO project context; Search Console connection is active and bound to `sc-domain:rajtm.ir`.
- Retrieved final Google Search Console Web performance rows for **2026-09-09 through 2026-12-09** (Pacific Time), grouped by page. Google returned **154 unique page URLs** with performance data.
- Ran Search Console URL Inspection for all 154 URLs in batches of no more than 10. **154/154 inspection responses returned**.
- URL Inspection reports Google's stored index state, last crawl, fetch/robots/indexing state, user-declared canonical and Google-selected canonical. It is not a live crawl.
- Separately inspected the corrected Shirt Print, Darokhaneh and Nabz URLs. Owner-provided Search Console Live Test for Shirt Print is included as a separate live-test record below.
- No indexing request was sent by this audit. The Shirt Print indexing request was initiated by the owner through Search Console as shown in the owner-provided Live Test output.

## 2. Aggregate results

| Google coverage state | URLs |
|---|---:|
| Submitted and indexed | 104 |
| Page with redirect | 11 |
| Alternate page with proper canonical tag | 15 |
| Excluded by noindex tag | 19 |
| Duplicate without user-selected canonical | 3 |
| Not found (404) | 2 |
| **Total inspected** | **154** |

All 154 inspection calls returned a result. The 104 indexed URLs were not all necessarily self-canonical; canonical selection must be reviewed separately.

## 3. Key findings and interpretation

### 3.1 Confirmed indexation status
- **104/154** inspected URLs report `Submitted and indexed`.
- The other 50 URLs are not 50 confirmed technical defects: they include redirects, alternate canonical variants, intentional noindex URL variants and duplicates, plus two 404s.
- Every inspected result's `lastCrawlTime` is preserved in the URL-level table below.

### 3.2 Canonical differences requiring owner/intent review
There are URL records where user-declared and Google-selected canonicals differ. This is a review queue, not a blanket instruction to replace canonicals. Some are known demo aliases, host variants, parameterized product/detail pages, or historical slugs; verify the intended indexable destination before changing anything.

| Inspected URL | User canonical | Google canonical | Current coverage |
|---|---|---|---|
| https://www.rajtm.ir/demos/shirt-print/ | https://example.ir/demos/chapino/ | https://rajtm.ir/demos/shirt-print/ | Page with redirect |
| https://rajtm.ir/demos/darokhaneh/ | https://rajtm.ir/demos/mehrgan-pharmacy/ | https://rajtm.ir/demos/darokhaneh/ | Submitted and indexed |
| https://rajtm.ir/demos/nabz | https://rajtm.ir/demos/nabz/ | https://rajtm.ir/demos/nabz | Submitted and indexed |
| https://rajtm.ir/demos/mafia/ | https://rajtm.ir/demos/noir-mafia/ | https://rajtm.ir/demos/mafia/ | Submitted and indexed |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b05 | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b05 | Submitted and indexed |
| https://rajtm.ir/demos/roastkhaneh/ | https://rajtm.ir/demos/coffee/ | https://rajtm.ir/demos/roastkhaneh/ | Submitted and indexed |
| https://www.rajtm.ir/demos/darokhaneh/ | https://rajtm.ir/demos/mehrgan-pharmacy/ | https://rajtm.ir/demos/darokhaneh/ | Alternate page with proper canonical tag |
| https://www.rajtm.ir/demos/design-studio/ | https://rajtm.ir/demos/hamara/ | https://www.rajtm.ir/demos/design-studio/ | Submitted and indexed |
| https://rajtm.ir/demos/ambra/ | https://rajtm.ir/demos/ambra-eyewear/ | https://rajtm.ir/demos/ambra/ | Submitted and indexed |
| https://rajtm.ir/demos/ashpazkhaneh/ | https://rajtm.ir/demos/khaneh/ | https://rajtm.ir/demos/ashpazkhaneh/ | Submitted and indexed |
| https://rajtm.ir/demos/atari/ | https://rajtm.ir/demos/risheh | https://rajtm.ir/demos/atari/ | Submitted and indexed |
| https://rajtm.ir/demos/chaapkhoneh/ | https://rajtm.ir/demos/kaghaz/ | https://rajtm.ir/demos/chaapkhoneh/ | Submitted and indexed |
| https://rajtm.ir/demos/design-studio/ | https://rajtm.ir/demos/hamara/ | https://www.rajtm.ir/demos/design-studio/ | Alternate page with proper canonical tag |
| https://rajtm.ir/demos/industrial-demo/ | https://rajtm.ir/demos/fooladin/ | https://rajtm.ir/demos/industrial-demo/ | Submitted and indexed |
| https://rajtm.ir/demos/ivan/ | https://rajtm.ir/demos/ivan-kohan/ | https://rajtm.ir/demos/ivan/ | Submitted and indexed |
| https://rajtm.ir/demos/kid-learning/ | https://rajtm.ir/demos/jastokhiz/ | https://rajtm.ir/demos/kid-learning/ | Submitted and indexed |
| https://rajtm.ir/demos/men-barber/ | https://rajtm.ir/demos/boresh-grooming/ | https://rajtm.ir/demos/men-barber/ | Submitted and indexed |
| https://rajtm.ir/demos/pottery/ | https://rajtm.ir/demos/charkh-gel/ | https://rajtm.ir/demos/pottery/ | Submitted and indexed |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b02 | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b02 | Submitted and indexed |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b04 | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b04 | Submitted and indexed |
| https://rajtm.ir/demos/rahgozar/ | https://rajtm.ir/demos/rahgozar | https://rajtm.ir/demos/rahgozar/ | Submitted and indexed |
| https://rajtm.ir/demos/tala-javaher/gems.html?id=turquoise | https://rajtm.ir/demos/tala-javaher/gems.html | https://rajtm.ir/demos/tala-javaher/gems.html?id=turquoise | Submitted and indexed |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | Excluded by ‘noindex’ tag |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | Excluded by ‘noindex’ tag |
| https://rajtm.ir/demos/volta/ | https://demos.rajtm.ir/volta/ | https://rajtm.ir/demos/volta/ | Submitted and indexed |
| https://rajtm.ir/demos/voltage/ | https://rajtm.ir/demos/gaming-shop | https://rajtm.ir/demos/voltage/ | Submitted and indexed |
| https://www.rajtm.ir/demos/classic/product/iphone-8 | https://rajtm.ir/demos/classic | https://www.rajtm.ir/demos/classic/product/iphone-8 | Submitted and indexed |
| https://www.rajtm.ir/demos/industrial-demo/ | https://rajtm.ir/demos/fooladin/ | https://rajtm.ir/demos/industrial-demo/ | Alternate page with proper canonical tag |
| https://www.rajtm.ir/demos/kid-learning/ | https://rajtm.ir/demos/jastokhiz/ | https://rajtm.ir/demos/kid-learning/ | Page with redirect |
| https://www.rajtm.ir/demos/ood/ | https://rajtm.ir/demos/nocturne/ | https://www.rajtm.ir/demos/ood/ | Submitted and indexed |
| https://www.rajtm.ir/demos/pottery/ | https://rajtm.ir/demos/charkh-gel/ | https://rajtm.ir/demos/pottery/ | Alternate page with proper canonical tag |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | Excluded by ‘noindex’ tag |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | Excluded by ‘noindex’ tag |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | Excluded by ‘noindex’ tag |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | https://rajtm.ir/demos/tala-javaher/shop.html | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | Excluded by ‘noindex’ tag |

### 3.3 noindex exclusions
- `https://www.rajtm.ir/demos/tala-javaher/about.html` — last crawl 2026-11-22T18:13:42Z; user canonical: not reported; Google canonical: https://www.rajtm.ir/demos/tala-javaher/about.html.
- `https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=earring` — last crawl 2026-11-17T03:18:15Z; user canonical: not reported; Google canonical: https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=earring.
- `https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=ring` — last crawl 2026-11-12T01:05:49Z; user canonical: not reported; Google canonical: https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=ring.
- `https://rajtm.ir/demos/khaneh-gard/?page=property&id=HG-012` — last crawl 2026-11-22T09:10:39Z; user canonical: not reported; Google canonical: https://rajtm.ir/demos/khaneh-gard/.
- `https://rajtm.ir/demos/tala-javaher/product.html?id=b-cuban` — last crawl 2026-12-06T23:35:08Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: not reported.
- `https://rajtm.ir/demos/tala-javaher/product.html?id=e-isfahan` — last crawl 2026-12-07T14:44:42Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: not reported.
- `https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina` — last crawl 2026-11-22T09:39:21Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina.
- `https://rajtm.ir/demos/tala-javaher/product.html?id=n-anahita` — last crawl 2026-11-17T04:14:09Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: not reported.
- `https://rajtm.ir/demos/tala-javaher/product.html?id=n-katibe` — last crawl 2026-11-17T04:51:24Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: not reported.
- `https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina` — last crawl 2026-11-21T14:42:11Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina.
- `https://rajtm.ir/demos/tala-javaher/shop.html?cat=necklace` — last crawl 2026-11-17T07:04:53Z; user canonical: not reported; Google canonical: not reported.
- `https://rajtm.ir/demos/tala-javaher/shop.html?cat=set` — last crawl 2026-11-21T22:40:57Z; user canonical: not reported; Google canonical: https://rajtm.ir/demos/tala-javaher/shop.html.
- `https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle` — last crawl 2026-11-17T04:50:20Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle.
- `https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar` — last crawl 2026-11-21T10:44:34Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar.
- `https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor` — last crawl 2026-11-26T12:48:20Z; user canonical: https://rajtm.ir/demos/tala-javaher/; Google canonical: https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor.
- `https://www.rajtm.ir/demos/tala-javaher/shop.html` — last crawl 2026-11-22T02:40:09Z; user canonical: not reported; Google canonical: https://www.rajtm.ir/demos/tala-javaher/shop.html.
- `https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=bracelet` — last crawl 2026-11-20T09:40:30Z; user canonical: not reported; Google canonical: https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=bracelet.
- `https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset` — last crawl 2026-12-06T23:36:32Z; user canonical: https://rajtm.ir/demos/tala-javaher/shop.html; Google canonical: https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset.
- `https://www.rajtm.ir/demos/tala-javaher/shop.html?style=italian` — last crawl 2026-11-17T03:16:06Z; user canonical: not reported; Google canonical: https://www.rajtm.ir/demos/tala-javaher/shop.html?style=italian.

These URLs may be intentionally excluded (for example, filtered listing or product-detail variants). Do not remove noindex until the owner confirms the page should be independently searchable and its content/canonical strategy supports that decision.

### 3.4 Duplicate URLs without a user-selected canonical
- `https://rajtm.ir/demos/lumea/products.html?family=Gourmand` — Google canonical: https://rajtm.ir/demos/lumea/products.html?family=Floral.
- `https://www.rajtm.ir/demos/classic/category/mobile` — Google canonical: https://www.rajtm.ir/demos/classic/shop.
- `https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-katibe` — Google canonical: not determined.

### 3.5 HTTP 404 URLs in Google's stored index report
- `https://rajtm.ir/demos/raj-marmar/` — last crawl 2026-12-11T12:52:13Z; fetch NOT_FOUND.
- `https://www.rajtm.ir/demos/mobile-store/` — last crawl 2026-12-11T05:47:51Z; fetch NOT_FOUND.

Confirm whether these URLs were intentionally removed, renamed, or are expected to exist. If retired, maintain the correct 404/410 or a relevant one-hop redirect; do not redirect unrelated URLs to the homepage.

### 3.6 Redirect and alternate canonical groups
- **11** URL records are reported as `Page with redirect`.
- **15** URL records are reported as `Alternate page with proper canonical tag`.
- These are generally non-indexed source variants; verify that redirects and canonical targets match the site's preferred host, path and content identity.

### 3.7 Rich Results errors
- `https://rajtm.ir/demos/roastkhaneh/`: Product snippets: 4 items; Missing field "aggregateRating"; Missing field "review" | Merchant listings: 4 items; Missing field "image"; Missing field "description"; Invalid object type for field "brand"; Missing field "hasMerchantReturnPolicy"; Missing field "shippingDetails"
- `https://rajtm.ir/demos/aniline/`: Product snippets: 8 items; Missing field "aggregateRating"; Missing field "review" | Merchant listings: 8 items; Missing field "image"; No global identifier provided (e.g., gtin, brand); Invalid value in field "category"; Missing field "hasMerchantReturnPolicy"; Missing field "shippingDetails"
- `https://rajtm.ir/demos/volta/`: Product snippets: 3 items;  | Merchant listings: 3 items; Missing field "image"; Invalid value in field "category"; Missing field "hasMerchantReturnPolicy"; Missing field "shippingDetails" | Review snippets: 4 items; 

Rich-result eligibility is separate from indexability. Do not invent Offer, Review or AggregateRating data to clear enhancement warnings.

## 4. Owner-provided Shirt Print Live Test and post-request inspection

Owner supplied a Search Console Live Test dated **2026-12-12 12:52 (local display)** with:
- URL available to Google; Page can be indexed.
- Crawl allowed: Yes; Page fetch: Successful; Indexing allowed: Yes.
- User-declared canonical: `https://rajtm.ir/demos/shirt-print/`.
- "Indexing requested" was displayed after the owner submitted the request.
- "Google-selected canonical: Only determined after indexing"; no enhancements detected after removing the invalid generic Product JSON-LD.
- Subsequent Search Console URL Inspection returned **Submitted and indexed**, last crawl **2026-12-12T09:24:37Z**, with both user and Google canonical equal to `https://rajtm.ir/demos/shirt-print/`.

This confirms that Shirt Print's previous `example.ir/demos/chapino/` canonical signal is no longer present in the latest inspected record for the non-www URL.

## 5. Targeted checks after owner canonical corrections

| URL | Stored coverage | Last crawl | User canonical | Google canonical |
|---|---|---|---|---|
| `https://rajtm.ir/demos/shirt-print/` | Submitted and indexed | 2026-12-12T09:24:37Z | `https://rajtm.ir/demos/shirt-print/` | `https://rajtm.ir/demos/shirt-print/` |
| `https://rajtm.ir/demos/darokhaneh/` | Submitted and indexed | 2026-12-09T11:07:20Z | `https://rajtm.ir/demos/mehrgan-pharmacy/` | `https://rajtm.ir/demos/darokhaneh/` |
| `https://rajtm.ir/demos/nabz` | Submitted and indexed | 2026-11-03T23:52:07Z | `https://rajtm.ir/demos/nabz/` | `https://rajtm.ir/demos/nabz` |

**Important freshness qualification:** Darokhaneh's stored inspection is from 2026-12-09 and still contains the prior user canonical to `mehrgan-pharmacy`; the owner's statement says the live HTML has since been corrected. Run a fresh Live Test / request reindexing after confirming the current HTML. Nabz's stored crawl is from 2026-11-03; its slash/no-slash canonical difference remains a stored-state signal, while the owner reports both forms resolve to the same page. Reinspect after Google recrawls if a current stored canonical is required.

## 6. Data limitations

- Search Console page-performance report contains URLs with impressions/clicks in the selected three-month window; it is **not the full sitemap or all URLs on the domain**. Therefore this audit covers all 154 reported URLs, not every possible page on `rajtm.ir`.
- Search Console URL Inspection provides stored index state, not a live test. The owner-provided Shirt Print Live Test is kept separate.
- A `Submitted and indexed` verdict does not guarantee a rich result, ranking, or permanent inclusion.
- No Bing Webmaster inspection was performed; no Bing property was connected/exposed.
- No assumption was made that a canonical difference is a defect without validating intended content identity.
- This task records evidence and recommendations; remediation of unrelated findings is separate work.

## 7. Change control and disposition

- No Production HTML, canonical, robots, sitemap, redirect, or schema changes were made by this audit.
- No Google indexing request was submitted by the audit. The Shirt Print request was owner-submitted.
- No Bing IndexNow submission was made.
- No Team Board / Issue comment was posted.
- **Item 13 is COMPLETE for the defined scope: Search Console access validation, full inspection of the 154 URLs returned by the selected GSC page-performance window, recording of indexation/canonical exceptions, and documenting limitations.** Canonical/noindex/404/Rich Results remediation remains separate follow-up work and does not invalidate completion of the evidence-gathering item.

## Appendix A — URL-level inspection records

| URL | Google coverage state | Last crawl (UTC) | User-declared canonical | Google-selected canonical | Rich Results |
|---|---|---|---|---|---|
| https://rajtm.ir/ | Submitted and indexed | 2026-12-03 08:14:14 UTC | https://rajtm.ir/ | https://rajtm.ir/ | — |
| https://rajtm.ir/demos/nova-pet/ | Submitted and indexed | 2026-12-10 20:39:21 UTC | https://rajtm.ir/demos/nova-pet/ | https://rajtm.ir/demos/nova-pet/ | — |
| https://rajtm.ir/demos/pari-gold/ | Submitted and indexed | 2026-12-06 13:57:43 UTC | https://rajtm.ir/demos/pari-gold/ | https://rajtm.ir/demos/pari-gold/ | — |
| https://rajtm.ir/demos/producer-academy/beat.html | Submitted and indexed | 2026-12-12 09:07:23 UTC | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html | — |
| https://rajtm.ir/demos/emarat-mina/ | Submitted and indexed | 2026-11-17 16:14:27 UTC | https://rajtm.ir/demos/emarat-mina/ | https://rajtm.ir/demos/emarat-mina/ | PASS |
| https://rajtm.ir/demos/poulad/ | Submitted and indexed | 2026-12-06 20:05:28 UTC | https://rajtm.ir/demos/poulad/ | https://rajtm.ir/demos/poulad/ | — |
| https://rajtm.ir/demos/producer-academy/about.html | Submitted and indexed | 2026-12-04 10:30:37 UTC | https://rajtm.ir/demos/producer-academy/about.html | https://rajtm.ir/demos/producer-academy/about.html | — |
| https://rajtm.ir/demos/vitalis/ | Submitted and indexed | 2026-12-06 20:11:16 UTC | https://rajtm.ir/demos/vitalis/ | https://rajtm.ir/demos/vitalis/ | — |
| https://www.rajtm.ir/demos/takapo/ | Page with redirect | 2026-11-06 03:18:16 UTC | https://rajtm.ir/demos/takapo/ | https://rajtm.ir/demos/takapo/ | — |
| https://rajtm.ir/demos/mitra/ | Submitted and indexed | 2026-11-13 02:22:39 UTC | https://rajtm.ir/demos/mitra/ | https://rajtm.ir/demos/mitra/ | PASS |
| https://rajtm.ir/demos/vera-clinic/ | Submitted and indexed | 2026-12-11 19:38:32 UTC | https://rajtm.ir/demos/vera-clinic/ | https://rajtm.ir/demos/vera-clinic/ | PASS |
| https://www.rajtm.ir/demos/classic/product/iphone-8-plus-128 | Submitted and indexed | 2026-11-14 21:51:38 UTC | — | https://www.rajtm.ir/demos/classic/product/iphone-8-plus-128 | — |
| https://www.rajtm.ir/demos/classic/product/yars-heater | Submitted and indexed | 2026-11-14 20:16:56 UTC | — | https://www.rajtm.ir/demos/classic/product/yars-heater | — |
| https://www.rajtm.ir/demos/shirt-print/ | Page with redirect | 2026-11-18 12:50:13 UTC | https://example.ir/demos/chapino/ | https://rajtm.ir/demos/shirt-print/ | — |
| https://rajtm.ir/demos/darokhaneh/ | Submitted and indexed | 2026-12-09 11:07:20 UTC | https://rajtm.ir/demos/mehrgan-pharmacy/ | https://rajtm.ir/demos/darokhaneh/ | — |
| https://rajtm.ir/demos/lumea/products.html?family=Fresh | Submitted and indexed | 2026-11-13 04:16:22 UTC | — | https://rajtm.ir/demos/lumea/products.html?family=Fresh | — |
| https://rajtm.ir/demos/nabz | Submitted and indexed | 2026-11-03 23:52:07 UTC | https://rajtm.ir/demos/nabz/ | https://rajtm.ir/demos/nabz | — |
| https://rajtm.ir/playground.html | Submitted and indexed | 2026-11-19 08:05:25 UTC | https://rajtm.ir/playground.html | https://rajtm.ir/playground.html | — |
| https://rajtm.ir/services.html | Submitted and indexed | 2026-12-06 14:15:36 UTC | https://rajtm.ir/services.html | https://rajtm.ir/services.html | — |
| https://www.rajtm.ir/contact.html | Page with redirect | 2026-11-29 09:44:36 UTC | https://rajtm.ir/contact.html | https://rajtm.ir/contact.html | — |
| https://rajtm.ir/cafe-restaurant.html | Submitted and indexed | 2026-11-26 12:50:38 UTC | https://rajtm.ir/cafe-restaurant.html | https://rajtm.ir/cafe-restaurant.html | — |
| https://rajtm.ir/contact.html | Submitted and indexed | 2026-11-29 09:44:36 UTC | https://rajtm.ir/contact.html | https://rajtm.ir/contact.html | — |
| https://rajtm.ir/demos/lumea/ | Submitted and indexed | 2026-11-08 20:11:38 UTC | — | https://rajtm.ir/demos/lumea/ | — |
| https://rajtm.ir/demos/mafia/ | Submitted and indexed | 2026-11-17 22:37:31 UTC | https://rajtm.ir/demos/noir-mafia/ | https://rajtm.ir/demos/mafia/ | — |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b05 | Submitted and indexed | 2026-12-12 01:02:50 UTC | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b05 | — |
| https://rajtm.ir/demos/producer-academy/beats.html | Submitted and indexed | 2026-12-06 21:24:21 UTC | https://rajtm.ir/demos/producer-academy/beats.html | https://rajtm.ir/demos/producer-academy/beats.html | — |
| https://rajtm.ir/demos/producer-academy/lesson.html | Submitted and indexed | 2026-12-06 19:39:40 UTC | https://rajtm.ir/demos/producer-academy/lesson.html | https://rajtm.ir/demos/producer-academy/lesson.html | — |
| https://rajtm.ir/demos/roastkhaneh/ | Submitted and indexed | 2026-11-09 14:15:30 UTC | https://rajtm.ir/demos/coffee/ | https://rajtm.ir/demos/roastkhaneh/ | FAIL |
| https://rajtm.ir/demos/tala-javaher/ | Submitted and indexed | 2026-11-14 18:54:00 UTC | — | https://rajtm.ir/demos/tala-javaher/ | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-laal | Submitted and indexed | 2026-10-18 16:02:55 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=e-laal | — |
| https://rajtm.ir/games/raj-mark-hunt/ | Submitted and indexed | 2026-11-26 12:56:34 UTC | https://rajtm.ir/games/raj-mark-hunt/ | https://rajtm.ir/games/raj-mark-hunt/ | — |
| https://rajtm.ir/work.html | Submitted and indexed | 2026-12-11 03:59:28 UTC | https://rajtm.ir/work.html | https://rajtm.ir/work.html | — |
| https://www.rajtm.ir/demos/classic/product/iphone-x-128 | Submitted and indexed | 2026-11-15 18:54:03 UTC | — | https://www.rajtm.ir/demos/classic/product/iphone-x-128 | — |
| https://www.rajtm.ir/demos/classic/product/iphone-x-64 | Submitted and indexed | 2026-11-16 11:47:24 UTC | — | https://www.rajtm.ir/demos/classic/product/iphone-x-64 | — |
| https://www.rajtm.ir/demos/classic/product/iphone-xr-red | Submitted and indexed | 2026-11-14 17:30:53 UTC | — | https://www.rajtm.ir/demos/classic/product/iphone-xr-red | — |
| https://www.rajtm.ir/demos/darokhaneh/ | Alternate page with proper canonical tag | 2026-10-21 07:39:13 UTC | https://rajtm.ir/demos/mehrgan-pharmacy/ | https://rajtm.ir/demos/darokhaneh/ | — |
| https://www.rajtm.ir/demos/design-studio/ | Submitted and indexed | 2026-10-12 17:18:02 UTC | https://rajtm.ir/demos/hamara/ | https://www.rajtm.ir/demos/design-studio/ | — |
| https://www.rajtm.ir/demos/shabzangar/ | Page with redirect | 2026-12-06 14:36:23 UTC | https://rajtm.ir/demos/shabzangar/ | https://rajtm.ir/demos/shabzangar/ | — |
| https://www.rajtm.ir/demos/tala-javaher/ | Page with redirect | 2026-11-14 18:54:00 UTC | — | https://rajtm.ir/demos/tala-javaher/ | — |
| https://www.rajtm.ir/demos/tala-javaher/about.html | Excluded by ‘noindex’ tag | 2026-11-22 18:13:42 UTC | — | https://www.rajtm.ir/demos/tala-javaher/about.html | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=earring | Excluded by ‘noindex’ tag | 2026-11-17 03:18:15 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=earring | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=ring | Excluded by ‘noindex’ tag | 2026-11-12 01:05:49 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=ring | — |
| https://www.rajtm.ir/services.html | Alternate page with proper canonical tag | 2026-10-20 17:11:17 UTC | https://rajtm.ir/services.html | https://rajtm.ir/services.html | — |
| https://rajtm.ir/about.html | Submitted and indexed | 2026-12-06 18:45:03 UTC | https://rajtm.ir/about.html | https://rajtm.ir/about.html | — |
| https://rajtm.ir/blog.html | Submitted and indexed | 2026-12-01 21:12:13 UTC | https://rajtm.ir/blog.html | https://rajtm.ir/blog.html | — |
| https://rajtm.ir/blog/business-process-automation-guide.html | Submitted and indexed | 2026-11-17 06:37:35 UTC | https://rajtm.ir/blog/business-process-automation-guide.html | https://rajtm.ir/blog/business-process-automation-guide.html | — |
| https://rajtm.ir/blog/business-website-type-guide.html | Submitted and indexed | 2026-11-17 06:50:21 UTC | https://rajtm.ir/blog/business-website-type-guide.html | https://rajtm.ir/blog/business-website-type-guide.html | — |
| https://rajtm.ir/blog/crm-what-is-when-business-needs-it.html | Submitted and indexed | 2026-11-17 07:03:07 UTC | https://rajtm.ir/blog/crm-what-is-when-business-needs-it.html | https://rajtm.ir/blog/crm-what-is-when-business-needs-it.html | — |
| https://rajtm.ir/case-studies/hamisa.html | Submitted and indexed | 2026-12-07 16:11:41 UTC | https://rajtm.ir/case-studies/hamisa.html | https://rajtm.ir/case-studies/hamisa.html | — |
| https://rajtm.ir/case-studies/nova-pet.html | Submitted and indexed | 2026-11-23 09:46:12 UTC | https://rajtm.ir/case-studies/nova-pet.html | https://rajtm.ir/case-studies/nova-pet.html | — |
| https://rajtm.ir/demos/24frame/ | Submitted and indexed | 2026-11-16 07:58:03 UTC | https://rajtm.ir/demos/24frame/ | https://rajtm.ir/demos/24frame/ | — |
| https://rajtm.ir/demos/aadin/ | Submitted and indexed | 2026-12-07 16:31:42 UTC | https://rajtm.ir/demos/aadin/ | https://rajtm.ir/demos/aadin/ | — |
| https://rajtm.ir/demos/ambra/ | Submitted and indexed | 2026-12-03 03:30:38 UTC | https://rajtm.ir/demos/ambra-eyewear/ | https://rajtm.ir/demos/ambra/ | — |
| https://rajtm.ir/demos/aniline/ | Submitted and indexed | 2026-10-13 06:53:28 UTC | https://rajtm.ir/demos/aniline/ | https://rajtm.ir/demos/aniline/ | FAIL |
| https://rajtm.ir/demos/aram-dental/ | Submitted and indexed | 2026-10-29 03:28:38 UTC | https://rajtm.ir/demos/aram-dental/ | https://rajtm.ir/demos/aram-dental/ | PASS |
| https://rajtm.ir/demos/ashpazkhaneh/ | Submitted and indexed | 2026-11-18 22:22:37 UTC | https://rajtm.ir/demos/khaneh/ | https://rajtm.ir/demos/ashpazkhaneh/ | — |
| https://rajtm.ir/demos/atari/ | Submitted and indexed | 2026-10-10 08:40:55 UTC | https://rajtm.ir/demos/risheh | https://rajtm.ir/demos/atari/ | — |
| https://rajtm.ir/demos/chaapkhoneh/ | Submitted and indexed | 2026-11-03 12:33:07 UTC | https://rajtm.ir/demos/kaghaz/ | https://rajtm.ir/demos/chaapkhoneh/ | — |
| https://rajtm.ir/demos/design-studio/ | Alternate page with proper canonical tag | 2026-10-10 08:15:33 UTC | https://rajtm.ir/demos/hamara/ | https://www.rajtm.ir/demos/design-studio/ | — |
| https://rajtm.ir/demos/eyvan-v2/ | Submitted and indexed | 2026-12-06 14:37:38 UTC | https://rajtm.ir/demos/eyvan-v2/ | https://rajtm.ir/demos/eyvan-v2/ | — |
| https://rajtm.ir/demos/ghandeyas/ | Submitted and indexed | 2026-10-18 14:35:37 UTC | https://rajtm.ir/demos/ghandeyas/ | https://rajtm.ir/demos/ghandeyas/ | — |
| https://rajtm.ir/demos/hamzaban/ | Submitted and indexed | 2026-10-31 15:45:57 UTC | https://rajtm.ir/demos/hamzaban/ | https://rajtm.ir/demos/hamzaban/ | — |
| https://rajtm.ir/demos/industrial-demo/ | Submitted and indexed | 2026-10-18 14:24:15 UTC | https://rajtm.ir/demos/fooladin/ | https://rajtm.ir/demos/industrial-demo/ | — |
| https://rajtm.ir/demos/ivan/ | Submitted and indexed | 2026-11-19 20:10:16 UTC | https://rajtm.ir/demos/ivan-kohan/ | https://rajtm.ir/demos/ivan/ | — |
| https://rajtm.ir/demos/khaneh-gard/?page=properties | Submitted and indexed | 2026-10-30 00:22:00 UTC | — | https://rajtm.ir/demos/khaneh-gard/?page=properties | — |
| https://rajtm.ir/demos/khaneh-gard/?page=property&id=HG-012 | Excluded by ‘noindex’ tag | 2026-11-22 09:10:39 UTC | — | https://rajtm.ir/demos/khaneh-gard/ | — |
| https://rajtm.ir/demos/khaneh-gard/?page=property&id=HG-015 | Submitted and indexed | 2026-10-30 01:03:04 UTC | — | https://rajtm.ir/demos/khaneh-gard/?page=property&id=HG-015 | — |
| https://rajtm.ir/demos/khanehno/ | Submitted and indexed | 2026-12-07 16:11:36 UTC | https://rajtm.ir/demos/khanehno/ | https://rajtm.ir/demos/khanehno/ | — |
| https://rajtm.ir/demos/kid-learning/ | Submitted and indexed | 2026-12-07 13:57:55 UTC | https://rajtm.ir/demos/jastokhiz/ | https://rajtm.ir/demos/kid-learning/ | — |
| https://rajtm.ir/demos/lumea/contact.html | Submitted and indexed | 2026-10-18 15:44:01 UTC | — | https://rajtm.ir/demos/lumea/contact.html | — |
| https://rajtm.ir/demos/lumea/products.html?family=Amber | Submitted and indexed | 2026-11-19 08:21:32 UTC | — | https://rajtm.ir/demos/lumea/products.html?family=Amber | — |
| https://rajtm.ir/demos/lumea/products.html?family=Citrus | Submitted and indexed | 2026-10-18 19:00:13 UTC | — | https://rajtm.ir/demos/lumea/products.html?family=Citrus | — |
| https://rajtm.ir/demos/lumea/products.html?family=Floral | Submitted and indexed | 2026-11-18 10:41:18 UTC | — | https://rajtm.ir/demos/lumea/products.html?family=Floral | — |
| https://rajtm.ir/demos/lumea/products.html?family=Gourmand | Duplicate without user-selected canonical | 2026-11-18 12:22:43 UTC | — | https://rajtm.ir/demos/lumea/products.html?family=Floral | — |
| https://rajtm.ir/demos/men-barber/ | Submitted and indexed | 2026-11-05 04:08:58 UTC | https://rajtm.ir/demos/boresh-grooming/ | https://rajtm.ir/demos/men-barber/ | — |
| https://rajtm.ir/demos/mobile-store/ | Alternate page with proper canonical tag | 2026-10-10 11:28:27 UTC | https://rajtm.ir/demos/mobile/ | — | — |
| https://rajtm.ir/demos/nabz/nabz | Page with redirect | 2026-11-19 05:52:13 UTC | https://rajtm.ir/demos/nabz/ | https://rajtm.ir/demos/nabz/ | — |
| https://rajtm.ir/demos/nabz/nabz/ | Alternate page with proper canonical tag | 2026-10-18 15:08:28 UTC | https://rajtm.ir/demos/nabz/ | https://rajtm.ir/demos/nabz/ | — |
| https://rajtm.ir/demos/naqshe-dars/ | Submitted and indexed | 2026-10-29 19:09:08 UTC | https://rajtm.ir/demos/naqshe-dars/ | https://rajtm.ir/demos/naqshe-dars/ | — |
| https://rajtm.ir/demos/niniland/ | Submitted and indexed | 2026-11-21 14:40:04 UTC | https://rajtm.ir/demos/niniland/ | https://rajtm.ir/demos/niniland/ | — |
| https://rajtm.ir/demos/nota/ | Submitted and indexed | 2026-12-07 01:36:50 UTC | https://rajtm.ir/demos/nota/ | https://rajtm.ir/demos/nota/ | — |
| https://rajtm.ir/demos/pari-gold/stones.html | Submitted and indexed | 2026-10-31 08:15:55 UTC | https://rajtm.ir/demos/pari-gold/stones.html | https://rajtm.ir/demos/pari-gold/stones.html | — |
| https://rajtm.ir/demos/pottery/ | Submitted and indexed | 2026-11-28 09:45:30 UTC | https://rajtm.ir/demos/charkh-gel/ | https://rajtm.ir/demos/pottery/ | — |
| https://rajtm.ir/demos/print-studio/ | Submitted and indexed | 2026-10-12 14:13:52 UTC | https://rajtm.ir/demos/print-studio/ | https://rajtm.ir/demos/print-studio/ | — |
| https://rajtm.ir/demos/producer-academy/ | Submitted and indexed | 2026-10-29 17:56:23 UTC | https://rajtm.ir/demos/producer-academy/ | https://rajtm.ir/demos/producer-academy/ | — |
| https://rajtm.ir/demos/producer-academy/academy.html | Submitted and indexed | 2026-10-29 19:05:07 UTC | https://rajtm.ir/demos/producer-academy/academy.html | https://rajtm.ir/demos/producer-academy/academy.html | — |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b02 | Submitted and indexed | 2026-12-10 23:24:09 UTC | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b02 | — |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b04 | Submitted and indexed | 2026-12-06 13:57:16 UTC | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b04 | — |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b07 | Alternate page with proper canonical tag | 2026-10-29 18:34:11 UTC | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html | — |
| https://rajtm.ir/demos/producer-academy/cart.html | Submitted and indexed | 2026-10-29 18:51:28 UTC | https://rajtm.ir/demos/producer-academy/cart.html | https://rajtm.ir/demos/producer-academy/cart.html | — |
| https://rajtm.ir/demos/producer-academy/course.html | Submitted and indexed | 2026-12-11 15:22:46 UTC | https://rajtm.ir/demos/producer-academy/course.html | https://rajtm.ir/demos/producer-academy/course.html | — |
| https://rajtm.ir/demos/producer-academy/course.html?id=c01 | Alternate page with proper canonical tag | 2026-10-29 19:08:42 UTC | https://rajtm.ir/demos/producer-academy/course.html | https://rajtm.ir/demos/producer-academy/course.html | — |
| https://rajtm.ir/demos/producer-academy/lesson.html?id=l03&course=c01 | Alternate page with proper canonical tag | 2026-10-29 20:32:44 UTC | https://rajtm.ir/demos/producer-academy/lesson.html | https://rajtm.ir/demos/producer-academy/lesson.html | — |
| https://rajtm.ir/demos/producer-academy/lesson.html?id=l19&course=c04 | Alternate page with proper canonical tag | 2026-10-29 19:49:18 UTC | https://rajtm.ir/demos/producer-academy/lesson.html | https://rajtm.ir/demos/producer-academy/lesson.html | — |
| https://rajtm.ir/demos/rahgozar/ | Submitted and indexed | 2026-12-07 14:05:07 UTC | https://rajtm.ir/demos/rahgozar | https://rajtm.ir/demos/rahgozar/ | — |
| https://rajtm.ir/demos/raj-marmar/ | Not found (404) | 2026-12-11 12:52:13 UTC | — | — | — |
| https://rajtm.ir/demos/shirt-print/ | Submitted and indexed | 2026-12-12 09:24:37 UTC | https://rajtm.ir/demos/shirt-print/ | https://rajtm.ir/demos/shirt-print/ | — |
| https://rajtm.ir/demos/takapo/ | Submitted and indexed | 2026-12-06 12:40:21 UTC | — | https://rajtm.ir/demos/takapo/ | — |
| https://rajtm.ir/demos/tala-javaher/contact.html | Submitted and indexed | 2026-12-11 22:35:12 UTC | https://rajtm.ir/demos/tala-javaher/contact.html | https://rajtm.ir/demos/tala-javaher/contact.html | — |
| https://rajtm.ir/demos/tala-javaher/gems.html?id=agate | Submitted and indexed | 2026-10-18 18:52:09 UTC | — | https://rajtm.ir/demos/tala-javaher/gems.html?id=agate | — |
| https://rajtm.ir/demos/tala-javaher/gems.html?id=emerald | Submitted and indexed | 2026-10-18 17:12:42 UTC | — | https://rajtm.ir/demos/tala-javaher/gems.html?id=emerald | — |
| https://rajtm.ir/demos/tala-javaher/gems.html?id=turquoise | Submitted and indexed | 2026-10-18 17:27:42 UTC | https://rajtm.ir/demos/tala-javaher/gems.html | https://rajtm.ir/demos/tala-javaher/gems.html?id=turquoise | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=b-cuban | Excluded by ‘noindex’ tag | 2026-12-06 23:35:08 UTC | https://rajtm.ir/demos/tala-javaher/ | — | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=b-infinity | Submitted and indexed | 2026-10-18 16:53:34 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=b-infinity | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-isfahan | Excluded by ‘noindex’ tag | 2026-12-07 14:44:42 UTC | https://rajtm.ir/demos/tala-javaher/ | — | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-milan | Submitted and indexed | 2026-10-18 15:55:44 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=e-milan | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | Excluded by ‘noindex’ tag | 2026-11-22 09:39:21 UTC | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-anahita | Excluded by ‘noindex’ tag | 2026-11-17 04:14:09 UTC | https://rajtm.ir/demos/tala-javaher/ | — | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-katibe | Excluded by ‘noindex’ tag | 2026-11-17 04:51:24 UTC | https://rajtm.ir/demos/tala-javaher/ | — | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | Excluded by ‘noindex’ tag | 2026-11-21 14:42:11 UTC | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-venice | Submitted and indexed | 2026-10-18 16:16:27 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=n-venice | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=r-agate | Submitted and indexed | 2026-11-03 11:38:33 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=r-agate | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=r-shoale | Submitted and indexed | 2026-10-18 22:09:16 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=r-shoale | — |
| https://rajtm.ir/demos/tala-javaher/product.html?id=st-italian | Submitted and indexed | 2026-10-29 17:41:11 UTC | — | https://rajtm.ir/demos/tala-javaher/product.html?id=st-italian | — |
| https://rajtm.ir/demos/tala-javaher/shop.html?cat=necklace | Excluded by ‘noindex’ tag | 2026-11-17 07:04:53 UTC | — | — | — |
| https://rajtm.ir/demos/tala-javaher/shop.html?cat=set | Excluded by ‘noindex’ tag | 2026-11-21 22:40:57 UTC | — | https://rajtm.ir/demos/tala-javaher/shop.html | — |
| https://rajtm.ir/demos/tanorio/ | Submitted and indexed | 2026-11-19 09:08:52 UTC | https://rajtm.ir/demos/tanorio/ | https://rajtm.ir/demos/tanorio/ | — |
| https://rajtm.ir/demos/termeh/ | Submitted and indexed | 2026-11-15 18:46:27 UTC | https://rajtm.ir/demos/termeh/ | https://rajtm.ir/demos/termeh/ | — |
| https://rajtm.ir/demos/volta/ | Submitted and indexed | 2026-10-11 18:41:55 UTC | https://demos.rajtm.ir/volta/ | https://rajtm.ir/demos/volta/ | FAIL |
| https://rajtm.ir/demos/voltage/ | Submitted and indexed | 2026-11-08 20:24:47 UTC | https://rajtm.ir/demos/gaming-shop | https://rajtm.ir/demos/voltage/ | — |
| https://rajtm.ir/demos/watch-gallary/ | Submitted and indexed | 2026-11-10 01:19:49 UTC | — | https://rajtm.ir/demos/watch-gallary/ | — |
| https://rajtm.ir/games/raj-reflex/ | Submitted and indexed | 2026-12-06 23:14:50 UTC | https://rajtm.ir/games/raj-reflex/ | https://rajtm.ir/games/raj-reflex/ | — |
| https://rajtm.ir/process.html | Submitted and indexed | 2026-12-07 01:54:45 UTC | https://rajtm.ir/process.html | https://rajtm.ir/process.html | — |
| https://www.rajtm.ir/demos/classic/ | Submitted and indexed | 2026-11-09 02:17:15 UTC | — | https://www.rajtm.ir/demos/classic/ | — |
| https://www.rajtm.ir/demos/classic/blog/iphone-x-128 | Submitted and indexed | 2026-11-16 02:01:31 UTC | — | https://www.rajtm.ir/demos/classic/blog/iphone-x-128 | — |
| https://www.rajtm.ir/demos/classic/category/mobile | Duplicate without user-selected canonical | 2026-11-11 05:32:06 UTC | — | https://www.rajtm.ir/demos/classic/shop | — |
| https://www.rajtm.ir/demos/classic/product/iphone-11-pro-256 | Submitted and indexed | 2026-11-15 18:54:25 UTC | — | https://www.rajtm.ir/demos/classic/product/iphone-11-pro-256 | — |
| https://www.rajtm.ir/demos/classic/product/iphone-8 | Submitted and indexed | 2026-12-11 19:50:06 UTC | https://rajtm.ir/demos/classic | https://www.rajtm.ir/demos/classic/product/iphone-8 | — |
| https://www.rajtm.ir/demos/classic/product/macbook-1tb | Submitted and indexed | 2026-11-16 00:09:51 UTC | — | https://www.rajtm.ir/demos/classic/product/macbook-1tb | — |
| https://www.rajtm.ir/demos/classic/product/macbook-2tb | Submitted and indexed | 2026-11-11 17:01:18 UTC | — | https://www.rajtm.ir/demos/classic/product/macbook-2tb | — |
| https://www.rajtm.ir/demos/hamzaban/ | Alternate page with proper canonical tag | 2026-10-20 21:05:14 UTC | https://rajtm.ir/demos/hamzaban/ | https://rajtm.ir/demos/hamzaban/ | — |
| https://www.rajtm.ir/demos/industrial-demo/ | Alternate page with proper canonical tag | 2026-10-12 16:41:38 UTC | https://rajtm.ir/demos/fooladin/ | https://rajtm.ir/demos/industrial-demo/ | — |
| https://www.rajtm.ir/demos/kid-learning/ | Page with redirect | 2026-12-07 13:57:55 UTC | https://rajtm.ir/demos/jastokhiz/ | https://rajtm.ir/demos/kid-learning/ | — |
| https://www.rajtm.ir/demos/mobile-store/ | Not found (404) | 2026-12-11 05:47:51 UTC | — | — | — |
| https://www.rajtm.ir/demos/niniland/ | Alternate page with proper canonical tag | 2026-10-20 20:49:23 UTC | https://rajtm.ir/demos/niniland/ | https://rajtm.ir/demos/niniland/ | — |
| https://www.rajtm.ir/demos/ood/ | Submitted and indexed | 2026-10-21 01:11:54 UTC | https://rajtm.ir/demos/nocturne/ | https://www.rajtm.ir/demos/ood/ | — |
| https://www.rajtm.ir/demos/pari-gold/ | Alternate page with proper canonical tag | 2026-10-20 20:17:28 UTC | https://rajtm.ir/demos/pari-gold/ | https://rajtm.ir/demos/pari-gold/ | — |
| https://www.rajtm.ir/demos/pottery/ | Alternate page with proper canonical tag | 2026-10-20 21:05:41 UTC | https://rajtm.ir/demos/charkh-gel/ | https://rajtm.ir/demos/pottery/ | — |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | Excluded by ‘noindex’ tag | 2026-11-17 04:50:20 UTC | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | — |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=hs-laal | Submitted and indexed | 2026-10-20 22:06:03 UTC | — | https://www.rajtm.ir/demos/tala-javaher/product.html?id=hs-laal | — |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-katibe | Duplicate without user-selected canonical | 2026-10-20 21:37:27 UTC | — | — | — |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-mahtab | Submitted and indexed | 2026-10-20 22:04:27 UTC | — | https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-mahtab | — |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | Excluded by ‘noindex’ tag | 2026-11-21 10:44:34 UTC | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | — |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | Excluded by ‘noindex’ tag | 2026-11-26 12:48:20 UTC | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html | Excluded by ‘noindex’ tag | 2026-11-22 02:40:09 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=bracelet | Excluded by ‘noindex’ tag | 2026-11-20 09:40:30 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=bracelet | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | Excluded by ‘noindex’ tag | 2026-12-06 23:36:32 UTC | https://rajtm.ir/demos/tala-javaher/shop.html | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?style=heritage | Page with redirect | 2026-11-06 09:00:50 UTC | https://rajtm.ir/demos/tala-javaher/shop.html | https://rajtm.ir/demos/tala-javaher/shop.html | — |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?style=italian | Excluded by ‘noindex’ tag | 2026-11-17 03:16:06 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?style=italian | — |
| https://www.rajtm.ir/games/raj-mark-hunt/ | Page with redirect | 2026-11-26 12:56:34 UTC | https://rajtm.ir/games/raj-mark-hunt/ | https://rajtm.ir/games/raj-mark-hunt/ | — |
| https://www.rajtm.ir/games/raj-reflex/ | Page with redirect | 2026-12-06 23:14:50 UTC | https://rajtm.ir/games/raj-reflex/ | https://rajtm.ir/games/raj-reflex/ | — |
| https://www.rajtm.ir/packages.html | Submitted and indexed | 2026-10-12 13:57:03 UTC | — | https://www.rajtm.ir/packages.html | — |
| https://www.rajtm.ir/privacy.html | Page with redirect | 2026-12-07 15:06:35 UTC | https://rajtm.ir/privacy.html | https://rajtm.ir/privacy.html | — |
| https://www.rajtm.ir/work.html | Alternate page with proper canonical tag | 2026-10-20 20:12:11 UTC | https://rajtm.ir/work.html | https://rajtm.ir/work.html | — |
