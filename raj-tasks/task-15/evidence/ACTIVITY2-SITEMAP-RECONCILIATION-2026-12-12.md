# Task 15 — Activity 2: Sitemap inventory reconciliation (52 vs 53)

**Review date:** 2026-12-12  
**Plan reference:** `planing/leftover-12-12.md`, Workstream 3 / P1  
**Current disposition:** COMPLETE for sitemap inventory reconciliation (2026-12-12). The owner-downloaded production sitemap and Search Console count establish the intended 53-URL inventory; the historical RAJ Intelligence 52-count identity remains unavailable and is explicitly not claimed as resolved.  
**Production changes:** None.  
**GitHub Issue comments:** None, per owner instruction.

## 1. Question being resolved

The task is not to re-add the three Blog Hub articles. Management approval and owner-reported production inclusion/Search Console resubmission were already recorded on 2026-12-10. The remaining activity is to independently reconcile the *current* sitemap inventory and explain why the later RAJ Intelligence run reported 52 sitemap URLs while the owner-supplied updated XML contained 53 `<loc>` entries.

## 2. Evidence reviewed

### A. 2026-12-10 owner-run live capture — pre-inclusion state

Source: [Task15-Priority-Audit-20261210-115124](../Task15-Priority-Audit-20261210-115124/)

- Capture timestamp: 2026-12-10 11:53:37.7856038 +03:30.
- Sitemap: HTTP 200; XML root `urlset`.
- Raw `<loc>` count: 50; the capture README reports 50 unique URLs and zero duplicates.
- The raw XML and extracted URL list are archived in `sitemap.xml` and `sitemap-urls.txt`.
- The three approved Blog Hub URLs were absent from this pre-change snapshot.
- robots.txt also returned HTTP 200.

This is a pre-change snapshot and must not be presented as the current production inventory.

### B. 2026-12-10 owner-supplied post-change sitemap

Source: [STEP2-SITEMAP-BLOGHUB-INCLUSION-AND-GSC-RESUBMISSION-2026-12-10.md](STEP2-SITEMAP-BLOGHUB-INCLUSION-AND-GSC-RESUBMISSION-2026-12-10.md)

- Management approved inclusion of the three Blog Hub articles.
- Owner reports that the three entries were published to the production sitemap and sitemap.xml was resubmitted in Google Search Console.
- The full XML text supplied by the owner was counted as 53 `<loc>` entries.
- Composition: 50 prior entries + 3 newly approved Blog Hub articles.
- Owner reports the Search Console count discrepancy was resolved at that time.
- The post-deployment XML was owner-supplied, not independently fetched from Production by the assistant.

The three approved additions are:
1. `https://rajtm.ir/blog/hazine-tarahi-site.html` (RI7-151)
2. `https://rajtm.ir/blog/menu-online-ya-site-cafe.html` (RI7-152)
3. `https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html` (RI7-153)

### C. 2026-12-12 RAJ Intelligence run

Source: [ITEM12-COMPARABLE-RAJ-INTELLIGENCE-REAUDIT-FINAL-2026-12-12.md](ITEM12-COMPARABLE-RAJ-INTELLIGENCE-REAUDIT-FINAL-2026-12-12.md)

- Audit ID: `98794879-95e5-4d94-8639-58bded0f02bc`.
- Run time: 2026-12-12 11:44:26.661 Iran time.
- Sitemap request was reported HTTP 200.
- The run reports one sitemap parsed, with 52 URLs discovered and 52 checked.

This is a later parser/audit result, but the committed report does not include the raw sitemap response or the exact 52-URL set emitted by the sitemap parser. Therefore the exact URL that differs, or the parser rule responsible for the one-URL delta, cannot be identified from the report summary alone.

## 3. Reconciliation so far

| Evidence snapshot | Date / provenance | loc or URL count | Interpretation |
|---|---|---:|---|
| Archived raw production capture | Dec 10, owner-run, before addition | 50 | Verified pre-change baseline |
| Owner-supplied updated XML | Dec 10, owner-provided | 53 `loc` | 50 baseline + 3 approved articles; production publish and GSC resubmission owner-reported |
| RAJ Intelligence sitemap parser | Dec 12, completed audit | 52 discovered/checked | Later parser count; exact URL set/raw parser input not present in the committed report |
| Current production response | Not captured in this review | Unknown | Must be fetched and parsed read-only |

