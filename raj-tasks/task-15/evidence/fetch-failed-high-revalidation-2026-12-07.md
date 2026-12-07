# Task 15 — Revalidation of the three original high-priority fetch failures

**Review date:** 2026-12-07  
**Evidence date:** 2026-12-03 capture (not a new 2026-12-07 live request)  
**Scope:** RI7-001, RI7-002, RI7-003 only.

## Result

The original RAJ Intelligence snapshot (2026-11-29) recorded three `fetch_failed` findings with no HTTP response. The later owner-run 27-URL follow-up capture, dated 2026-12-03, includes all three URLs and records **27/27 HTTP 200, 27/27 zero redirects, CurlExit=0**. The requested and final URLs match for all 27 captured requests.

| Finding | URL | Original snapshot | Follow-up capture | Assessment |
|---|---|---|---|---|
| RI7-001 | https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html | fetch_failed / no response | HTTP 200, no redirect | Not reproduced in 2026-12-03 capture |
| RI7-002 | https://rajtm.ir/demos/chaapkhoneh/ | fetch_failed / no response | HTTP 200, no redirect | Not reproduced in 2026-12-03 capture |
| RI7-003 | https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/ | fetch_failed / no response | HTTP 200, no redirect | Not reproduced in 2026-12-03 capture |

## Evidence references

- [27-URL follow-up validation report](followup-27url-validation-2026-12-03.md)
- [Task 15 follow-up capture archive](../../task15/Task15-Followup-20261203-121803.zip)
- [Original RAJ Intelligence report](../../RAJ-Intelligence/RAJ-Intelligence7.0-report.json)

## Classification and limits

- These three findings should no longer be treated as confirmed current HTTP outages based on the later capture.
- The original crawler failure's root cause is **unknown**. The original RAJ Intelligence request/error logs were not available in the evidence reviewed here; a later HTTP 200 does not explain why the earlier crawler request failed.
- This is not a new live test on 2026-12-07. Direct requests to the three URLs from the current assistant web environment were inaccessible, so no current-day HTTP status is claimed.
- The follow-up capture does not settle separate canonical/indexability questions. In particular, the Chaapkhoneh canonical target and the Raj Industrial cross-domain canonical require their own intent/equivalence review.
- No Production files, settings, sitemap, robots, canonical directives, or Issue status were changed.

## Next action

Keep the three historical fetch failures classified as **not reproduced in the later capture**, with root cause unknown. Re-run a low-rate request only if a new failure is observed or the original crawler logs become available. Continue the separate canonical review for RI7-002 and RI7-003.
