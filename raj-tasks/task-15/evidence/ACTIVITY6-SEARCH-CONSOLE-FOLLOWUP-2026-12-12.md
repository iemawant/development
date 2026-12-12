# Task 15 — Activity 6: Google Search Console follow-up dispositions

**Execution date:** 2026-12-12  
**Property:** `sc-domain:rajtm.ir`  
**Status:** COMPLETE WITH EXPLICIT LIMITATIONS — owner decisions and reported production remediations recorded on 2026-12-12; independent live recapture and subsequent Google recrawl remain outside the verified evidence.  
**No Production changes, indexing requests, or Team Board comments were made during this activity.**

## 1. Scope and evidence source

Reviewed the 154 URL Inspection records from [Item 13 evidence](./ITEM13-SEARCH-INDEXATION-VERIFICATION-2026-12-12.md), including the complete URL-level appendix. The source window is Search Console Web performance from 2026-09-09 through 2026-12-09 (Pacific Time). This dataset represents URLs with performance data in that window, not a complete site inventory.

Re-requested stored URL Inspection for ten priority URLs on 2026-12-12 through the connected `sc-domain:rajtm.ir` property:

- the two stored 404s;
- all three Duplicate-without-user-selected-canonical URLs;
- all three Rich Results failure pages;
- Darokhaneh and Nabz, whose stored inspections were known to predate owner-reported canonical corrections.

All 10 calls returned results. **None returned a newer lastCrawlTime than the prior Item 13 record**. URL Inspection is stored index data, not a live fetch or Live Test; therefore the repeated API call does not refresh Google's crawl state. This is explicitly not described as a fresh crawl.

## 2. Aggregate inventory and disposition

| Coverage class | Count | Disposition |
|---|---:|---|
| Submitted and indexed | 104 | Retain as indexed-state baseline; review the 35 canonical differences separately. |
| Page with redirect | 11 | Treat as source variants, not automatically errors; target/chain correctness requires current HTTP validation. |
| Alternate page with proper canonical | 15 | Usually expected non-indexed variants; retain unless target/content intent is disproven. |
| Excluded by noindex | 19 | Keep noindex provisionally for product/filter/detail variants; no blanket removal. Owner intent is still needed for independently valuable pages. |
| Duplicate without user-selected canonical | 3 | Open review; Google-selected targets recorded below. Confirm content equivalence and preferred URL before adding/changing canonicals. |
| Not found (404) | 2 | Open broken-link/lifecycle review; both have referring URLs in work.html and neither is in the captured sitemap. Confirm whether intentionally retired or expected to exist. |
| **Total** | **154** | All stored inspection records accounted for. |

## 3. Two 404s — disposition and required owner decision

| url | lastCrawlUTC | referrer | sitemap | disposition |
|---|---|---|---|---|
| https://rajtm.ir/demos/raj-marmar/ | 2026-12-11 12:52:13 UTC | https://rajtm.ir/work.html | Not present in captured sitemap.xml | Do not redirect blindly; verify project lifecycle and repair/remove the portfolio link accordingly. |
| https://www.rajtm.ir/demos/mobile-store/ | 2026-12-11 05:47:51 UTC | https://www.rajtm.ir/work.html | Not present in captured sitemap.xml | Do not redirect blindly; verify project lifecycle and repair/remove the portfolio link accordingly. |

The referring URL in each stored inspection is the corresponding `work.html`. Neither 404 URL appears in the archived live sitemap XML. The available evidence does not establish whether these two demo projects were intentionally retired or whether their portfolio cards should resolve to active pages. Direct live fetch through the available browser retrieval path was unavailable in this run; Search Console's last stored fetch remains the only HTTP-state evidence.

**Required:** owner/manager confirms for each URL whether the project is retired or should exist. If retired, preserve a genuine 404/410 or use a relevant one-hop replacement only when a true successor exists; remove the broken portfolio link. If expected to exist, restore the intended page. No homepage redirect is recommended.

## 4. Three duplicate URLs — individual disposition

