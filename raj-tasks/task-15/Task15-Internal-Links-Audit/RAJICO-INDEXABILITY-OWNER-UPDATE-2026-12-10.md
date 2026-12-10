# Task 15 — Rajico Demo Indexability Owner Update

**Date recorded:** 2026-12-10  
**Related workstream:** Item 4 — Important internal-link destination checks  
**URL:** https://rajtm.ir/demos/rajico/

## Owner-provided decision and action

The owner clarified that Rajico is a **fictional/portfolio demonstration**, like the other RAJ demo websites, and is intended to be indexable.

The owner reports that they manually changed the live page's robots directive in hosting from:

`noindex,nofollow`

to:

`index, follow`

This is recorded as **OWNER-REPORTED CHANGE**. The assistant did not make the hosting change and has not independently re-fetched the live HTML after the change.

## Relation to the 2026-12-10 internal-link capture

The earlier `target-live-results.csv` row for Rajico records the pre-update capture:

- Requested URL: `https://rajtm.ir/demos/rajico`
- Final URL: `https://rajtm.ir/demos/rajico/`
- HTTP status: `200`
- Redirect: one trailing-slash normalization redirect
- Captured meta robots: `noindex,nofollow`
- Captured X-Robots-Tag: empty
- Source page: `https://rajtm.ir/work.html`
- Anchor: `مشاهده دمو ←`

That CSV is preserved as raw historical evidence and must not be edited to make it appear as though it reflects the later change.

## Current disposition

- Indexability intent: **OWNER-CONFIRMED — INDEX, FOLLOW**
- Hosting change: **OWNER-REPORTED COMPLETE**
- Independent post-change verification: **PENDING**
- Final technical classification for the current live state: **PENDING RECHECK**

## Required follow-up

Perform one low-load, read-only recheck of the exact final URL `https://rajtm.ir/demos/rajico/` and record:

1. HTTP status and final URL / redirect behavior.
2. The live HTML robots meta directive; expected `index, follow` (or an equivalent permissive directive).
3. Absence of `noindex` in the `X-Robots-Tag` response header.
4. Canonical target and whether it is appropriate for the demo URL.

Do not change any other page or hosting configuration as part of this verification. Once the post-change evidence passes, update the reconciliation/disposition report. This owner update alone does not close Item 4 or Task #15.

## Evidence limitation

The pre-change result is historical evidence. The new indexability state is based on the owner's explicit report and has not yet been independently verified by a fresh live capture.
