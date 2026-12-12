# Task 15 — Prioritized Schema.org QA

**Date:** 2026-12-10  
**Scope:** six Case Study pages; Work/portfolio; Blog Hub listing and six priority articles; related concept-demo structured data; optional Services, Packages, Contact, About and Process page types.  
**Primary source:** owner-provided HTML and HTTP-header capture in `Task15-Priority-Audit-20261210-115124/`. Header timestamps for the reviewed pages span 2026-12-10 08:21:30–08:22:36 UTC. This is a review of the captured Production responses, not an independently initiated HTTP crawl.

## 1. Executive result

**Item 10 QA scope is complete.** The earlier 2026-12-09 coverage triage found detected JSON-LD on 12/32 pages in its bounded sitemap snapshot; the other 20 pages were not automatically classified as defective. This review found no reason to add JSON-LD indiscriminately to pages without it. It did identify two confirmed structured-data/content mismatches on concept demos and one additional entity-model review item:

- **RI7-155 — Nova Pet:** the demo page is described visibly as a concept demo with no real booking/payment, but its JSON-LD declares a `LocalBusiness` and supplies phone, address, price range and opening hours as if it were an operating business.
- **RI7-156 — Pari Gold:** the associated Case Study explicitly calls Pari Gold a conceptual showcase, while the demo JSON-LD declares a `JewelryStore` and supplies a telephone, street address, opening hours and an Instagram `sameAs` identity. The captured demo page does not clearly disclose the concept status in the visible text reviewed.
- **RI7-157 — Takapo:** the JSON-LD declares `Organization` and `OnlineStore` for a fictional demo. The description and payment field do disclose that it is a simulation, but the entity type, `.example` email and `sameAs` link to the generic demos directory need a deliberate identity decision.

These are schema-semantic/representation issues, not JSON syntax errors. No HTML, JavaScript or schema source was changed; no Production deployment or indexing request was made.

## 2. Scope and page-by-page disposition

### 2.1 Six Case Study pages

All six captured pages returned HTTP 200 in the owner-provided header set, use their own canonical URL, and contain **no JSON-LD script** in the captured HTML.

| Page | Visible purpose | Disposition |
|---|---|---|
| `/case-studies/rafting-parsi.html` | Executed customer project; tourism website redesign/development | Candidate for `Article` or `CreativeWork` + `BreadcrumbList`; do not invent exact publication date or outcomes |
| `/case-studies/raika.html` | Executed customer project; café website and digital menu | Candidate for `Article` or `CreativeWork` + `BreadcrumbList`; preserve only claims visible in the case study |
| `/case-studies/hamisa.html` | Executed customer project; visual identity and multi-section website | Candidate for `Article` or `CreativeWork` + `BreadcrumbList`; no unsupported metrics/reviews |
| `/case-studies/nova-pet.html` | Concept showcase; explicitly not an operating business or client-delivered project | Use a concept `CreativeWork`/`WebPage` model only if markup is added; never `LocalBusiness`, store, offer or review claims |
| `/case-studies/takapo.html` | Concept showcase; not a real customer store | Use a concept `CreativeWork`/`WebPage` model only if markup is added; do not identify a real operating retailer |
| `/case-studies/pari-gold.html` | Concept showcase; not a real customer store | Use a concept `CreativeWork`/`WebPage` model only if markup is added; no real jewelry-store, pricing or transaction claims |

The Work page visibly separates the first three as **پروژه‌های اجرایی** and the latter three as **پروژه‌های مفهومی**. Keep this distinction in all portfolio markup. Missing JSON-LD on these pages is not, by itself, a defect.

### 2.2 Work / portfolio and Blog Hub listing

- `/work.html`: self-canonical; no JSON-LD. Recommended design is `CollectionPage` with two distinct `ItemList` collections matching the visible sections (executed projects vs concept showcases). Each list item should point to the matching Case Study URL and preserve its displayed name and category.
- `/blog.html`: self-canonical; no JSON-LD. A `Blog` or `CollectionPage` with an `ItemList`/blog-post references is reasonable only if the list exactly matches the current visible article links. Do not mark hidden, stale or non-linked articles.

### 2.3 Six priority Blog Hub articles

The three older priority articles and the three newer Blog Hub articles each contain one JSON-LD script. **All 6 scripts parsed successfully with JSON.parse; zero syntax errors.**