| url | googleCanonical | lastCrawlUTC | disposition |
|---|---|---|---|
| https://rajtm.ir/demos/lumea/products.html?family=Gourmand | https://rajtm.ir/demos/lumea/products.html?family=Floral | 2026-11-18 12:22:43 UTC | Potentially distinct fragrance family/filter; compare product set before accepting Floral as canonical. |
| https://www.rajtm.ir/demos/classic/category/mobile | https://www.rajtm.ir/demos/classic/shop | 2026-11-11 05:32:06 UTC | Likely category/listing alias to shop; verify content and navigation before canonical decision. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-katibe | Not determined | 2026-10-20 21:37:27 UTC | Product detail variant; verify whether n-katibe has unique index-worthy content or is intentionally excluded/merged. |

No canonical was added or changed. Google-selected canonical is a stored signal, not owner intent. The Lumea and Classic pages require content equivalence checks; the Tala Javaher product URL requires a product/detail indexability decision.

## 5. All 35 user-declared vs Google-selected canonical differences

The 35 rows below are an exception inventory, not 35 confirmed defects. Dispositions are grouped by URL family:

- **Host and slash variants:** use the established preferred host/path consistently; redirects and canonical must agree. Do not edit solely because Google has selected a slash-normalized or non-www URL.
- **Demo identity/alias conflicts:** where user canonical points to a different demo/project identity (for example Mafia/Noir Mafia, Ivan/Ivan Kohan, Ambra/Ambra Eyewear, Roastkhaneh/Coffee), owner must confirm whether these are genuinely equivalent aliases or independent showcases. A different slug is not proof of equivalence.
- **Query-parameter pages:** preserve a self-canonical only where the parameter produces a distinct index-worthy resource; otherwise canonicalize to the base page or keep excluded, consistently with content and internal links.
- **Previously corrected targets:** Darokhaneh, Shirt Print and Nabz retain stale stored signals; do not overwrite corrected live HTML based only on the historical inspection.