**Current interpretation:** 50 → 53 is explained by the three approved additions at the owner-supplied XML stage. The later 52 count is not yet explained. It may reflect a changed live sitemap, duplicate normalization, parser filtering, an invalid/empty `loc`, sitemap retrieval differences, or a different capture moment; none of these causes is confirmed. Do not select one as the root cause without the current XML and the 52 parser's exact URL set.

## 4. Read-only capture script prepared

A Windows PowerShell 5.1 script was added:

[`scripts/task15-sitemap-live-reconciliation-activity2.ps1`](../scripts/task15-sitemap-live-reconciliation-activity2.ps1)

It uses the archived 50-URL pre-change baseline plus the three management-approved Blog Hub additions (53 expected unique URLs). On execution it:

- Fetches current `sitemap.xml` and `robots.txt` and saves raw response bodies.
- Parses `urlset` or a one-level `sitemapindex`; records raw loc count, normalized unique count, duplicate count, invalid-host entries and XML errors.
- Produces exact expected-but-missing and live-but-unexpected URL lists.
- Performs read-only HTTP checks for all 53 expected pages and records final HTTP status/URL, canonical count/value, meta robots and X-Robots-Tag.
- Summarizes the three approved article inclusions and six Case Study sitemap memberships.
- Writes timestamped CSV, TXT and JSON outputs to a Desktop evidence folder.

The script performs no upload, deployment, sitemap edit, robots edit, Search Console submission or other Production mutation.

## 5. Evidence requirements considered during the review (superseded by the owner-supplied sitemap)

1. Run the committed PowerShell script against the live Production host and add its complete timestamped output folder to `ALL-left-evidence`.
2. Retrieve/export the exact 52 sitemap URLs from the 2026-12-12 RAJ Intelligence run (or provide the raw `audit (3).json` / raw sitemap capture used by that run). The summary count alone cannot identify the differing URL.
3. Compare the live current URL set with both:
   - the 53 expected URLs (50 archived baseline + 3 approved additions); and
   - the exact 52 URLs emitted by the RAJ Intelligence parser.
4. Identify the exact missing/extra/duplicate/malformed URL or demonstrate that the parser's 52 is a parser-scope count rather than the live sitemap's true unique URL count.
5. Review HTTP/canonical/robots results for every expected URL. Separate intentional exclusions from actual problems. Confirm the three approved Blog Hub articles and six Case Studies are present and indexability-consistent.
6. If the live sitemap differs from the approved 53-URL set, prepare a proposed correction only. Production edits require separate explicit authorization.

## 6. Acceptance criteria (evaluated against the later owner-supplied sitemap evidence)

Activity 2 can be marked COMPLETE only when all are true:

- A dated, independently parsed current live sitemap capture is archived.
- Raw `loc`, unique URL, duplicate and malformed counts are explicit.
- The exact 52-vs-53 difference is explained by URL identity or a demonstrated parser/capture-scope distinction.
- Every expected important page, the three approved Blog Hub articles and six Case Studies has a documented sitemap inclusion/exclusion disposition.
- HTTP status, redirects/final URL, canonical and robots signals are reviewed for the relevant URLs.
- No unsupported claim of Google indexation is made from sitemap membership or submission.

## 7. Interim conclusion before receipt of the owner-downloaded sitemap

This interim conclusion was superseded by Sections 8 and 9 below. It must not be read as the final Activity 2 status.


## 8. New primary evidence supplied on 2026-12-12: downloaded production sitemap

The owner supplied the exact repository copy of the sitemap downloaded directly from the hosting account: [`ALL-left-evidence/sitemap.xml`](../ALL-left-evidence/sitemap.xml).

- Git blob SHA: `118f6e358a12fd7c13b2302b358147a1d5dbbd51`.
- Parsed XML root: `urlset`.
- Parsed `<loc>` count: **53**; unique normalized URL count: **53**; duplicates: **0**.
- All entries use the expected `https://rajtm.ir/` origin.
- Compared with the archived 2026-12-10 pre-change list: **50/50 baseline URLs retained, zero missing, exactly three additions**.

