# Task 15 — Visual and internal-link QA checklist

Date: 2026-12-03  
Scope: read-only browser verification after the five live canonical corrections.

## A. Five corrected demo pages

- [ ] https://rajtm.ir/demos/dig-e-aval/
- [ ] https://rajtm.ir/demos/dig-e-aval/menu.html
- [ ] https://rajtm.ir/demos/khanehno/
- [ ] https://rajtm.ir/demos/khaneh-gard/
- [ ] https://rajtm.ir/demos/watch-gallary/

For each page:
- [ ] Page renders fully; no blank section, broken layout, or browser console error visible.
- [ ] Header, logo, hero, primary content, footer, and responsive navigation are present.
- [ ] Images and fonts load; no broken-image icon or missing stylesheet.
- [ ] Main CTA and one representative internal navigation link open the intended destination.
- [ ] No link unexpectedly leaves rajtm.ir unless that destination is intentional.
- [ ] Mobile viewport does not introduce horizontal overflow or hide primary actions.
- [ ] The page content matches the intended demo identity. Khanehno and Khaneh-Gard are separate sites and must not be conflated.

## B. Outstanding H1 findings

- [ ] /blog/hazine-tarahi-site.html — compare visible title with all H1 elements; identify duplicated template/content source.
- [ ] /blog/menu-online-ya-site-cafe.html — same.
- [ ] /blog/sabt-kasbokar-google-map-neshan-balad.html — same.
- [ ] /demos/ivan/ — inspect all H1 elements and rendered title.
- [ ] /demos/cherie/, /demos/classic/, /demos/khaneh-gard/, /demos/mahrokh/ — determine whether a meaningful visible primary heading is actually absent.

Do not remove or add headings solely to force H1 count to one. Confirm semantic hierarchy and visible design first.

## C. Indexability findings

- [ ] /demos/khaneh-gard/ — inspect meta robots and X-Robots-Tag; canonical self-reference does not override noindex.
- [ ] /demos/tala-javaher/about.html
- [ ] /demos/tala-javaher/contact.html
- [ ] /demos/tala-javaher/gems.html
- [ ] /demos/tala-javaher/shop.html

For each Tala Javaher page, confirm whether it is intended to be indexed or intentionally excluded with the site owner. Do not remove noindex without that decision.

## D. Browser evidence

For every failed or questionable check, capture:
- URL and timestamp (local time + timezone)
- Desktop/mobile viewport
- Screenshot or concise screen recording
- Expected vs actual result
- Link destination and whether it opened
- Console/network error text, if any (no cookies, tokens, or private data)

## E. Stop conditions

Stop and record the page as BLOCKED if:
- A canonical differs from the already-tested expected value.
- A page returns a non-200 response or unexpected redirect.
- A primary internal link leads to an unrelated page or error.
- A visual regression is apparent.
- The intended indexation policy is unknown.

No Production edits, robots/sitemap changes, index requests, or restoration operations are part of this checklist.