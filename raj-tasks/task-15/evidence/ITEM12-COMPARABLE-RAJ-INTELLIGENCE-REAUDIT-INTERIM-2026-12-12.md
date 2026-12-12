# Task 15 — Item 12: Comparative RAJ Intelligence Re-audit (Interim Analysis)

**Review date:** 2026-12-12  
**Status:** IN PROGRESS — historical comparison and latest available priority-capture review completed; fresh full RAJ Intelligence run is still required.  
**Production changes:** None. All reviewed captures are read-only.  
**Issue comments / Team Board:** None posted.

## 1. Executive conclusion

A complete, current, comparable RAJ Intelligence re-audit cannot be claimed yet. The repository contains two historical full RAJ Intelligence JSON exports (2026-11-29 and 2026-12-02) and a later owner-run 53-target read-only priority/sitemap capture (2026-12-10). The latter is a different PowerShell capture workflow, not a fresh RAJ Intelligence full crawl.

This review therefore:
1. Parsed and compared both available full RAJ Intelligence exports.
2. Reconciled their stable URL set, status changes, finding-signature changes and configuration differences.
3. Reviewed the latest available 53-target raw HTML/HTTP capture and compared its coverage to the original 189-URL baseline.
4. Identified resolved/rechecked findings and a new group of 18 duplicate-H1 candidates outside the original baseline.
5. Preserved all evidence limitations and defined the remaining requirement for Item 12 acceptance.

**Item 12 remains IN PROGRESS.** A new full JSON export from the local RAJ Intelligence 7.0 application, run against `https://rajtm.ir/` with a 500-page cap, is still needed. The assistant cannot launch the user's Windows-local RAJ Intelligence application from this session. No different crawler is being represented as an equivalent replacement.

## 2. Source artifacts and provenance

| Artifact | Date / identity | Scope and role |
|---|---|---|
| `RAJ-Intelligence7.0-report.json` | 2026-11-29 10:26:32 UTC; SHA `10bd7f07387a00f58ca396a760272608390b9c1d` | Original 189-URL full-crawl baseline |
| `reports/audit (2).json` | 2026-12-02 08:18:29 UTC; SHA `4ff7e68072c4df5380f89c48db1da196092876c1` | Second historical 189-URL RAJ Intelligence run |
| `Task15-Priority-Audit-20261210-115124/` | 2026-12-10 11:53:37 +03:30 | Owner-run read-only PowerShell capture of 53 targets (16 priority core + 37 sitemap-discovered), not a full RAJ Intelligence run |
| `scripts/task15-priority-pages-sitemap-audit-final-candidates-v2.ps1` | Repository blob SHA `f1c5435837ff11dea76b3d160a78f29b98470067` | PowerShell 5.1-compatible priority/sitemap capture script; not the RAJ Intelligence engine |

Both full JSON exports report `tool_version=raj-local/0.9`, while their filename/UI context identifies the application as RAJ Intelligence 7.0. This discrepancy remains unresolved. It must be recorded in the next run rather than silently treating the internal engine string as 7.0.

## 3. Historical full-crawl comparison

### 3.1 Run-level metrics

| Metric | Baseline: 2026-11-29 | Run 2: 2026-12-02 | Delta |
|---|---:|---:|---:|
| Discovered URLs / snapshot records | 189 | 189 | 0 |
| Requests | 202 | 209 | +7 |
| HTTP 200 | 180 | 175 | -5 |
| HTTP 301 | 6 | 6 | 0 |
| No status (0) | 3 | 8 | +5 |
| Total tool findings | 134 | 140 | +6 |
| High / Medium / Review | 3 / 4 / 127 | 8 / 4 / 128 | +5 / 0 / +1 |

The URL set is identical: 189/189 URLs are shared, with zero URLs unique to either run. This permits a URL-level historical comparison, but not a claim that either run is current as of 2026-12-12.

### 3.2 Finding-type comparison

| Finding type | 2026-11-29 | 2026-12-02 | Delta |
|---|---:|---:|---:|
| fetch_failed | 3 | 8 | +5 |
| h1_missing | 4 | 4 | 0 |
| h1_multiple | 4 | 4 | 0 |
| redirected | 6 | 6 | 0 |
| canonicalised | 106 | 107 | +1 |
| canonical_missing | 6 | 6 | 0 |
| noindex | 5 | 5 | 0 |
| **Total** | **134** | **140** | **+6** |

These are crawler findings, not counts of confirmed defects.

### 3.3 Stable-identity reconciliation

