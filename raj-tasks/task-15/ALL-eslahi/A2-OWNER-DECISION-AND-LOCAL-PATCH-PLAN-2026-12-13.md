# A2 — Owner Decisions, Canonical Disposition and Local Patch Readiness
**Date:** 2026-12-13  
**Issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Owner decision comments:** [7671201404](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7671201404) and [7671296899](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7671296899)  
**Capture baseline:** [A2 corrected capture report](./A2-CAPTURE-RECONCILIATION-REPORT-2026-12-13-143103.md)

## 1. Decision outcome

The two management replies resolve the outstanding owner-intent decisions for all 93 A2 mappings. The second reply explicitly supersedes the earlier industrial-cluster pending-decision clause.

- **73 cross-domain/path-parity rows (RI7-044–RI7-116):** the official demo is only `https://rajtm.ir/demos/raj-industrial/`. `rajindustrial.ir` is not owned or managed by this project and must not be requested, used as a canonical destination, or used as a redirect destination. Every one of the 73 source pages is an independent page; its expected canonical is its own captured final URL, preserving the exact language and nested path. No redirect is authorized.
- **19 same-host rows:** each has an explicit keep-current or self-canonical disposition below.
- **RI7-132:** Volta remains independent at `https://rajtm.ir/demos/volta/`; no migration to `demos.rajtm.ir`, no request to that host, and no redirect.
- The policy decision authorizes local source inspection, narrowly scoped candidate patches, diffs, tests, and rollback preparation only. It does **not** authorize production edits, deployment, live redirects, robots/sitemap changes, or indexing requests.

## 2. Cross-domain cluster — all 73 rows

All 73 source URLs returned HTTP 200 in the corrected owner-run capture, and each recorded final URL equals its source URL. The canonical policy is one-to-one, not a shared homepage canonical:

`expected_canonical(RI7-n) = source_final_url(RI7-n)`

This applies to all rows RI7-044 through RI7-116, including the Persian/English branches and every nested industries, solutions, services, and insights page. Example:
- RI7-044 → `https://rajtm.ir/demos/raj-industrial/`
- RI7-045 → `https://rajtm.ir/demos/raj-industrial/about/`
- RI7-050 → `https://rajtm.ir/demos/raj-industrial/en/`
- RI7-057 → `https://rajtm.ir/demos/raj-industrial/en/industries/brick-and-block/`

**RI7-044 exception:** its current canonical is the no-trailing-slash URL `https://rajtm.ir/demos/raj-industrial`; the owner’s expected canonical is the exact final URL with trailing slash `https://rajtm.ir/demos/raj-industrial/`. This is a canonical normalization correction, not a redirect request.

### Required local source inspection before patch
The owner directed that the common canonical generator/template/base-URL source be identified first. No blind global replacement is allowed. Inspect the 73 page sources and determine whether the wrong host is emitted by a shared template, configuration, or individually generated HTML. Then inspect and report, with evidence, only actual references in:
- `og:url` and other Open Graph URL/image metadata;
- `hreflang` alternate links;
- JSON-LD URL, @id, mainEntityOfPage, image and related URL fields;
- any dedicated sitemap, if present;
- internal links and other public references to `rajindustrial.ir`.

Do not change robots/noindex, content, language, page paths, or public addresses. If the current source differs from the 14:31 capture, HOLD the affected page and reconcile before patching.

## 3. Same-host decisions — all 19 rows