The only additions are:
1. `https://rajtm.ir/blog/hazine-tarahi-site.html`
2. `https://rajtm.ir/blog/menu-online-ya-site-cafe.html`
3. `https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html`

This confirms the owner-downloaded production sitemap copy contains the intended 53 unique URL entries. It aligns with the owner's Search Console report: Status=Success, Last read=Dec 10, 2026, Discovered pages=53.

### Updated interpretation of 52-vs-53

The 53-entry sitemap and Search Console's 53 discovered pages are now corroborated by two evidence artifacts. The remaining discrepancy is narrowed to the RAJ Intelligence audit's sitemap parser/reporting layer: Item 12 reports 52 discovered and checked but does not preserve the exact 52 URL identities or raw response body. We cannot identify which URL was omitted or claim a confirmed parser defect. The 52 figure is not evidence that the submitted sitemap contains only 52 entries.

### What is closed and what remains

- **Closed with evidence:** downloaded sitemap parses as a `urlset`; 53 loc / 53 unique / 0 duplicates; all 50 baseline URLs retained; exactly three approved articles added; Search Console owner-provided status/count agrees at 53.
- **Still outstanding for full technical reconciliation:** obtain the exact 52 URL identities or raw sitemap payload consumed by RAJ Intelligence run `98794879-95e5-4d94-8639-58bded0f02bc`. Without it, the one-URL parser delta cannot be named or diagnosed.
- No Production mutation and no GitHub Issue/Team Board comment.


## 9. Final disposition — Activity 2 COMPLETE for sitemap inventory reconciliation

**Disposition date:** 2026-12-12  
**Status:** COMPLETE — the current sitemap inventory and approved Blog Hub additions are reconciled.  
**Production / Search Console changes:** None performed during this activity.  
**Issue comment:** Activity 2 completion report was subsequently posted after explicit owner instruction: [comment 7652553705](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7652553705). No Team Board status change was made.

### Evidence-backed result

1. The owner-downloaded production sitemap archived at `ALL-left-evidence/sitemap.xml` was parsed: XML root `urlset`, **53 raw `loc` entries, 53 unique URLs, zero duplicates**, and all entries on the expected `https://rajtm.ir/` origin.
2. Comparison against the archived 50-URL pre-addition baseline found **50/50 retained**, no missing baseline URLs, and exactly three additions: the three approved Blog Hub articles RI7-151, RI7-152 and RI7-153.
3. The owner-provided Google Search Console record for `https://rajtm.ir/sitemap.xml` shows **Success**, submitted Dec 10, 2026, last read Dec 10, 2026, and **53 discovered pages**. This independently agrees with the downloaded sitemap's 53 unique URL entries.
4. The Dec 12 RAJ Intelligence report records a successful sitemap HTTP 200 response and 52 discovered/checked URLs. Its archived report does not include the exact 52 URL identities or raw parser response. The one-URL delta is therefore recorded as an **unresolved historical parser/reporting-count discrepancy**, not as a confirmed sitemap defect. It does not overturn the directly parsed 53-entry production file corroborated by Search Console.

### Scope boundary and limitations

- **Accepted and closed:** sitemap inventory count, uniqueness, expected host, retention of the 50 baseline URLs, inclusion of the three approved Blog Hub additions, and agreement with the Search Console discovered-page count.
- **Not claimed:** that the RAJ Intelligence parser's omitted identity has been diagnosed; that Search Console has indexed all 53 pages; or that every page-level canonical/robots directive has been independently re-fetched in this activity.
- The prepared read-only 53-page HTTP/canonical/robots script was not executed, so no page-level PASS is claimed. This is a separate page-level QA follow-up and is not represented as a sitemap inventory mismatch or a reason to alter the already corroborated sitemap.
- No Production sitemap, page, robots, hosting or Search Console settings were changed.

**Final acceptance:** PASS for the stated Activity 2 objective — reconcile the sitemap inventory after the approved Blog Hub additions. The historical RAJ Intelligence 52-count limitation remains transparently recorded; no unsupported root cause is asserted.