| Article | Parsed type(s) | Main checks |
|---|---|---|
| `/blog/business-growth-barriers.html` (Q-001) | `BlogPosting`, `BreadcrumbList` | Headline and canonical/mainEntityOfPage align; datePublished matches visible publication date; dateModified absent |
| `/blog/business-development-transformation-signs.html` (Q-002) | `Organization`, `BlogPosting`, `BreadcrumbList` | Article mainEntityOfPage matches canonical; visible author/date align |
| `/blog/why-smaller-competitors-get-more-customers.html` (Q-003) | `Organization`, `BlogPosting`, `BreadcrumbList` | Article mainEntityOfPage matches canonical; visible author/date align; JSON-LD image differs from OG/lead image, but prior owner-provided checks confirmed both assets HTTP 200 image/webp (see `Q003-SCHEMA-IMAGE-ASSET-CHECK-2026-12-09.md`) |
| `/blog/hazine-tarahi-site.html` | `BlogPosting` | Headline/H1, canonical/mainEntityOfPage and visible datePublished align; JSON-LD image matches OG image |
| `/blog/menu-online-ya-site-cafe.html` | `BlogPosting` | Headline/H1, canonical/mainEntityOfPage and visible datePublished align; JSON-LD image matches OG image |
| `/blog/sabt-kasbokar-google-map-neshan-balad.html` | `BlogPosting` | Headline/H1, canonical/mainEntityOfPage and visible datePublished align; JSON-LD image matches OG image |

For the three newer articles, `datePublished=2026-10-24` is visible in the page content. `dateModified` is absent on all three; no explicit modified date was found that justifies inventing one. The three JSON-LD image URLs equal their corresponding OG image URLs, but independent HTTP reachability of those three image assets was **not verified** in this run.

Publisher/author representation is not fully normalized across the six articles: some use inline Organization objects and others use a shared Organization `@id`; author is RAJ on five pages and a named Person on Q-003. The names shown on the pages support those author distinctions. Consider a stable RAJ Organization `@id` (for example `https://rajtm.ir/#organization`) and reference it consistently as publisher, without changing visible authorship.

### 2.4 Concept demo structured data

The following three captured demo pages each contain one syntactically valid JSON-LD script. Their main issue is semantic accuracy, not parsing.

**RI7-155 — Nova Pet**
- URL: `https://rajtm.ir/demos/nova-pet/`
- Schema: `LocalBusiness` + `PostalAddress`.
- Fields include a phone number, `priceRange`, Tehran address and `openingHours`.
- The same captured page calls itself a RAJ concept demo; its FAQ says the experience is demonstrative and real booking/payment does not occur. The associated Case Study says Nova Pet is not an operating business or a customer-delivered project.
- **Disposition:** confirmed mismatch between fictional demo purpose and operational LocalBusiness fields. Remove the business entity and unsupported operational fields in a separately approved change; represent the page as a demo `WebPage`/`CreativeWork` created by RAJ.

**RI7-156 — Pari Gold**
- URL: `https://rajtm.ir/demos/pari-gold/`
- Schema: `JewelryStore` + `PostalAddress`.
- Fields include a telephone, street address, opening hours and an Instagram `sameAs` URL.
- The associated Case Study explicitly labels Pari Gold a conceptual showcase. The demo content also says its live gold prices are simulated. No evidence in this review establishes a real store, address, operating hours or official Instagram identity for this concept.
- **Disposition:** confirmed mismatch against the portfolio's concept classification; remove the real-store entity and unverified contact/location/identity fields in a separately approved change. Use a demo `WebPage`/`CreativeWork` description instead.

**RI7-157 — Takapo**
- URL: `https://rajtm.ir/demos/takapo/`
- Schema graph: `Organization`, `WebSite`, `SearchAction` and `OnlineStore`.
- The schema description says it is a concept store/demo and `paymentAccepted` explicitly says simulation. The visible page also identifies itself as a client-side demo. However, `OnlineStore`/Organization can still be interpreted as a real merchant identity; the email uses the reserved `.example` domain and `sameAs` points to the general demos directory rather than a verified identity profile.
- **Disposition:** review required, not a confirmed syntax defect. Prefer a demo `WebPage`/`CreativeWork` with RAJ as creator; keep `WebSite`/SearchAction only if the actual demo search behavior is verified; remove `sameAs` and contact identity unless they identify the same real entity.

### 2.5 Optional page types

The following pages have no JSON-LD in the captured HTML. Absence is not a defect; use markup only if it adds accurate, useful semantics.

| Page | Recommended decision |
|---|---|
| Services | `Service` for the three visible service pillars can be justified if each service is described consistently; connect provider to the RAJ Organization entity. |
| Packages | A service/package catalog can be considered. Do not emit fixed-price `Offer` markup unless the base-price semantics, scope, currency and availability are explicit and maintained; the page says final price follows scope review. |
| Contact | `ContactPage` is appropriate. A `ContactPoint` may use the publicly displayed RAJ email only; do not invent a phone/address. |
| About | `AboutPage` and a single RAJ Organization entity are appropriate. Use only verified logo/official profile links; do not infer a legal name or address. |
| Process | Use `WebPage` if useful. Do not use `HowTo`: the page describes RAJ's service-delivery process, not reader instructions for completing a task. |

