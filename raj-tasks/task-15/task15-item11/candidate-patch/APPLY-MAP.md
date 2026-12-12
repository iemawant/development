# Item 11 Candidate Patch — File Mapping

These are isolated candidate HTML files built from the owner-provided 2026-12-10 enriched capture. They are **not** deployed website files.

| Candidate file | Intended local site path |
|---|---|
| `cafe-restaurant-candidate.html` | `/cafe-restaurant.html` |
| `services-candidate.html` | `/services.html` |
| `blog_business-development-transformation-signs-candidate.html` | `/blog/business-development-transformation-signs.html` |
| `blog_business-growth-barriers-candidate.html` | `/blog/business-growth-barriers.html` |
| `blog_hazine-tarahi-site-candidate.html` | `/blog/hazine-tarahi-site.html` |
| `blog_menu-online-ya-site-cafe-candidate.html` | `/blog/menu-online-ya-site-cafe.html` |
| `blog_sabt-kasbokar-google-map-neshan-balad-candidate.html` | `/blog/sabt-kasbokar-google-map-neshan-balad.html` |
| `blog_why-smaller-competitors-get-more-customers-candidate.html` | `/blog/why-smaller-competitors-get-more-customers.html` |

## Safe test procedure

1. Make a separate, isolated copy of the current local site. Do not overwrite the only working copy and do not use the Production host.
2. Copy each candidate file to its mapped path in that isolated copy, replacing only the corresponding local test file.
3. Confirm that all 12 target destination pages exist in the local copy or are otherwise available to the local test environment.
4. Run the local HTTP checks for all 8 source pages and 12 destinations. Confirm the 18 paragraph links resolve to the intended destination URLs and that no unexpected redirects or canonical changes were introduced.
5. Review each source page at desktop and mobile widths. Check keyboard navigation, visible focus, meaningful link text and logical tab order.
6. Save screenshots and the raw local test output under this Item 11 evidence folder.

**Important:** the previous local backup is unavailable. These candidate files are derived from the preserved live capture and must not be treated as a verified rollback source. No Production deployment is authorized.
