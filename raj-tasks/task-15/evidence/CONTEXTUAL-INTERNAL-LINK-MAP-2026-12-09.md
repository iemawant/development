# Task 15 — Contextual internal-link recommendation map

**Date:** 2026-12-09  
**Scope:** T-SEO-010 / T-SEO-019. Recommendation-only analysis based on the 2026-12-07 same-host link inventory and the captured HTML/content of priority pages, three Blog Hub articles and six Case Studies.  
**Change status:** No links were edited or deployed.

## 1. Current link architecture observed

The 2026-12-07 capture contains 764 same-host anchor rows from 29 source pages. The important relationships observed in the raw HTML include:

- Blog Hub links to Q-001, Q-002, Q-003 and the other existing articles. It also links twice to each of three additional articles: Hazine Tarahi Site, Menu Online or Cafe Website, and Sabt Kasbokar on Maps. Those three articles are absent from the captured sitemap and are separately tracked in RI7-151–RI7-153.
- Q-001 links to the website customer-acquisition guide, visual-identity guide, CRM guide and business-process-automation guide.
- Q-002 links to the business-process-automation guide, visual-identity guide, website customer-acquisition guide, Process and Services.
- Q-003 links to the website customer-acquisition guide, visual-identity guide, CRM guide, Process and Services.
- Services links to Cafe-Restaurant, Packages, Work, Process, Blog Hub and Contact. The captured Services page has no direct contextual link to the individual case-study pages.
- Cafe-Restaurant links to Services, Packages, Work and Contact. The captured page has no direct link to the Raika or Hamisa case studies.
- All six Case Study pages link back to Work and to relevant Services anchors, plus Contact. Their inbound links are mostly from Work: Rafting Parsi, Raika, Hamisa, Takapo and Pari Gold each have one inbound Work link; Nova Pet has an additional inbound link from its demo.
- The six Case Studies are not all equivalent evidence types. Rafting Parsi, Raika and Hamisa describe executed client projects. Nova Pet, Takapo and Pari Gold explicitly identify themselves as conceptual showcases, not operational customer projects. Internal-link labels and surrounding sections should preserve that distinction.

## 2. Recommended contextual link map

| Source page | Recommended destination | Suggested anchor / placement | Rationale | Priority |
|---|---|---|---|---|
| Cafe-Restaurant service page | /case-studies/raika.html | «مطالعه موردی منوی دیجیتال کافه رایکا» in the section describing restaurant/cafe work | Direct match: Raika's case study covers a cafe website and digital menu | High |
| Cafe-Restaurant service page | /case-studies/hamisa.html | «مطالعه موردی وب‌سایت چندبخشی و هویت بصری باغ همیسا» in the project examples section | Direct match: Hamisa is a multi-section restaurant/food venue with brand identity and website work | High |
| Services page | /case-studies/rafting-parsi.html | «نمونه اجرای وب‌سایت برای کسب‌وکار گردشگری» within Digital presence examples | Demonstrates a real tourism website use case, distinct from cafe/restaurant | Medium |
| Q-001 — business growth barriers | Q-002 and Q-003 | Contextual links in the sections about diagnosing growth barriers and customer acquisition | Connects growth diagnosis with signs of transformation and competitor/customer acquisition | Medium |
| Q-002 — business transformation signs | Q-001 and Q-003 | Links near the self-assessment / decision-map section | Connects change signals to growth barriers and market/customer acquisition problems | Medium |
| Q-003 — smaller competitors | Q-001 and Q-002 | Links near the section about identifying the real customer-acquisition bottleneck | Connects competitor performance to broader growth and business-change diagnosis | Medium |
| Hazine Tarahi Site article | /services.html and /packages.html | Links near the comparison of scope, deliverables and continuing costs | Helps readers move from price research to service scope and package comparison | High |
| Hazine Tarahi Site article | /blog/business-website-type-guide.html | Link near the discussion of scope and website type | Website type is a key driver of price and project scope | Medium |
| Menu Online or Cafe Website article | /cafe-restaurant.html | «راهکار طراحی سایت و منوی دیجیتال کافه و رستوران» near the decision between a menu service and a full site | Direct service match | High |
| Menu Online or Cafe Website article | /case-studies/raika.html | «نمونه اجرای منوی دیجیتال برای کافه رایکا» in the section comparing implementation options | Provides a real cafe example; anchor should describe the actual project | High |
| Menu Online or Cafe Website article | /blog/hazine-tarahi-site.html | Link near the section on choosing a full site | Supports readers evaluating the cost implications of a larger site | Medium |
| Sabt Kasbokar Maps article | /services.html | Link in the section about a broader digital presence beyond map listings | Helps distinguish listing/profile setup from a complete digital presence | Medium |
| Sabt Kasbokar Maps article | /blog/website-customer-acquisition-conversion-guide.html | Link where the article discusses how map listings and a website contribute to discovery/conversion | Connects local discovery to the full customer journey | Medium |
| Sabt Kasbokar Maps article | /blog/business-growth-barriers.html | Link in the discussion of visibility and customer acquisition | Gives readers a broader diagnostic framework without implying map registration guarantees growth | Low |

## 3. Treatment of conceptual showcases

The Nova Pet, Takapo and Pari Gold pages explicitly describe themselves as conceptual showcases, not delivered client projects or operational businesses. Preserve the existing links from their case-study pages to their corresponding live demos and Work concept-showcase section. Do not place them in the same visual or editorial grouping as executed client case studies without a clear “پروژه مفهومی / Concept Showcase” label.

The current source already includes relevant demo links:
- Nova Pet case page → /demos/nova-pet/
- Takapo case page → /demos/takapo/
- Pari Gold case page → /demos/pari-gold/

No additional link is needed merely to increase link count.

## 4. Implementation guardrails

1. These are recommendations, not implemented links. Do not edit Production HTML or deploy from this map.
2. Before implementation, confirm each proposed destination returns the expected HTTP status and has a stable canonical.
3. Use one descriptive, context-appropriate link per meaningful relationship; avoid repeating exact-match anchors unnaturally or adding sitewide links solely to increase counts.
4. Preserve the distinction between executed customer work and conceptual demos.
5. After any approved local patch, provide exact file paths, before/after diff, link-destination test, rendered/mobile visual check and rollback source. Production deployment requires separate explicit authorization through Issue #13.
6. Reconcile the three candidate sitemap omissions separately; adding an internal link does not replace sitemap validation.

## 5. Acceptance status

- Contextual link relationships were reviewed against the captured HTML and case-study content.
- A prioritized recommendation map is now documented.
- No links were changed; no Production, sitemap or robots settings were modified.
- T-SEO-010 / T-SEO-019 are **recommendation-ready**, pending management review and any subsequent authorized implementation.
