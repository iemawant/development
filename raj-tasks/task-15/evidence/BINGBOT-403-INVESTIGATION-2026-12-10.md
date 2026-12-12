# Task 15 — Bingbot 403 Investigation

**Date:** 2026-12-10  
**Finding / workstream:** T-SEO-008  
**Disposition:** CONTROLLED USER-AGENT TEST PASS — ORIGINAL REAL-BINGBOT 403 ROOT CAUSE UNRESOLVED  
**Production changes:** None.

## 1. Scope and acceptance

Investigate the reported HTTP 403 responses affecting Bingbot. The work distinguishes a User-Agent-dependent block from a restriction affecting genuine Microsoft crawler source IPs. The controlled test is complete; assigning the original 403 root cause still requires the timestamp-matched server/WAF/CDN records for the genuine request.

## 2. Existing robots.txt evidence

The 2026-12-07 and 2026-12-10 captures contain the same policy:

```text
User-agent: *
Allow: /
Disallow: /api/
Disallow: /404.html
Disallow: /blogmaker/posts.json
Disallow: /demos/24frame/robots.txt
Disallow: /demos/24frame/sitemap.xml
Disallow: /demos/24frame/README.md

Sitemap: https://rajtm.ir/sitemap.xml
```

There is no Bingbot-specific group and no rule disallowing Bingbot from ordinary public pages. The wildcard group allows the rest of the site. The captured robots policy does not explain a 403 for normal public pages.

Both captured robots.txt responses were HTTP 200 from Nginx and included `Vary: Accept-Encoding,User-Agent`. That header permits response variation; it does not prove a bot block.

## 3. Controlled live User-Agent comparison — owner run

The owner ran the read-only PowerShell diagnostic script on 2026-12-10. Raw outputs are preserved in:

- [CSV results](../Task15-Bingbot-403/bingbot-ua-results-20261210-135934.csv)
- [Run summary](../Task15-Bingbot-403/bingbot-ua-run-20261210-135934.txt)

**Run window:** 2026-12-10 10:29:34.8738308Z–10:30:02.1774753Z  
**Requests:** 9 sequential GET requests; 2-second configured delay.  
**Server header:** nginx for all responses.  
**Transport errors:** 0.  
**Redirects:** 0.

| Target | Browser UA | Bingbot UA | Googlebot UA |
|---|---:|---:|---:|
| Homepage `/` | 200 | 200 | 200 |
| `/robots.txt` | 200 | 200 | 200 |
| `/sitemap.xml` | 200 | 200 | 200 |

All nine requests returned HTTP 200 OK. For each target, all three User-Agent variants returned the same body byte count and SHA-256:

| Target | Body bytes | SHA-256 (same for all three UAs) |
|---|---:|---|
| Homepage | 27,213 | `4fdb3053dfd96900d9c12ee178bbe520b8175242dd9344920cacb5028ee2f750` |
| robots.txt | 237 | `6a26bb44712ae3b32f70d51e818d6220e1ba18c9d8e67893776f6828e82b5e51` |
| sitemap.xml | 9,849 | `9e323f0d5ca307b34676fd07ab9da0c6ebb9e72be74ab1dae5ca228f8aad8603` |

**Interpretation:** the reported 403 was not reproduced for these three endpoints from the owner's client IP. No User-Agent-dependent deny behavior was observed in this run. Identical bodies and HTTP 200 responses are positive evidence for this test context only.

**Important limitation:** the script changes the User-Agent header; it does not originate from a verified Microsoft Bingbot IP. A successful simulated Bingbot request cannot establish that genuine Bingbot source IPs are allowed, and it cannot identify the cause of an earlier 403 on a different URL/time.

## 4. Root-cause status and remaining evidence

The controlled User-Agent matrix is now complete. The original reported 403 remains unresolved because the evidence package does not yet include the exact affected URL, event timestamp/timezone, verified source IP, matching DirectAdmin access/error log entry, or matching WAF/ModSecurity/CDN security event.

It is therefore not valid to attribute the original report to Nginx, Apache, ModSecurity/WAF, CDN, rate limiting, application code, or a crawler-IP allowlist. The available web retrieval path previously failed to access rajtm.ir; that tool-side error is not an origin HTTP 403.

## 5. Precise owner/host follow-up

1. In DirectAdmin, export the access log and error log for the original reported Bingbot 403 time window. Include the exact URL, timestamp and timezone, source IP, User-Agent, status, and response size. Do not publish credentials, cookies, authorization headers, or unrelated visitor data.
2. Ask the hosting provider for the corresponding ModSecurity/WAF/security event for the same timestamp and source IP. Request the rule ID/message, action, and whether the request was blocked at the edge or origin. If a CDN/proxy is in use, obtain the matching edge event.
3. In Bing Webmaster Tools, provide the exact affected URL and Fetch as Bingbot / URL Inspection result, including test time and status. Correlate it with the server/WAF log window.
4. Verify each candidate source IP using Microsoft's recommended reverse DNS PTR check (ending in `search.msn.com`) followed by forward DNS confirming the same IP, or Microsoft's Verify Bingbot tool. Do not trust the User-Agent string alone and do not hardcode a static Bingbot IP allowlist.

