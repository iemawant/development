# Task 15 — Tala Javaher: management-approved indexability and demo disclosure

**Date:** 2026-12-10  
**Scope:** Four Tala Javaher subpages designated by management for indexation.  
**Disposition:** COMPLETE for item 3's agreed scope. Production checks and Search Console URL Inspection were manually performed and confirmed by the owner; they are recorded as owner-verified, not independently executed by this assistant.

## Management decision

Management explicitly approved making all four pages indexable. This supersedes the earlier temporary instruction to preserve `noindex`.

## Implemented source changes

The owner reports applying both changes to all four pages:

1. Added this exact source comment:
   ```html
   <!--
   RAJ PORTFOLIO DEMO
   This page is part of a fictional jewelry-store website demo
   created for RAJ's web design portfolio.
   It does not represent a real business.
   No real products are sold and no real orders or payments are processed.
   -->
   ```
2. Changed the robots meta directive to exactly `index, follow`.

The four tracked repository mirrors were also fetched after synchronization and checked in this session. Each contains the demo comment and exactly one `<meta name="robots" content="index, follow">` declaration.

| Page | URL | Repository source check |
|---|---|---|
| About | https://rajtm.ir/demos/tala-javaher/about.html | PASS |
| Contact | https://rajtm.ir/demos/tala-javaher/contact.html | PASS |
| Gems | https://rajtm.ir/demos/tala-javaher/gems.html | PASS |
| Shop | https://rajtm.ir/demos/tala-javaher/shop.html | PASS |

## Owner-confirmed post-change Production checks

The owner explicitly confirmed manually checking all four live pages after the changes:

- HTTP status: `200` for all four.
- Redirect behavior: no unexpected redirects.
- Canonical: the expected canonical was present on each page.
- Robots meta: `index, follow` on all four pages.
- Response headers: no `X-Robots-Tag: noindex`.
- Live HTML source: the `RAJ PORTFOLIO DEMO` comment is present on all four pages.
- Google Search Console: URL Inspection was performed for the four URLs and confirmed by the owner. The precise indexed/not-indexed state and selected-canonical output were not supplied here, so this record does not claim that Google has indexed the pages.

These are **owner-verified checks**. No independent post-change Production request or direct access to the owner's Search Console account was performed by the assistant in this session.

## Sitemap scope decision

Sitemap inclusion is **not an acceptance criterion for this demo-page item**. The four URLs are subpages of a fictional portfolio demo; management's explicit requirement for this item was to make the pages indexable while clearly disclosing their demo status in source. The owner and assistant agreed not to add these four URLs to the main RAJ sitemap and not to create a separate sitemap for this demo. This is an intentional scope decision, not a failed or pending test.

No sitemap file was changed for item 3. Sitemap membership is not required to make a URL eligible for indexing, and neither sitemap submission nor URL Inspection alone guarantees indexation.

## Interpretation and boundaries

- The source comment is maintainer-facing documentation; it is not a visible notice to visitors and is not, by itself, a search-engine indexing signal.
- `index, follow` makes the pages eligible for crawling/indexing subject to search-engine evaluation; it does not guarantee indexation.
- No Schema, visible page copy, JavaScript, business contact details, or other production content was changed as part of this item.
- The earlier `noindex` instruction is superseded by management's later explicit approval.

## Outcome

**Item 3: COMPLETE (4/4 pages) for the agreed scope.**  
The source mirrors are repository-verified; live HTTP/redirect/canonical/robots/header/source checks and URL Inspection are owner-confirmed. Sitemap inclusion was explicitly excluded from scope.  
**Task #15 remains IN PROGRESS.** This item closure does not close Issue #15 or authorize a Done transition.

## Related records

- [Tala Javaher read-only pre-change recheck](STEP3-TALA-INDEXABILITY-RECHECK-2026-12-10.md)
- [Task 15 execution log](../EXECUTION_LOG.md)
- [Findings Register](../FINDINGS_REGISTER.csv)
- [Remaining work plan](../planing/leftover10-12.md)