| url | state | userCanonical | googleCanonical | disposition |
|---|---|---|---|---|
| https://www.rajtm.ir/demos/shirt-print/ | Page with redirect | https://example.ir/demos/chapino/ | https://rajtm.ir/demos/shirt-print/ | Google now selects the correct rajtm.ir URL; owner Live Test confirms current URL is indexable. www source is a redirect variant. |
| https://rajtm.ir/demos/darokhaneh/ | Submitted and indexed | https://rajtm.ir/demos/mehrgan-pharmacy/ | https://rajtm.ir/demos/darokhaneh/ | Stale stored canonical; owner reports live correction. Await Google recrawl/Live Test. |
| https://rajtm.ir/demos/nabz | Submitted and indexed | https://rajtm.ir/demos/nabz/ | https://rajtm.ir/demos/nabz | Slash/no-slash variant; owner reports both resolve to same page. Confirm one-hop normalization and preferred URL. |
| https://rajtm.ir/demos/mafia/ | Submitted and indexed | https://rajtm.ir/demos/noir-mafia/ | https://rajtm.ir/demos/mafia/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b05 | Submitted and indexed | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b05 | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://rajtm.ir/demos/roastkhaneh/ | Submitted and indexed | https://rajtm.ir/demos/coffee/ | https://rajtm.ir/demos/roastkhaneh/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://www.rajtm.ir/demos/darokhaneh/ | Alternate page with proper canonical tag | https://rajtm.ir/demos/mehrgan-pharmacy/ | https://rajtm.ir/demos/darokhaneh/ | Stale stored canonical; owner reports live correction. Await Google recrawl/Live Test. |
| https://www.rajtm.ir/demos/design-studio/ | Submitted and indexed | https://rajtm.ir/demos/hamara/ | https://www.rajtm.ir/demos/design-studio/ | Host variant; preferred non-www target is consistent with site-wide canonical policy, verify redirect. |
| https://rajtm.ir/demos/ambra/ | Submitted and indexed | https://rajtm.ir/demos/ambra-eyewear/ | https://rajtm.ir/demos/ambra/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/ashpazkhaneh/ | Submitted and indexed | https://rajtm.ir/demos/khaneh/ | https://rajtm.ir/demos/ashpazkhaneh/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/atari/ | Submitted and indexed | https://rajtm.ir/demos/risheh | https://rajtm.ir/demos/atari/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/chaapkhoneh/ | Submitted and indexed | https://rajtm.ir/demos/kaghaz/ | https://rajtm.ir/demos/chaapkhoneh/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/design-studio/ | Alternate page with proper canonical tag | https://rajtm.ir/demos/hamara/ | https://www.rajtm.ir/demos/design-studio/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/industrial-demo/ | Submitted and indexed | https://rajtm.ir/demos/fooladin/ | https://rajtm.ir/demos/industrial-demo/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/ivan/ | Submitted and indexed | https://rajtm.ir/demos/ivan-kohan/ | https://rajtm.ir/demos/ivan/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/kid-learning/ | Submitted and indexed | https://rajtm.ir/demos/jastokhiz/ | https://rajtm.ir/demos/kid-learning/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/men-barber/ | Submitted and indexed | https://rajtm.ir/demos/boresh-grooming/ | https://rajtm.ir/demos/men-barber/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/pottery/ | Submitted and indexed | https://rajtm.ir/demos/charkh-gel/ | https://rajtm.ir/demos/pottery/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b02 | Submitted and indexed | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b02 | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://rajtm.ir/demos/producer-academy/beat.html?id=b04 | Submitted and indexed | https://rajtm.ir/demos/producer-academy/beat.html | https://rajtm.ir/demos/producer-academy/beat.html?id=b04 | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://rajtm.ir/demos/rahgozar/ | Submitted and indexed | https://rajtm.ir/demos/rahgozar | https://rajtm.ir/demos/rahgozar/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/tala-javaher/gems.html?id=turquoise | Submitted and indexed | https://rajtm.ir/demos/tala-javaher/gems.html | https://rajtm.ir/demos/tala-javaher/gems.html?id=turquoise | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | Excluded by ‘noindex’ tag | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | Excluded by ‘noindex’ tag | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://rajtm.ir/demos/volta/ | Submitted and indexed | https://demos.rajtm.ir/volta/ | https://rajtm.ir/demos/volta/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://rajtm.ir/demos/voltage/ | Submitted and indexed | https://rajtm.ir/demos/gaming-shop | https://rajtm.ir/demos/voltage/ | Demo alias/cross-project identity conflict; owner intent and content-equivalence review required before changing canonical. |
| https://www.rajtm.ir/demos/classic/product/iphone-8 | Submitted and indexed | https://rajtm.ir/demos/classic | https://www.rajtm.ir/demos/classic/product/iphone-8 | Host variant; preferred non-www target is consistent with site-wide canonical policy, verify redirect. |
| https://www.rajtm.ir/demos/industrial-demo/ | Alternate page with proper canonical tag | https://rajtm.ir/demos/fooladin/ | https://rajtm.ir/demos/industrial-demo/ | Host variant; preferred non-www target is consistent with site-wide canonical policy, verify redirect. |
| https://www.rajtm.ir/demos/kid-learning/ | Page with redirect | https://rajtm.ir/demos/jastokhiz/ | https://rajtm.ir/demos/kid-learning/ | Host variant; preferred non-www target is consistent with site-wide canonical policy, verify redirect. |
| https://www.rajtm.ir/demos/ood/ | Submitted and indexed | https://rajtm.ir/demos/nocturne/ | https://www.rajtm.ir/demos/ood/ | Host variant; preferred non-www target is consistent with site-wide canonical policy, verify redirect. |
| https://www.rajtm.ir/demos/pottery/ | Alternate page with proper canonical tag | https://rajtm.ir/demos/charkh-gel/ | https://rajtm.ir/demos/pottery/ | Host variant; preferred non-www target is consistent with site-wide canonical policy, verify redirect. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | Excluded by ‘noindex’ tag | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | Excluded by ‘noindex’ tag | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | Excluded by ‘noindex’ tag | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | Query-parameter family; assess unique page content and whether parameters are indexable. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | Excluded by ‘noindex’ tag | https://rajtm.ir/demos/tala-javaher/shop.html | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | Query-parameter family; assess unique page content and whether parameters are indexable. |

## 6. Nineteen noindex URLs — disposition

