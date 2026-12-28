# Task 18 — Static validation report — 2026-12-28

## Method and scope
Read-only analysis of archived Task 15 HTML and additive candidate files under Task 18. No HTTP request, browser execution, PHP execution, Preview deployment, or Production change was performed in this static pass.

## A04 — six case-study skip-link candidates
Archived source blobs:
- Raika: `7b53e1aea274d3e949cb914aeae0cecdd708de32`
- Hamisa: `cdbece08bebeca9a0475533d86ba38f72aad9eeb`
- Rafting Parsi: `a4c40182e70da1a94f70903748153a04762a1350`
- Nova Pet: `d9220f939579112d2a1c2d3fdca080e5081eec08`
- Takapo: `4cb2a297078264f3ad7f38745138a736e6816e`
- Pari Gold: `9d22dfb13fa6b36eefb783969dfeebbf02ff424c`

Static candidate checks (six files):
- skip-link anchors: 6/6 exactly one each;
- `main#content[tabindex="-1"]`: 6/6;
- one H1 per candidate: 6/6;
- skip target: `#content` exists in each.

Result: **STATIC PASS for markup shape only**. Keyboard visibility, focus transfer and browser/screen-reader behavior are NOT RUN.

## A05 — package-to-contact candidate
Archived package source: `c3795594a9104b60ae25b2bb0a9d1c05c4d7409b`.
Archived contact source: `6d3423dc0c7ac78b80ab26a4cd187b0d7dc20456`.

Candidate static checks:
- package CTA query links: 4/4;
- expected slugs: `start`, `growth`, `develop`, `partner`;
- contact package selector: one field, five options including `unsure`;
- query parser: accepts only the five allow-listed values;
- URL values contain only package slugs, no personal data.

Result: **STATIC PASS for front-end wiring**. Browser route test, editable behavior, form POST, and backend persistence are NOT RUN.

## A03 — local synthetic queue candidate
- Contact candidate posts to `/send-contact-test.php`.
- Receiver checks loopback remote address and allow-listed local host.
- Receiver accepts only synthetic QA values, requires consent, and rejects non-empty honeypot.
- Successful path writes only `request_id`, `package`, `received_at_utc`, and `status`.
- Duplicate `request_id` returns 409; invalid synthetic data returns 422; success returns 200 with a status message.
- No email, external request, or storage of name/contact/message is implemented.

Result: **STATIC REVIEW ONLY**. PHP syntax, XAMPP install, successful submit, validation, network failure, duplicate request and assistive-technology behavior are NOT RUN. This is not the actual `send-contact.php` handler and does not prove delivery to a responsible responder.

## A02 — archived duplicate Analytics
Source: B1 WORK capture blob `9f7bd4035eb6e1dbbf85c662f20fb2e3070dc416`.
- gtag loader URL: 2
- config calls: 2
- dataLayer initializations: 2
- config ID: `G-MGMPC3VVZY` in both calls

Result: **STATIC FINDING CONFIRMED**. No current Preview source was available; singleton patch and one-event runtime test remain NOT RUN.

## UX route structure — archived HTML only
- Home capture blob `191ca9607c763ce2c8dafc7e1621462f345e551c`: 7 internal contact links.
- Work capture blob `db60f1f0cea77978c8bde0d420edd9921fab58f6`: six internal case-study links (Raika, Hamisa, Rafting Parsi, Nova Pet, Takapo, Pari Gold) and 6 contact links.
- Selected article capture blob `42a6220d0302f2e25e19112873fe431fe1787084`: 6 contact links.

Result: **STATIC PATH PRESENCE ONLY**. No click-through, viewport, menu, focus, error-state, or responsive behavior was tested.

## A08/A09 reuse
See [A08-A09-A10 evidence reuse](./02-p2-p3/A08-A09-A10-EVIDENCE-REUSE.md). Prior Task 15 data was reused; no redundant crawl was run.

## Overall interpretation
Static checks confirm that the candidate files contain the intended structural changes. They do not prove the live site or a Preview behaves correctly. Items requiring runtime, owner decision, current source, or physical device remain open in [the 20-item ledger](./06-20-item-status.csv).


## A03 — isolated Mock receiver execution
The local-only receiver logic was exercised in a temporary isolated PHP 8.4 environment:
- PHP lint: no syntax errors.
- Synthetic success: HTTP 200 and one queue record.
- Duplicate request ID: HTTP 409; one record remained.
- Invalid/non-synthetic payload: HTTP 422.
- GET: HTTP 405.
- Server unavailable: curl exit 7 / HTTP 000; queue record count unchanged.
- Queue record contained only request ID, package, timestamp and status.

This validates only the local mock queue logic. It does not validate the actual main-site endpoint, XAMPP/PHP 8.2 on the user's machine, mail/notification delivery, responsible responder, or browser/screen-reader error presentation.