## 3. Validation performed and limitations

### Executed checks

- Reviewed six Case Study HTML files, Work, Blog Hub listing, five optional pages and the six priority article HTML files from the 2026-12-10 owner-provided capture.
- Parsed **9 JSON-LD scripts** with JavaScript `JSON.parse`: six BlogPosting-related scripts and three concept-demo scripts. Result: **9/9 valid JSON; 0 parse errors**.
- Compared title/H1, visible authorship/publication date, canonical URL, `mainEntityOfPage`, and JSON-LD image against OG image where present.
- Reviewed the three concept demo schemas against their visible disclosures and associated Case Study classification.
- Reused the prior Q-003 owner-provided asset test; did not repeat it.

### Not performed / unverified

- Google Rich Results Test and Schema.org Markup Validator were not executed. The available web reader exposed the validator's interactive input page but could not submit markup/URLs or return a validation result. **No Rich Results PASS or Schema.org Validator PASS is claimed.**
- Direct retrieval of the three new Blog Hub image URLs was inaccessible through the available read-only web path. Their URL equality with OG images is confirmed; HTTP status, crawlability and indexability are not.
- No Google Search Console enhancement report, URL Inspection result or structured-data manual-action state was accessed.
- The 2026-12-10 Production HTML/header captures are owner-provided. They are not represented as an independently initiated assistant-side crawl.
- JSON syntax validity does not prove semantic correctness, Google rich-result eligibility or appearance.

## 4. Recommended implementation order (approval required)

1. Resolve RI7-155 and RI7-156 first: remove fictitious LocalBusiness/JewelryStore identities and unsupported operational attributes from the concept demos.
2. Decide RI7-157's entity model; retain only verified demo website functionality and remove non-identity `sameAs`/placeholder contact fields.
3. Add a consistent, accurate `CollectionPage`/two-`ItemList` model to Work and a `Blog`/collection model to Blog Hub only after matching every item to visible links.
4. Add Article/CreativeWork + BreadcrumbList to executed Case Studies only if management wants it and exact visible fields are available. Model concept pages separately.
5. Review the optional types using the decisions in §2.5.
6. After approved source changes, parse JSON-LD again, run Google Rich Results Test for supported rich-result types, run Schema.org Markup Validator, verify referenced image URLs, and capture post-deployment HTML. Keep Production authorization under Issue #13.

**No Production change is authorized by this report.** The report closes the prioritized QA/design-review scope only; RI7-155–RI7-157 remain open for approved remediation/owner decision.

## 5. References