## 6. Decision guide after logs arrive

- Verified Bingbot IP + WAF deny event + no origin request: investigate the specific WAF/CDN rule and request a narrowly scoped exception only if approved.
- Verified Bingbot IP + origin access log shows 403 without a WAF deny event: inspect Nginx/Apache configuration, application authorization, and origin error logs.
- Browser and simulated agents all 200, but verified real Bingbot receives 403: investigate source-IP policy, stale allowlists, bot verification, and edge events.
- All User-Agents 403 for the affected URL: investigate path permissions, general access restrictions, IP reputation/geoblocking, or upstream blocks.
- 429/503 rather than 403: investigate rate limiting or availability behavior rather than labeling it a 403.

No security control should be disabled globally. Any rule change requires explicit owner/management authorization, a narrow rule-specific change, and a rollback plan.

## 7. Conclusion and acceptance

**Completed:** robots.txt policy review; low-rate controlled User-Agent comparison; preservation of raw CSV/TXT output; interpretation of all nine responses. The controlled test shows HTTP 200 for Browser, simulated Bingbot, and Googlebot on the homepage, robots.txt, and sitemap.xml, with identical response bodies per target.

**Still unresolved:** whether genuine Microsoft Bingbot received 403 on the originally reported URL/time, and which component (if any) issued that response. Matching host/WAF/CDN logs and source-IP verification are still required to assign that root cause.

**Final status:** CONTROLLED TEST COMPLETE — ORIGINAL INCIDENT ROOT CAUSE UNRESOLVED / HOST LOG EVIDENCE REQUIRED. The User-Agent test portion of Item 5 is complete; do not claim the historical 403 is fixed or that genuine Bingbot has been independently verified. No Production or security configuration was changed. Task #15 remains Open / In Progress.


---

## 8. Activity 4 follow-up — formal evidence-availability disposition (2026-12-12)

**Activity 4 status:** BLOCKED — evidence-unavailable blocker formally documented; original genuine-Bingbot 403 root cause remains undetermined.

### Evidence inventory rechecked

The current Task 15 evidence package and prior conversation record were rechecked. They contain:
- The 2026-12-10 controlled 9-request User-Agent comparison (Browser / simulated Bingbot / Googlebot × homepage / robots.txt / sitemap.xml), all HTTP 200.
- Captured robots.txt policy from Dec 7 and Dec 10, with no Bingbot-specific disallow rule for ordinary public pages.
- The controlled test CSV and run summary.
- No exact original affected URL, incident timestamp/timezone, source IP, matching DirectAdmin access/error log entry, origin error-log event, WAF/ModSecurity rule event, or CDN/edge event.

The controlled test does not originate from a verified Microsoft Bingbot IP and cannot establish the behavior of genuine Bingbot. The absence of a Bingbot-specific robots rule also does not exclude WAF, firewall, edge, rate-limit, origin authorization or application-layer causes.

### Formal disposition

The acceptance alternative "formally recorded evidence-unavailable blocker" is met. Root cause is **UNDETERMINED — INSUFFICIENT INCIDENT-LEVEL EVIDENCE**. This is not a root-cause fix, not proof that Bingbot is currently allowed from Microsoft's crawler IP ranges, and not a finding that any particular security component caused the historical 403.

### Exact evidence required to unblock

1. Original incident URL and timestamp including timezone (or a narrow time window).
2. Source IP and full User-Agent from the original request, if present in the report/log.
3. Matching DirectAdmin access and error log lines with status and response size.
4. Matching hosting-provider WAF/ModSecurity event: rule ID, message, action and whether the request was blocked at edge or origin.
5. If a CDN/proxy is in use, the matching edge event/request ID.
6. Verify candidate source IP as genuine Bingbot by Microsoft's verification method or reverse DNS ending in `search.msn.com` followed by forward DNS confirmation.

Do not send credentials, cookies, authorization headers, or unrelated visitor records. If the host cannot retrieve historical logs, obtain an explicit provider response stating log retention/availability and preserve that as the final evidence-unavailable record.

### Change-control boundary

No WAF, ModSecurity, firewall, CDN, Nginx, Apache, application access-control, or bot-protection rule was changed. No allowlist was added. Any future change requires a specific correlated event, a narrow rule-level proposal, rollback plan and explicit authorization.

**Activity 4 acceptance:** BLOCKED — formal evidence-unavailable disposition complete; technical root-cause investigation cannot proceed until incident identifiers and host security/origin logs are supplied.
