# Task 15 — Structured data / Schema.org coverage triage

**Date:** 2026-12-09  
**Evidence:** 2026-12-07 owner-run 32-page raw HTML capture, 2026-12-09 Q-001/Q-002/Q-003 reports, and the three Blog Hub article source files in the repository.  
**Scope:** Coverage and syntax triage only. No schema was changed or deployed.

## 1. Coverage in the 32-page sitemap snapshot

The 2026-12-07 page-audit.csv reports detected JSON-LD types for 12 of 32 URLs and no parse-error marker. Twenty URLs have no detected JSON-LD type in that snapshot.

### Pages with detected JSON-LD

| Page | Detected type(s) |
|---|---|
| Home | Organization |
| Cafe-Restaurant | Service |
| Q-001 — business growth barriers | BlogPosting; BreadcrumbList |
| Q-002 — business development transformation signs | Organization; BlogPosting; BreadcrumbList |
| Q-003 — smaller competitors | Organization; BlogPosting; BreadcrumbList |
| Tala Javaher demo | JewelryStore |
| Poulad demo | HealthClub; SportsActivityLocation; LocalBusiness; FAQPage |
| Nova Pet demo | LocalBusiness |
| Mafia demo | EntertainmentBusiness; SoftwareApplication |
| Pari Gold demo | JewelryStore |
| Aadin demo | Restaurant |
| Takapo demo | Organization; WebSite; OnlineStore |

### Pages with no detected JSON-LD in that snapshot

- Services, Work, Blog Hub, Packages, Process, About, Contact and Playground.
- Lumea demo.
- Five older Blog Hub articles: business-website-type-guide, logo-visual-identity-branding-difference, crm-what-is-when-business-needs-it, business-process-automation-guide and website-customer-acquisition-conversion-guide.
- Six Case Studies: Rafting Parsi, Raika, Hamisa, Nova Pet, Takapo and Pari Gold.

Absence of JSON-LD is not automatically a technical defect. Structured data should be added only where a page has a clear, accurate entity/content type and the underlying claims can be supported.

## 2. Q-001 / Q-002 / Q-003 source-level review

- Q-001: one JSON-LD script parsed successfully in the owner capture; BlogPosting and BreadcrumbList are present. datePublished exists; dateModified is absent. Publisher is represented as an inline Organization. These are policy observations, not confirmed defects.
- Q-002: one JSON-LD script parsed successfully; BlogPosting mainEntityOfPage matches the self-canonical. Existing report records Organization, BlogPosting and BreadcrumbList.
- Q-003: one JSON-LD script parsed successfully; BlogPosting mainEntityOfPage matches the self-canonical. Existing report records Organization, BlogPosting and BreadcrumbList. Its image URL differs from OG/first article image, but both assets were owner-tested HTTP 200/image-webp; no patch is indicated by the URL difference alone.

Detailed capture and source findings are in Q001-Q003-VALIDATION-2026-12-09.md and Q003-SCHEMA-IMAGE-ASSET-CHECK-2026-12-09.md.

## 3. Three newer Blog Hub articles

Each repository source file has one JSON-LD script that parses as JSON and declares BlogPosting. For all three:
- headline matches the page article title;
- mainEntityOfPage matches the article's self-canonical;
- datePublished is 2026-10-24;
- author is represented as Organization “راژ”;
- publisher is Organization “راژ” with the RAJ logo.

The three pages are:
- /blog/hazine-tarahi-site.html
- /blog/menu-online-ya-site-cafe.html
- /blog/sabt-kasbokar-google-map-neshan-balad.html

dateModified is absent in all three source objects. This is a consistency/policy review item, not automatically a defect. The current live JSON-LD and image asset status have not been independently recaptured. These three pages are also absent from the 2026-12-07 sitemap snapshot and are tracked separately as RI7-151–RI7-153.

## 4. Recommended Schema review priorities

| Priority | Page family | Suggested review | Guardrail |
|---|---|---|---|
| High | Six Case Studies | Consider Article or CreativeWork plus BreadcrumbList, with accurate headline, author/publisher, dates, image and mainEntityOfPage | Do not invent customer outcomes, reviews or performance metrics. Keep executed client work distinct from conceptual showcases. |
| High | Work / portfolio page | Consider CollectionPage or ItemList for the actual portfolio categories and linked entries | Preserve executed-project vs concept-showcase categorization. Do not mark concept demos as client-delivered projects. |
| Medium | Services page | Review whether Service and Organization entities accurately describe the actual offered service categories | Avoid generic or duplicated schema that does not match visible page content. |
| Medium | Blog Hub | Consider Blog or CollectionPage and ItemList if the visible article collection is stable | The structured list must match visible links and current sitemap coverage. |
| Medium | Packages page | Consider Service/Offer only if package scope, price and availability are explicit and maintained | Do not invent price, currency, availability or offer details. |
| Low | Contact / Process / About | Consider ContactPage, AboutPage or WebPage plus BreadcrumbList only where useful | These types are optional; do not add markup just to increase coverage. |
| Low | Playground / Lumea demo | Review intent and indexability before schema work | Do not prioritize demo-only schema over commercial/service and editorial pages. |

## 5. Acceptance and next steps

- Current triage is complete for the captured 32-page set and the three newer article source files.
- Q-001/Q-002/Q-003 structured data is syntactically valid in the available captures; no automatic patch is indicated.
- Twenty of 32 captured pages have no detected JSON-LD. This is a coverage observation, not a list of twenty confirmed defects.
- Six Case Study pages and Work/Blog Hub are the highest-value candidates for a controlled schema design review.
- Before any schema patch: establish visible-content parity, entity identifiers, date/image validity, canonical alignment, rich-result eligibility and exact before/after diff. Test locally and obtain explicit Production approval through Issue #13.
- No Production schema changes, indexing requests or Rich Results/URL Inspection claims were made.

**Status:** T-SEO-012 progressed to coverage triage and prioritized review recommendations; implementation and Google validation remain open.