- Google Search Central — [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies): markup must represent visible content accurately; misleading or irrelevant data can make a page ineligible for rich results.
- Schema.org — [Markup Validator](https://validator.schema.org/): validator supports JSON-LD/RDFa/Microdata extraction, but no interactive test result was obtained in this run.
- Prior baseline: [SCHEMA-COVERAGE-TRIAGE-2026-12-09.md](SCHEMA-COVERAGE-TRIAGE-2026-12-09.md).


---

## 6. Activity 5 execution follow-up — owner decision gate (2026-12-12)

**Status: BLOCKED — technical review and remediation proposal completed; explicit owner/manager identity decisions are still required before an approved local patch can be finalized.**

### Source evidence rechecked

Re-read the three owner-provided demo HTML captures and their corresponding Case Study captures from `Task15-Priority-Audit-20261210-115124/html/`:

- `025-demos_nova-pet.html` and `014-case-studies_nova-pet_html.html`
- `027-demos_pari-gold.html` and `016-case-studies_pari-gold_html.html`
- `030-demos_takapo.html` and `015-case-studies_takapo_html.html`

The three demo captures each contain one parseable JSON-LD script. The three associated Case Study captures contain no JSON-LD. Their titles/descriptions and the prioritized QA review consistently identify the projects as concept showcases, not verified operating customer businesses. These are owner-provided Production captures dated 2026-12-10, not a fresh live crawl on 2026-12-12.

### Per-finding technical recommendation

| Finding | Current markup | Recommended semantic disposition | Approval still needed |
|---|---|---|---|
| RI7-155 Nova Pet | `LocalBusiness` with telephone, priceRange, Tehran address and openingHours | Remove the operating-business entity and unverified operational attributes. Represent the page as a concept `WebPage`/ `CreativeWork` created by RAJ; retain only verified page title, URL, description and image. | Confirm Nova Pet is a fictional concept demo and not a real operating business represented by this page. |
| RI7-156 Pari Gold | `JewelryStore` with telephone, priceRange, street address, openingHours and Instagram `sameAs` | Remove the real-store entity and unverified contact/location/social identity. Represent the page as a concept `WebPage`/ `CreativeWork` created by RAJ; retain only verified page-level facts. | Confirm Pari Gold is a fictional concept showcase and that the listed phone/address/Instagram must not identify an actual business. |
| RI7-157 Takapo | `Organization`, `WebSite`, `SearchAction`, `OnlineStore`; placeholder `.example` email and generic demos-directory `sameAs` | Remove the merchant/operating-organization identity and placeholder contact/social identity. Use a concept `WebPage`/ `CreativeWork` created by RAJ. Retain `WebSite` + `SearchAction` only if the hash search route and query behavior are confirmed to work as represented. | Confirm concept-only identity and whether the demo search route is functional and should be described in structured data. |

### Validation boundary

The JSON-LD payloads were extracted from the archived HTML and are syntactically valid JSON in the prior 9/9 parse check. This follow-up did not modify any source file, create a local patch, run Rich Results Test or Schema.org Validator, or deploy anything. No unsupported address, phone, opening hours, price, reviews, offer, inventory, availability or real-world merchant identity was invented.

### Owner decision required to proceed

Please confirm the following three decisions before a local-only patch is prepared:

1. Nova Pet: confirm concept-only representation; remove `LocalBusiness` and its operational attributes.
2. Pari Gold: confirm concept-only representation; remove `JewelryStore` and its unverified operational/social identity attributes.
3. Takapo: confirm concept-only representation; remove `Organization`/`OnlineStore` merchant identity and placeholder `.example` email/generic `sameAs`; state whether the demo search route is actually functional so the `SearchAction` can be retained or removed accurately.

**Acceptance remains OPEN/BLOCKED pending these decisions.** After approval, prepare local-only diffs, validate JSON syntax and Schema.org semantics against visible content, capture validator results where available, and request separate Production authorization. No Production change is authorized by this activity.


---

## 7. Activity 5 — approved local schema remediation (2026-12-12)

**Owner decision:** The owner explicitly confirmed that Nova Pet, Pari Gold and Takapo are concept-only demonstrations, not verified operating customer businesses. This approval authorizes preparation of local repository patches only; it does not authorize deployment or changes to Production.

### Applied patch artifacts

The original 2026-12-10 owner-provided HTML captures remain unchanged as evidence. Three proposed patched HTML copies were created:

- `activity5/patches/nova-pet.html` — source capture SHA `e213bd07e532ba0dd7d34f23a3a12b2a13645f4b`.
- `activity5/patches/pari-gold.html` — source capture SHA `d71cf638466f837cd43f8275f997cd079ac707c4`.
- `activity5/patches/takapo.html` — source capture SHA `e0d436390ee952ff3cf27c9bb6fca596a2978a1f`.

Each patch replaces its sole JSON-LD script with a minimal `WebPage` entity containing only the page name, concept-demo description, canonical URL, Persian language and page image URL. The page's existing visible HTML, title, canonical, robots directives, layout, assets and JavaScript were otherwise retained from the archived capture.

### Finding dispositions

- **RI7-155 Nova Pet:** `LocalBusiness` removed; telephone, priceRange, address and openingHours removed.
- **RI7-156 Pari Gold:** `JewelryStore` removed; telephone, priceRange, address, openingHours and Instagram `sameAs` removed.
- **RI7-157 Takapo:** `Organization`, `OnlineStore`, placeholder `.example` email, generic `sameAs`, `WebSite` and `SearchAction` removed. The archived evidence contains only the HTML reference to external JavaScript files, not their source or a runtime test. Therefore the hash search route was not proven functional and no `SearchAction` is asserted.

### Validation results

- Exactly one JSON-LD script found and replaced in each source capture: **3/3**.
- JSON parsed with `JSON.parse` after patch construction: **3/3 PASS**.
- Expected `@type=WebPage`, canonical URL and required page fields checked in each patched payload: **3/3 PASS**.
- Forbidden merchant/operating identity and unverified contact/social fields absent from all three patched JSON-LD payloads: **3/3 PASS**.
- The original source captures and all non-JSON-LD page markup were preserved in the patch copies.

### Validation limits and acceptance boundary

The patches are proposed source artifacts based on the 2026-12-10 owner-provided captures, not a fresh 2026-12-12 live fetch. Google Rich Results Test and Schema.org Validator were not run; no external validator PASS, rich-result eligibility or Search Console enhancement outcome is claimed. No browser/runtime test of Takapo's search route was possible from the archived HTML alone. The visible page copy of Pari Gold and Takapo still contains storefront/purchase-oriented language; the schema no longer claims a real merchant, but a separate content-copy review may be appropriate if the owner wants the visible demo disclaimer to be more prominent.

**Activity 5 status: COMPLETE for owner-approved local schema remediation and JSON syntax/semantic guard checks. Production deployment remains NOT AUTHORIZED and requires separate explicit approval plus live-page regression and external validation.**
