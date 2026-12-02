# Task 15 — Validation log — 2026-12-02

> این لاگ شواهد گزارش‌شده توسط کاربر را از نتایج مستقلاً اندازه‌گیری‌شده تفکیک می‌کند. هیچ تغییری روی Production انجام نشده است.

## Run metadata
- Tool: RAJ Technical Intelligence v7 (نسخه‌ای که کاربر اعلام کرد از Arshia دریافت کرده است)
- Scope: https://rajtm.ir
- Page limit: 500
- Crawled pages reported in UI: 189
- Manual validation date: 2026-12-02
- Evidence source: user-reported browser checks; no independent HTTP client transcript captured.

## Manual validation — fetch_failed findings
- All 8 URLs classified as fetch_failed in the v7 report were opened manually by the user.
- User reports that every page loaded correctly and a hard refresh was performed for each URL.
- URLs:
  - https://rajtm.ir/blog/logo-visual-identity-branding-difference.html
  - https://rajtm.ir/demos/chipu/
  - https://rajtm.ir/demos/mafia/
  - https://rajtm.ir/demos/niniland/
  - https://rajtm.ir/demos/peperonpaz/
  - https://rajtm.ir/demos/rajico/
  - https://rajtm.ir/demos/takapo/
  - https://rajtm.ir/demos/tanorio/
- Classification: crawler fetch failures not reproduced in the user's browser.
- Root cause: unknown; browser success does not establish HTTP status, response headers, or crawler request behavior.
- Action: inspect crawler request/error details or repeat independent low-rate HTTP requests if available. Do not modify these pages based solely on fetch_failed findings.

## Sitemap and robots.txt — manual validation
- https://rajtm.ir/robots.txt — user reports it opened without error; content was readable and relevant.
- https://rajtm.ir/sitemap.xml — user reports it opened without error; content was readable and relevant.
- Classification: browser accessibility/content presence confirmed by user report.
- Limitation: sitemap URL inventory/coverage and robots directives have not yet been parsed or independently verified. Do not claim sitemap coverage complete based only on browser readability.

## Current decision
- No confirmed production defect or approved patch from these checks.
- No production changes performed.
- Next: validate suspicious canonical targets and H1 findings using page source/raw HTML and rendered DOM; preserve intentional cross-domain canonicals unless ownership and equivalence evidence says otherwise.

## Canonical raw HTML — five demo pages
- The user inspected page source (Ctrl+U) and supplied the exact canonical elements:
  - `https://rajtm.ir/demos/dig-e-aval/` → `<link rel="canonical" href="https://digeaval.example/">`
  - `https://rajtm.ir/demos/dig-e-aval/menu.html` → `<link rel="canonical" href="https://digeaval.example/menu.html">`
  - `https://rajtm.ir/demos/khaneh-gard/` → `<link rel="canonical" href="https://example.com/demos/khaneh-gard/">`
  - `https://rajtm.ir/demos/khanehno/` → `<link rel="canonical" href="https://example.com/khanehno/" />`
  - `https://rajtm.ir/demos/watch-gallary/` → `<link rel="canonical" href="https://example.com/" />`
- The user separately confirmed that all five pages display the intended matching content; the second URL correctly represents the Dig-e-Aval menu.
- Assessment: all five canonical hrefs point to reserved example namespaces/domains (.example or example.com). These are not normal production canonical destinations. This is strong evidence of placeholder canonical values in the live page source.
- Remaining decision: confirm owner intent and whether demo pages should be independently indexable. If yes, prepare self-canonical changes locally only. If intentionally excluded, document the intended indexation policy.
- No canonical values were changed on Production.