The two runs share all 189 URL records. Eleven URL status values changed between runs:

- **3 previous status=0 records became HTTP 200 in run 2:**
  - `/blog/why-smaller-competitors-get-more-customers.html`
  - `/demos/chaapkhoneh/`
  - `/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/`

- **8 previous HTTP 200 records became status=0 in run 2:**
  - `/blog/logo-visual-identity-branding-difference.html`
  - `/demos/chipu/`
  - `/demos/mafia/`
  - `/demos/niniland/`
  - `/demos/peperonpaz/`
  - `/demos/rajico/`
  - `/demos/takapo/`
  - `/demos/tanorio/`

Finding-signature comparison (identity = kind + URL + target):
- 10 signatures were added in run 2: eight fetch failures and two canonicalised findings.
- 4 signatures disappeared: the three earlier fetch failures above, plus the prior canonicalised finding for `/demos/mafia/`.
- The two new canonicalised findings were:
  - `/demos/chaapkhoneh/` → `/demos/kaghaz/`
  - `/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/` → corresponding `rajindustrial.ir` insight URL.
- The canonicalised finding for Mafia disappeared in run 2 because that page had status=0 and its metadata was not available; this is not evidence that the canonical issue was corrected.

The 7 canonical, 7 H1 and 7 title field differences between the exports align with fetch outcome changes: fields were populated for the three pages that became readable and blank for pages that became fetch failures. They must not be interpreted as seven confirmed content edits.

### 3.4 Configuration comparability

| Setting | 2026-11-29 baseline | 2026-12-02 run 2 |
|---|---|---|
| Tool internal version | `raj-local/0.9` | `raj-local/0.9` |
| UI / product label | RAJ Intelligence 7.0 (reported) | RAJ Intelligence 7.0 (reported) |
| Start URL | `https://rajtm.ir/` | `https://rajtm.ir/` |
| Scope | `technical-findings` | `technical-findings` |
| Mode | `resume` | `resume` |
| Page limit | 500 | 500 |
| Interval | 500 ms | 1,000 ms |
| `parallelQuick` | false | false |
| `parallelDeep` | true | false |
| `batchPages` | 6 | 97 |
| Discovered | 189 | 189 |

The page set, URL, scope, mode and page limit match. Request pacing and deep-parallel behavior differ materially. The higher fetch-failure count in run 2 cannot be attributed to a site regression from these two runs alone; network, request behavior and concurrency changed. The next run should use a documented conservative configuration and preserve the complete exported JSON.

## 4. Latest available priority/sitemap capture — 2026-12-10

The owner-run PowerShell capture reports:
- 53 targets total: 16 priority-core + 37 sitemap-discovered.
- Sitemap XML: 50 unique URLs, zero duplicate `loc` values, zero warnings per README; sitemap and robots HTTP 200.
- 53/53 targets: HTTP 200, zero redirects.
- 53/53 targets: exactly one canonical.
- No `X-Robots-Tag` value was recorded for these 53 responses.
- 18 pages have two raw-HTML H1 elements; all 18 are Blog Hub articles outside the original 189-URL baseline.
- The three previously tracked Blog Hub article H1 findings (RI7-008–RI7-010) each have one H1 in this capture, consistent with the previously documented owner-reported deployment.
- 21 image instances with empty/missing alt were detected across seven pages. These overlap the earlier Item 8 review population and must be reconciled against that 21-row disposition rather than counted as 21 new defects.
- Nine pages have no `meta name=robots` value in the captured raw HTML. Absence of a page-level meta robots tag is not itself a noindex directive; response headers and inherited/default indexing behavior must be interpreted separately.
- The 16 priority-core sitemap comparison shows the three Blog Hub article URLs absent from the *pre-change* sitemap capture. The later owner-provided post-change sitemap text is recorded elsewhere as 53 `loc` entries; it has not been independently fetched in this review.

### 4.1 Eighteen duplicate-H1 candidates in newly captured articles

The following URLs were not present in the 2026-11-29 189-URL baseline. The 2026-12-10 raw HTML capture contains two H1 elements with identical visible text on each:

1. `/blog/digital-investment-roi.html`
2. `/blog/seo-vs-geo.html`
3. `/blog/google-customer-acquisition.html`
4. `/blog/ai-brand-visibility.html`
5. `/blog/business-systemization.html`
6. `/blog/customer-management-sales-follow-up.html`
7. `/blog/business-process-automation-selection.html`
8. `/blog/business-growth-plan.html`
9. `/blog/business-investment-roi-guide.html`
10. `/blog/business-progress-kpis.html`
11. `/blog/better-performance-with-fewer-resources.html`
12. `/blog/branding-marketing-systemization-priority.html`
13. `/blog/business-consulting-vs-execution.html`
14. `/blog/one-company-or-multiple-service-providers.html`
15. `/blog/digital-transformation-planning.html`
16. `/blog/where-to-start-business-growth.html`
17. `/blog/differentiate-brand-from-competitors.html`
18. `/blog/does-my-business-need-a-website.html`