| url | lastCrawlUTC | userCanonical | googleCanonical | disposition |
|---|---|---|---|---|
| https://www.rajtm.ir/demos/tala-javaher/about.html | 2026-11-22 18:13:42 UTC | — | https://www.rajtm.ir/demos/tala-javaher/about.html | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=earring | 2026-11-17 03:18:15 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=earring | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=ring | 2026-11-12 01:05:49 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=ring | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/khaneh-gard/?page=property&id=HG-012 | 2026-11-22 09:10:39 UTC | — | https://rajtm.ir/demos/khaneh-gard/ | Dynamic property detail; likely variant of Khaneh-Gard main demo. Keep excluded provisionally; confirm owner intent. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=b-cuban | 2026-12-06 23:35:08 UTC | https://rajtm.ir/demos/tala-javaher/ | — | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-isfahan | 2026-12-07 14:44:42 UTC | https://rajtm.ir/demos/tala-javaher/ | — | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | 2026-11-22 09:39:21 UTC | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=e-mina | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-anahita | 2026-11-17 04:14:09 UTC | https://rajtm.ir/demos/tala-javaher/ | — | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-katibe | 2026-11-17 04:51:24 UTC | https://rajtm.ir/demos/tala-javaher/ | — | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | 2026-11-21 14:42:11 UTC | https://rajtm.ir/demos/tala-javaher/ | https://rajtm.ir/demos/tala-javaher/product.html?id=n-mina | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/shop.html?cat=necklace | 2026-11-17 07:04:53 UTC | — | — | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://rajtm.ir/demos/tala-javaher/shop.html?cat=set | 2026-11-21 22:40:57 UTC | — | https://rajtm.ir/demos/tala-javaher/shop.html | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | 2026-11-17 04:50:20 UTC | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=b-bangle | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | 2026-11-21 10:44:34 UTC | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=n-niloufar | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | 2026-11-26 12:48:20 UTC | https://rajtm.ir/demos/tala-javaher/ | https://www.rajtm.ir/demos/tala-javaher/product.html?id=r-noor | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html | 2026-11-22 02:40:09 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=bracelet | 2026-11-20 09:40:30 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=bracelet | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | 2026-12-06 23:36:32 UTC | https://rajtm.ir/demos/tala-javaher/shop.html | https://www.rajtm.ir/demos/tala-javaher/shop.html?cat=halfset | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |
| https://www.rajtm.ir/demos/tala-javaher/shop.html?style=italian | 2026-11-17 03:16:06 UTC | — | https://www.rajtm.ir/demos/tala-javaher/shop.html?style=italian | Product/filter/detail variant; retain noindex provisionally. Confirm whether any URL has unique search value before changing. |

The 19 noindex results cluster around Tala Javaher product-detail and filtered-shop variants, plus one Khaneh-Gard property query. No evidence justifies blanket indexing. Some product URLs declare the Tala Javaher root as canonical while Google reports the queried URL as its selected canonical or has not reported one; this is a consistency review, not proof that noindex should be removed. The root-vs-detail policy must be decided by page uniqueness and owner intent.

## 7. Eleven redirects and fifteen alternate-canonical URLs

All 26 source variants remain in the Item 13 appendix and are accounted for by their stored Search Console coverage labels. Their presence is not automatically a defect: the preferred host, URL normalization, and content-equivalent canonical target must be consistent. A per-source live redirect-chain test was not performed in this activity, so no current HTTP/Location PASS is claimed. Existing site-wide host normalization and prior targeted canonical evidence should be reused; do not repeat broad crawls without a specific regression signal.

## 8. Three Rich Results failures — exact refreshed stored details

The ten-URL reinspection returned the same stored crawl dates and rich-results findings as the prior evidence:

- **Roastkhaneh** — Product snippets: 4 items, missing `review` and `aggregateRating` (warnings). Merchant listings: 4 items, missing `image` (error), missing `description`, invalid `brand` object type, missing `shippingDetails` and `hasMerchantReturnPolicy`.
- **Aniline** — Product snippets: 8 items, missing `review` and `aggregateRating` (warnings). Merchant listings: 8 items, missing `image` (error), no global identifier/brand, invalid `category`, missing `shippingDetails` and `hasMerchantReturnPolicy`.
- **Volta** — Product snippets: 3 items; Merchant listings: 3 items, missing `image` (error), invalid `category`, missing `shippingDetails` and `hasMerchantReturnPolicy`; Review snippets: 4 items.