| Finding | Owner decision / disposition | Local action |
|---|---|---|
| RI7-012 | Ambra remains self-canonical; mapped alias resolves to source. | KEEP; no canonical patch. |
| RI7-014 | Canonical must be `https://rajtm.ir/demos/ambra/shop.html`, not the homepage or eyewear shop alias. | PATCH canonical only; do not change alias redirect. |
| RI7-015 | Arka Phone is independent; expected canonical is `https://rajtm.ir/demos/arka-phone/`. | PATCH canonical only; preserve redirect behavior. |
| RI7-016 | Ashpazkhaneh and Khanehno are different projects. | KEEP Ashpazkhaneh self-canonical; no merge/redirect. |
| RI7-017 | Banafsheh source is live; mapped target is 404. | PATCH source self-canonical; do not create missing alias or redirect. |
| RI7-020 | Darokhaneh remains self-canonical; alias resolves to source. | KEEP; no patch. |
| RI7-024 | Elora Beauty is independent; expected canonical is `https://rajtm.ir/demos/elora-beauty/`. | PATCH canonical only; preserve redirect behavior. |
| RI7-025 | Fooladin is independent of Raj Industrial and remains self-canonical. | KEEP Fooladin; no redirect/merge for 404 `/industrial-demo/`. |
| RI7-031 | Jastokhiz source page is canonical at `https://rajtm.ir/demos/kid-learning/`. | PATCH canonical only; preserve redirect behavior. |
| RI7-038 | Men Barber remains self-canonical. | KEEP; do not change legacy target redirect to `/work.html`. |
| RI7-039 | OOD remains self-canonical. | KEEP; do not change legacy target redirect to `/work.html`. |
| RI7-041 | Pottery remains self-canonical; mapped alias resolves to source. | KEEP; no patch. |
| RI7-043 | Rahgozar canonical must include trailing slash: `https://rajtm.ir/demos/rahgozar/`. | PATCH canonical only; align with final URL. |
| RI7-117 | Risheh remains self-canonical; no-slash variant resolves to slash URL. | KEEP; no patch. |
| RI7-118 | Roastkhaneh remains self-canonical; mapped alias resolves to source. | KEEP; no patch. |
| RI7-119 | Saharkhiz source is live; mapped target is 404. | PATCH source self-canonical; do not create missing alias or redirect. |
| RI7-120 | Shekofeh canonical must be `https://rajtm.ir/demos/shekofeh/`. | PATCH canonical only; preserve redirect behavior. |
| RI7-121 | Shoko source is live; mapped target is 404. | PATCH source self-canonical; do not create missing alias or redirect. |
| RI7-133 | Voltage canonical must be `https://rajtm.ir/demos/voltage/`. | PATCH canonical only; preserve redirect behavior. |

**Same-host patch set:** 10 canonical-only candidates (RI7-014, 015, 017, 024, 031, 043, 119, 120, 121, 133). Nine rows are keep/no-patch dispositions. No alias redirect is to be modified by these canonical patches.

## 4. RI7-025 — existing Work-link evidence

The archived Work HTML capture dated 2026-12-10 contains both:
- `href="/demos/industrial-demo/"`
- `href="/demos/raj-industrial/"`

This proves that the archived Work snapshot linked to the 404 industrial-demo path as well as the official demo path. It does **not** prove the current live Work source still contains that href. Suggested correction: update the old href to `/demos/raj-industrial/` only after inspecting the current Work source and confirming the link is still present. No redirect from `/demos/industrial-demo/` to Fooladin or Raj Industrial is supported.

## 5. RI7-132 — Volta

Keep `https://rajtm.ir/demos/volta/` self-canonical. The mapped cross-subdomain URL remains `NOT_TESTED_OUT_OF_SCOPE`; no request or migration is permitted by the current owner decision.

## 6. Implementation readiness and blocker

The decision matrix now carries owner intent, exact canonical action, implementation status, and both owner-comment references on all 93 rows.

**Source inspection is not yet possible from the checked repository snapshot.** The `iemawant/development` tree contains the capture/evidence packages but no current local source tree for `demos/raj-industrial/` or the 10 same-host patch targets. The archived Work HTML is evidence only, not a current editable source. The user’s local XAMPP filesystem is not accessible to this execution environment.

Therefore:
- owner decisions: **RESOLVED for all 93 mappings**;
- technical capture/reconciliation: **COMPLETE for the approved 112 URLs**;
- local source-generator inspection: **BLOCKED — current editable source copy not present**;
- canonical candidate count: **83** (73 industrial pages + 10 same-host pages);
- local patch validation: **NOT_STARTED / source required**;
- production changes: **0**.

No patch is generated from stale capture HTML, no whole-file replacement is proposed, and no production setting is changed. To proceed, provide a ZIP of the current local source for `demos/raj-industrial/`, the 10 same-host target demo folders/files, and the current `work.html` (or the complete local `demos/` tree plus `work.html`). Exclude credentials and secrets.

## 7. A2 status

**A2 — OWNER DECISIONS COMPLETE; LOCAL PATCH PREPARATION BLOCKED ON CURRENT SOURCE COPY.**  
The 93-row decision requirement is satisfied. A2 must not be labelled fully implementation-complete until source inspection, minimal diffs, per-page canonical tests, non-regression checks, and rollback artifacts are completed. No production deployment is authorized.

## 8. Later user clarification — Raj Industrial shared demo canonical (2026-12-13)

The user subsequently clarified that Raj Industrial is a showcase demo and that, like the other demo pages, all 73 pages must canonicalize to the demo homepage `https://rajtm.ir/demos/raj-industrial/`. The user reports replacing every `rajindustrial.ir` occurrence on every page in hosting and says no page was missed.

This is recorded as **OWNER_REPORTED**, not independently verified. The 73 corresponding matrix rows have been updated to carry the shared-homepage expectation, the reported host change, and the requirement for post-change recapture.

