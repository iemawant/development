# Task 15 — Priority audit script scope update

**Date:** 2026-12-09  
**Purpose:** Prepare the next owner-run read-only capture in line with Arshia's 2026-12-09 direction.

## Changes committed

The existing script `scripts/task15-priority-pages-sitemap-audit.ps1` was updated in two commits:

- `933865762a1cb3efa347678f24b25595741ae074` — add Q-002 and six explicit case-study targets; derive priority keys and coverage rows from the same authoritative list; remove the obsolete note that Q-002 was unknown.
- `2ed1730d3866d9d49d0e05d7dc1c2a5cec75da4e` — correct the six case-study paths to the actual URLs established from the Work-page link inventory.

## Explicit priority target set

1. Home: `https://rajtm.ir/`
2. Services: `https://rajtm.ir/services.html`
3. Work: `https://rajtm.ir/work.html`
4. Blog Hub: `https://rajtm.ir/blog.html`
5. Q-001: `https://rajtm.ir/blog/business-growth-barriers.html`
6. Q-002: `https://rajtm.ir/blog/business-development-transformation-signs.html`
7. Q-003: `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html`
8. Case Study — Rafting Parsi: `https://rajtm.ir/case-studies/rafting-parsi.html`
9. Case Study — Raika: `https://rajtm.ir/case-studies/raika.html`
10. Case Study — Hamisa: `https://rajtm.ir/case-studies/hamisa.html`
11. Case Study — Nova Pet: `https://rajtm.ir/case-studies/nova-pet.html`
12. Case Study — Takapo: `https://rajtm.ir/case-studies/takapo.html`
13. Case Study — Pari Gold: `https://rajtm.ir/case-studies/pari-gold.html`

The script audits these explicit targets even if one is absent from sitemap, plus all URLs discovered in the sitemap, with the existing maximum of 500 unique targets and two-second pauses between page requests.

## Output and controls

The script continues to capture:
- HTTP status, final URL and redirect count;
- title, description, canonical count/value;
- meta robots and response `X-Robots-Tag`;
- raw-HTML H1 count/text, image count and empty-alt count;
- JSON-LD types/parse status;
- same-host links and sitemap membership;
- raw HTML and response headers.

The priority sitemap coverage CSV now covers all 13 explicit targets, not only the six original core URLs. The page audit still includes sitemap-discovered URLs as well.

## Important limitations

- This is a raw-HTML/headers audit. It does not replace rendered DOM, Search Console URL Inspection, field/lab Core Web Vitals, mobile visual checks, or browser accessibility testing.
- HTTP 200, canonical presence, and sitemap membership do not prove Google indexation.
- The six case-study paths are taken from the existing Work-link inventory evidence dated 2026-12-07; this update does not claim a fresh Production test.
- No Production content, robots rules, sitemap, indexation state, or Issue status was changed.
- No new HTTP capture has yet been run against the updated script. Results remain pending the owner's Windows execution.

## Next action

Run the updated script from Windows and return the generated output folder/ZIP. Analyze the actual capture before changing findings or claiming current live status.