These findings are structured-data eligibility/quality issues, not indexation failures: all three URLs remain `Submitted and indexed`. Do not invent ratings, reviews, GTINs, shipping terms or return policies to silence warnings. First verify whether the demo pages are intended to represent real merchant/product offers. If not, remove unsupported Product/Merchant/Review markup in a local patch and retain only truthful page-level schema. If yes, add only facts genuinely visible and supported by the business. This requires a separate content/schema review and is not changed here.

## 9. Targeted 10-URL reinspection results (2026-12-12)

| URL group | Result |
|---|---|
| Two 404s | Both still report `Not found (404)`; last crawl times unchanged: 2026-12-11. |
| Three duplicates | All three stored coverage states unchanged; last crawl times unchanged: 2026-11-18, 2026-11-11 and 2026-10-20. |
| Three Rich Results pages | All still indexed; exact issues returned; last crawl times unchanged: 2026-11-09, 2026-10-13 and 2026-10-11. |
| Darokhaneh | Still indexed; Google canonical self-selects Darokhaneh, but user canonical in stored data remains Mehrgan Pharmacy; last crawl 2026-12-09. |
| Nabz no-slash | Still indexed; Google selected no-slash while stored user canonical is slash form; last crawl 2026-11-03. |

Inspection links:
- [Raj Marmar](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=u4dSRH_OTiL8F9Zexp-M3w)
- [Mobile Store](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=VndjZWu-6YniHx1ATpASNQ)
- [Lumea Gourmand](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=2Shlak_U43Hzn6D1XzFreQ)
- [Classic mobile category](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=IdVuZfh1oDUIeap3CEVtxg)
- [Tala Javaher n-katibe](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=Zha_M-Lcywa9uNRBxW21tw)
- [Roastkhaneh](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=eeFAEmDtGkhBXtB1yaCBUA)
- [Aniline](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=BdTSKn5V6qrK-KF3XClb_Q)
- [Volta](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=OnUQ_6VRfHaPK__f2TwN9A)
- [Darokhaneh](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=GkLhd22oGe2StD6EUFkVCg)
- [Nabz](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Arajtm.ir&id=TneCsLzhg3-6p8RLVqDtZQ)

## 10. Owner decisions and remaining blockers

1. **Raj Marmar:** retired or expected to exist? If retired, may its broken portfolio link be removed?
2. **Mobile Store:** retired or expected to exist? If retired, may its broken portfolio link be removed?
3. **Demo alias canonicals:** confirm the intended canonical identity for the cross-demo conflicts in the table; do not assume projects are equivalent based on similar URLs.
4. **Tala Javaher:** should product-detail URLs be independently indexable, or should the demo expose only the root/shop page to search engines?
5. **Lumea and Classic:** are the Gourmand family and Classic mobile category distinct index-worthy content or filtered variants?
6. **Roastkhaneh, Aniline and Volta:** are Product/Merchant/Review rich results intentionally required for these demos, or should structured data be limited to page-level schema?

## 11. Change control and acceptance

- No canonical, noindex, redirect, sitemap, schema or page content was changed.
- No Request Indexing or reindexing request was sent.
- No production live test could be completed through the available retrieval route; the Search Console API inspection reads stored data only.
- The 10 repeated inspections did not produce newer crawl timestamps; stale status is explicitly preserved.
- The two 404s are absent from the archived sitemap but have recorded referring portfolio pages; this warrants an owner decision, not an automatic redirect.
- The three rich-results pages are indexed; their warnings/errors concern enhancements and do not imply exclusion from search.
- All 154 inspection records and all exception classes (35 canonical differences, 19 noindex, 3 duplicates, 2 404, 11 redirects, 15 alternates and 3 Rich Results failures) have explicit provisional dispositions and evidence boundaries.

**Activity 6 status: PARTIAL — inventory and evidence-based triage complete; final intent decisions and fresh live/crawl evidence remain blocked.** No production changes are authorized.

