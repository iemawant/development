# Q-003 — JSON-LD image asset availability check

**Date:** 2026-12-09  
**Evidence source:** PowerShell/curl output supplied by the site owner  
**Scope:** Read-only GET checks of the two image URLs referenced by Q-003. No site files or metadata were changed.

| URL | HTTP | Final URL | Content-Type | Downloaded bytes |
|---|---:|---|---|---:|
| https://rajtm.ir/assets/img/blog-pic/smaller-competitors-customer-acquisition.webp | 200 | Same as requested | image/webp | 79,960 |
| https://rajtm.ir/assets/img/blog-pic/why-smaller-competitors-get-more-customers.webp | 200 | Same as requested | image/webp | 71,760 |

## Interpretation

Both image assets are reachable and return valid WebP responses. The JSON-LD `BlogPosting.image[0]` URL differs from the page's `og:image` and first article image URL, but the differing URL is not broken. This discrepancy alone does not establish invalid structured data: the Schema image may be an additional valid image.

**Disposition:** asset availability check PASS; no Production patch indicated by the available evidence. Preserve both URLs unless a separate content/SEO policy decision establishes that the Schema should use only the OG/lead image.

The earlier RAJ Intelligence `fetch_failed` for Q-003 remains historically unexplained. Current HTTP 200 and image asset checks do not identify the original crawler failure cause.

## Limitations

The owner supplied the curl output; this is not an independently executed assistant-side live request. No Google Rich Results Test, Search Console inspection, image visual review, or full structured-data validation was performed in this check.