**Policy conflict:** management comment 7671296899 was previously interpreted as requiring each page to self-canonicalize to its own final URL. That conflicts with this later user clarification. The latest user direction is documented, but management confirmation that the demo-wide homepage policy supersedes the earlier instruction is still required. No issue comment is being posted.

Post-change checks still required for all 73 URLs:
1. HTTP status and redirect behavior;
2. exactly one canonical tag per response;
3. canonical href exactly `https://rajtm.ir/demos/raj-industrial/`;
4. zero `rajindustrial.ir` occurrences in raw HTML (including OG, hreflang, JSON-LD and internal references);
5. no unexpected changes to routes, content, assets, language, robots directives, or navigation.

The 14:31 capture remains pre-change evidence and is not post-change proof. The 19 same-host dispositions and RI7-132 are unchanged. The ten same-host canonical-only candidates still need current source inspection/local patch validation. No assistant production changes, deployment, redirects, robots/sitemap changes, indexing requests, issue comments, or board changes were made.

See [A2 Raj Industrial post-change owner report](./A2-RAJ-INDUSTRIAL-POSTCHANGE-OWNER-REPORT-2026-12-13.md).


## 9. Superseding verification addendum — 2026-12-14

This addendum supersedes the outdated shared-homepage/policy-conflict language in Section 8. The controlling management instruction is issue comment [7671296899](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7671296899): each of the 73 Raj Industrial pages is independent and must self-canonicalize to its own exact final URL, preserving language and nested path. The target is not a shared homepage canonical.

The owner-run read-only capture at 2026-12-14T11:08:58.4888779+03:30 verified all 73 approved URLs:
- 73 HTTP 200; zero 3xx, 4xx/5xx, or transport errors;
- exactly one canonical equal to each page's source/final URL on 73/73;
- zero rajindustrial.ir occurrences in 73/73 raw HTML responses;
- overall PASS.

Evidence is in A14-DEC/Task15-A2-RajIndustrial-PostChange-20261214-110852/. The matrix was reconciled to the observed canonical values and now records the live verification while retaining the source-level review as pending.

The 10 Same-host candidates remain blocked because the repository contains capture HTML but no current editable source files. RI7-025 is also not closed: archived Work captures dated 7 and 10 December contain both /demos/industrial-demo/ and /demos/raj-industrial/, but current editable work.html is absent, so current link presence is not verified. No patch, redirect, or merge is authorized by this evidence.

**Current status:** 73-page live verification complete; overall A2 remains NOT CLOSED pending current source inspection, local-only patches/tests/rollback for the ten Same-host candidates, and current Work-source inspection for RI7-025. No production changes, issue comments, or board changes were made.

See A2-FINAL-RECONCILIATION-2026-12-14.md for the complete evidence summary and remaining closure checklist.

## 10. Superseding execution update — 2026-12-14

See [A2 Same-host change record and remaining verification](./A2-SAME-HOST-OWNER-REPORTED-CHANGES-2026-12-14.md) and [A2 Final Evidence Reconciliation](./A2-FINAL-RECONCILIATION-2026-12-14.md#8-superseding-same-host-and-work-source-update--2026-12-14).

- Current source inventory now exists for all ten Same-host target folders and `work.html`; the earlier source-missing blocker is no longer accurate for these targets.
- The current Work source report contains the `/demos/raj-industrial/` card link and does not list `/demos/industrial-demo/`. RI7-025 current-source link check is complete; its 404 lifecycle remains separate.
- User-reported hosting edits for the ten Same-host candidates are recorded as `OWNER_REPORTED`, not as assistant-executed changes. The controlling owner instruction authorized local-only preparation/testing; no production action was performed by this assistant.
- The 12:12:28 live capture is pre-final-edit evidence, not final post-change verification. It showed 10/10 HTTP 200, 10/10 no redirect, and 9/10 canonical exact matches.
- Missing `og:url` is explicitly out of scope per the user's instruction. Existing `og:url` values should be checked for alignment; absent tags should not be added or counted as failures.
- The supplied Ambra `shop.html` currently has malformed canonical `https://rajtm.ir/demos//shop.html`; correct it to `https://rajtm.ir/demos/ambra/shop.html` before final recapture.
- The supplied Arka Phone JSON-LD uses unrecognized Schema.org type `arka-phonePhoneStore`; use `MobilePhoneStore` for the described mobile phone retailer, subject to factual property review.
- Banafsheh's supplied replacement JSON-LD removes the old alias; Voltage's supplied canonical and OG URL are correctly slash-terminated.

**Updated status:** 73-page industrial live verification PASS; current Work-source check complete; ten Same-host final live recapture pending; A2 remains NOT CLOSED. No Issue comment or Project Board change.