Two representative raw HTML files were inspected directly and show the same H1 duplicated in the article markup. This establishes duplicated raw source markup for those samples; it does not establish a Google ranking penalty or the full rendered-DOM/visibility behavior for all 18. Do not patch automatically. These are new review candidates to include in the next full crawl and validate against the rendered DOM/template.

### 4.2 Capture provenance and limitations

- Capture directory: `Task15-Priority-Audit-20261210-115124/`
- README timestamp: `2026-12-10T11:53:37.7856038+03:30`
- README blob SHA: `bda2cb9c906a21cb52ab9caf7aabd980ac793f3a`
- `page-audit.csv` blob SHA: `7aa75e1ae30ac1798a57c79ebd40ac147cf49cd7`
- `priority-sitemap-coverage.csv` blob SHA: `d367731141c90f25a7e74bfdd43ddb1526fb2cfa`
- The capture is regex-based raw HTML/HTTP, not a rendered-DOM audit, mobile visual review, Core Web Vitals run or Search Console indexation inspection.
- It is a 53-target priority/sitemap capture and must not be called a full 189-URL RAJ Intelligence re-audit.

## 5. Current disposition of material findings

| Area | Evidence-based disposition | Remaining action |
|---|---|---|
| Original 3 fetch failures | Later run and/or later HTTP evidence shows all three reachable at subsequent checks; historical crawler root cause remains unknown | Keep historical fetch behavior unresolved; no defect or root cause inferred |
| 8 new fetch failures in 2026-12-02 run | Not established as site outages; several were previously browser-accessible per owner; no equivalent current full crawl | Recheck in fresh RAJ Intelligence run and compare with raw HTTP if failures recur |
| Three Blog Hub H1 findings RI7-008–010 | 2026-12-10 capture shows 1 H1 each | Retain resolved/deployed disposition; no further patch indicated by this evidence |
| 18 new article duplicate-H1 candidates | Two raw H1 elements with identical text; not in original baseline | Validate all 18 in rendered DOM and determine whether duplicated template markup should be corrected locally |
| Empty-alt image detections | 21 detections overlap Item 8's already reviewed 21 cases | Cross-reference Item 8 classifications; do not reopen as new defects without changed evidence |
| Canonicalised / redirects / noindex | Tool labels alone do not prove defects; many intentional mappings or demo policies exist | Compare stable identity and existing owner decisions; no bulk changes |
| Tool version discrepancy | UI label 7.0 vs internal JSON `raj-local/0.9` | Capture exact UI version/build and internal version on next run |

No Production changes, indexability changes, sitemap edits, redirects, canonical changes or indexing submissions were made during this review.

## 6. Required next step to complete Item 12

The missing artifact is one fresh, complete JSON export produced by the user's local **RAJ Intelligence 7.0** application. The assistant session cannot launch that Windows-local application.

Please run a new full audit (not merely reopen either historical report) with:
- Start URL: `https://rajtm.ir/`
- Scope: `technical-findings`
- Page limit: `500`
- New run timestamp and the exact visible application version/build recorded.
- Preserve the run's actual request interval, batch size, parallelQuick/parallelDeep values and mode in the exported JSON; do not edit the export manually.
- Keep the run read-only and conservative. Do not enable any fix, deploy, indexing submission or Production mutation.
- Export the complete raw JSON report and upload it in this conversation.

Once the fresh JSON is supplied, the remaining work is to:
1. Validate JSON structure, run completion, URL coverage and actual settings.
2. Compare stable URL/finding identities against both historical full runs and the 2026-12-10 priority capture.
3. Reconcile resolved, recurring, new, intentional and still-unverified findings.
4. Cross-reference the 18 duplicate-H1 candidates and prior Item 8/9/10/11 dispositions.
5. Update the Findings Register and write the final Item 12 comparison report, with all limitations and raw artifacts preserved.

**Acceptance gate:** Item 12 cannot be marked COMPLETE until a reproducible current full RAJ Intelligence baseline-to-current comparison exists and material changes are explained. This interim analysis is useful progress, not a substitute for that current run.
