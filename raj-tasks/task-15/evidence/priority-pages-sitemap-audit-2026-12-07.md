# Task 15 — Priority pages and sitemap/robots audit preparation

**Prepared:** 2026-12-07  
**Execution status:** Script committed; not yet executed against Production from the owner's Windows environment.

## Why this is the next independent work package

The latest Issue #15 comments confirm the following work is already reported complete:
- Classic: the owner applied the one-H1 correction and reported a live browser check with exactly one visible H1.
- Ivan: the current source review and owner-provided HTTP, sitemap and route/browser checks support the Ivan-specific audit PASS.
- Three Blog Hub articles: source changes were tested and owner-reported as deployed and visually checked.
- The five placeholder canonical fixes and Lumea/Tala/Khaneh-Gard updates have separate evidence and owner-reported/live checks.

The next remaining work that does not require an unresolved indexation-policy decision is the main-site/sitemap/robots audit.

## Read-only script

Script: [task15-priority-pages-sitemap-audit.ps1](../scripts/task15-priority-pages-sitemap-audit.ps1)

It captures:
- Home, Services, Work and Blog Hub.
- Q-001 (/blog/business-growth-barriers.html), as identified in the Task 12 HTTP baseline.
- Q-003 (/blog/why-smaller-competitors-get-more-customers.html), as identified in Issue #15.
- URLs listed by the current sitemap, up to 500 targets.
- robots.txt, sitemap.xml, response headers, status, final URL and redirect count.
- Raw HTML indicators: title, description, canonical count/value, meta robots, X-Robots-Tag, H1 count/text, JSON-LD types, image alt omissions, and same-host anchor inventory.

The script writes all output to a timestamped Desktop folder. It does not modify Production files or settings.

## Scope gaps intentionally not guessed

- Q-002's exact URL was not identified in the Task 12/15 records reviewed. The script does not invent a mapping.
- The six "featured case studies" are not enumerated in the available Task 12/15 evidence. The script exports same-host links found on Work and crawls sitemap-listed URLs; the six priority items must be selected from that real link inventory or the approved backlog.
- If a featured project is linked from Work but absent from sitemap, it will appear in same-host-links.csv but will not automatically be fetched by this script. Add only confirmed selected URLs to a follow-up run after reviewing that inventory.

## Run and return

Download the script from GitHub to the owner's Windows Desktop, then run:

~~~powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\Desktop\task15-priority-pages-sitemap-audit.ps1"
~~~

Return the generated folder (or at minimum README.txt, robots.txt, sitemap.xml, robots-directives.txt, page-audit.csv, same-host-links.csv, priority-sitemap-coverage.csv, and relevant HTML/header captures) for analysis.

## Limitations

- This is regex-based parsing of raw HTML, not rendered DOM.
- It does not provide mobile screenshots, visual regression, Core Web Vitals/Lighthouse, Search Console, Google indexation state, or rich-results validation.
- It does not decide whether noindex on Tala Javaher pages is intentional.
- No current Production HTTP result is claimed by this preparation document.

## Execution results and follow-up — 2026-12-07

The owner supplied the audit output folder `Task15-Priority-Audit-20261207-160026`. Its README records 32 unique sitemap URLs, zero duplicate sitemap loc entries, and 32 audited targets. The page audit reports HTTP 200 and zero redirects for all 32 targets. Six case studies linked from Work were identified and all six appear in sitemap. Detailed reconciliation is in [priority-audit-followup-canonical-alt-work-2026-12-07.md](priority-audit-followup-canonical-alt-work-2026-12-07.md).

After the capture, the owner reports local-tested changes deployed to Production for four duplicate canonical pages and the Mafia self-canonical. These are owner-confirmed but the capture itself is pre-change and must not be treated as post-deploy proof.

Q-002 remains unresolved after searching Task 15 records and Issue #15 comments. The 21 empty-alt counters require context-sensitive review; most are likely decorative/redundant, while two dynamic modal placeholders need runtime JS inspection.