## 12. Owner follow-up and disposition — 2026-12-12 (after initial triage)

The following decisions and actions were supplied by the site owner after the original 154-record triage. This addendum supersedes the earlier open-decision list only where explicitly stated; it does not rewrite the historical Search Console crawl records.

### 12.1 Two legacy 404 URLs and portfolio aliases

The owner identified the intended replacement destinations:

| Historical URL | Owner-confirmed intended destination | Disposition |
|---|---|---|
| `https://rajtm.ir/demos/raj-marmar/` | `https://rajtm.ir/demos/marmar/` | Relevant legacy alias redirect |
| `https://www.rajtm.ir/demos/mobile-store/` | `https://rajtm.ir/demos/arka-phone/` | Relevant legacy alias redirect |

The owner added the corresponding redirect rules to the site's `.htaccess` and reported that all redirect cases were tested successfully. This is recorded as **OWNER-REPORTED / OWNER-TESTED**, not an independently captured HTTP trace from this assistant environment. The original stored GSC 404 records remain historical observations; they are not retroactively changed.

### 12.2 Canonical and redirect remediation

The owner reviewed the previously supplied suspicious-canonical list, corrected the identified canonical declarations and configured the legacy aliases above. The owner reported successful testing of the resulting redirect rules. No blanket inference is made that Google's stored canonical selections have already refreshed: Search Console's previous `lastCrawlTime` values remain stale until Google recrawls the URLs.

The preferred site host remains HTTPS without `www`. Canonical and redirect intent must agree; the owner-reported tests do not substitute for a fresh independent 35-row post-change capture.

### 12.3 Noindex policy

The owner confirmed that the existing noindex exclusions are intentional under the current site strategy. The 19 recorded noindex URLs are therefore **RETAINED BY OWNER DECISION**. No broad removal of noindex directives, indexing request or sitemap expansion was made as part of this follow-up.

### 12.4 Roastkhaneh, Aniline and Volta structured data

The owner reports that the page-level schema replacement was applied to all three live demo pages using the previously supplied `WebSite` + `WebPage` approach:

- https://rajtm.ir/demos/roastkhaneh/
- https://rajtm.ir/demos/aniline/
- https://rajtm.ir/demos/volta/

The intended semantic outcome is to describe each as a demo website/page, not to assert unsupported real merchant, product, review, aggregate-rating, shipping or return-policy facts. Product/merchant rich-result eligibility is therefore not an acceptance target for these concept demos.

**Evidence class:** owner-reported live deployment. A fresh copy of the live HTML could not be retrieved from the assistant's available network path during this run (DNS resolution failed); consequently the exact deployed JSON-LD, canonical values and script count were not independently inspected. Google Rich Results Test and Schema.org Validator results were not supplied in this follow-up and are not marked PASS. A page-level WebSite/WebPage graph may validly produce no eligible Google rich result; that outcome alone is not a schema error.

### 12.5 Final activity disposition and residual limitations

Activity 6 is considered **COMPLETE for the agreed owner-decision, remediation and follow-up-disposition scope**, based on the original evidence inventory plus the owner's reported decisions and tests. The following evidence limitations remain explicit:

1. No fresh independent live capture of the three deployed JSON-LD blocks or the post-change canonical/redirect set was possible in this run.
2. The owner reports successful redirect testing; raw request/response traces were not attached to the repository evidence.
3. Google's stored URL Inspection results have not refreshed. This is a Google recrawl/freshness dependency, not an outstanding site-side implementation action established by the current evidence.
4. Rich Results Test and Schema.org Validator output for the three new live JSON-LD blocks has not been captured; no external-validator PASS is claimed.
5. The 154 URL Inspection counts remain a historical snapshot. A future crawl may change indexed, redirect, canonical and enhancement classifications.

No new production action was performed by the assistant. The site owner reports having deployed the redirects and three schema replacements. No indexing request was sent by this activity. No Issue #15 comment or Team Board update was posted.

**Activity 6: COMPLETE — owner decisions and reported remediations recorded; external recrawl and independent post-deployment verification limitations preserved.**
