# Task 15 — Bingbot 403 Investigation

**Date:** 2026-12-10  
**Finding / workstream:** T-SEO-008  
**Disposition:** INVESTIGATION DOCUMENTED — ROOT CAUSE UNRESOLVED / OWNER EVIDENCE REQUIRED  
**Production changes:** None.

## 1. Scope

Investigate reports of HTTP 403 responses affecting Bingbot. The acceptance criteria require either a cause supported by reproducible evidence, or an explicit blocked status caused by unavailable logs/access with a precise owner action.

## 2. Existing evidence reviewed

The repository's 2026-12-07 and 2026-12-10 priority audit captures were inspected.

### robots.txt

Both captures contain the same robots policy:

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

There is no Bingbot-specific group and no rule disallowing Bingbot from ordinary public pages. The wildcard group allows the rest of the site. Therefore, the captured robots.txt does **not** explain a 403 for normal public pages.

### Captured robots.txt response headers

- 2026-12-07: HTTP 200, `Server: nginx`, `Vary: Accept-Encoding,User-Agent`.
- 2026-12-10: HTTP 200, `Server: nginx`, `Vary: Accept-Encoding,User-Agent`.

The `Vary: User-Agent` response header means the response may vary by User-Agent; it does not prove that Bingbot is blocked and is not evidence of the cause of a 403.

## 3. Controlled live request limitation

A direct live open of `https://rajtm.ir/` and `https://rajtm.ir/robots.txt` through the available read-only web retrieval path returned an internal access error ("URL is not accessible via this tool"). This is **not** a verified HTTP 403 from the origin and must not be reported as one.

No direct controlled request matrix (browser vs Bingbot vs Googlebot from the same client/IP), no Bing Webmaster Tools Fetch as Bingbot / URL Inspection result, and no matching DirectAdmin access/error log or WAF/CDN security event were available in the repository or current connected access.

Consequently, there is not enough evidence to attribute the reported 403 to Nginx, Apache, ModSecurity/WAF, CDN, rate limiting, application code, or a crawler-IP allowlist.

## 4. Read-only diagnostic script prepared

A low-rate PowerShell 5.1-compatible script has been added:

[`task15-bingbot-403-diagnostic.ps1`](../scripts/task15-bingbot-403-diagnostic.ps1)

It sends sequential GET requests to the homepage, `robots.txt`, and `sitemap.xml` with three User-Agent values:
- Normal Chrome browser
- Bingbot
- Googlebot

It records UTC timestamps, status, redirect Location, Server, Retry-After, Content-Type, response byte count, SHA-256, elapsed time, and transport errors. It waits between requests, disables automatic redirects so the first response is visible, and makes no hosting/security/Production configuration changes.

**Important limitation:** this is a User-Agent simulation from the owner's client IP. A 403 for the simulated Bingbot string proves a User-Agent-sensitive response from that test context, but does not by itself prove what genuine Microsoft Bingbot IPs receive. A 200 likewise does not prove that the real crawler is allowed.

## 5. Exact owner actions required to unblock root-cause analysis

1. Run the script from Windows PowerShell 5.1:

   ```powershell
   powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$env:USERPROFILE\Desktop\task15-bingbot-403-diagnostic.ps1"
   ```

   First download/copy the repository script to the Desktop under that exact filename. If it is run from another path, use that exact path in the command.

2. Upload the generated `bingbot-ua-results-*.csv` and `bingbot-ua-run-*.txt` files to this evidence folder.

3. In DirectAdmin, export the access log and error log for the time window of the original Bingbot 403, including the requested URL, timestamp with timezone, source IP, User-Agent, status, and response size. Do not publish credentials, cookies, authorization headers, or unrelated visitor data.

4. Ask the hosting provider for the corresponding ModSecurity/WAF/security-event record for the same timestamp and source IP. Specifically request the rule ID / rule message, action, and whether the request was blocked at the edge or origin. If a CDN/proxy is in use, obtain the corresponding edge event too.

5. In Bing Webmaster Tools, provide the exact affected URL and the Fetch as Bingbot / URL Inspection result, including test time and status. Match it to the server/WAF log window.

6. For each IP in the real Bingbot log entries, verify authenticity using Microsoft's recommended reverse DNS lookup (PTR ending in `search.msn.com`) followed by forward DNS lookup confirming the same IP, or Microsoft's Verify Bingbot tool. Do not trust the User-Agent string alone and do not hardcode a static Bingbot IP allowlist.

## 6. Root-cause decision tree after evidence arrives

- Browser 200 + simulated Bingbot 403 from the same client: a User-Agent-dependent rule is likely; correlate with WAF and origin logs before assigning a rule owner.
- All User-Agents 403: investigate a general access restriction, IP reputation/geoblocking, path permissions, or upstream block.
- Browser and simulated agents all 200, while verified real Bingbot receives 403: investigate source-IP policy, stale IP allowlists, WAF bot verification, and edge events.
- WAF event shows a deny rule and no corresponding origin request: block occurred at WAF/CDN edge.
- Origin access log shows the 403 and no WAF deny event: inspect Nginx/Apache configuration, application authorization, and origin error logs.
- 429 or 503 instead of 403: investigate rate limiting or resource/availability behavior rather than labeling it a 403 issue.

No security control should be disabled globally. Any rule change requires explicit owner/management authorization, a narrow rule-specific change, and a rollback plan.

## 7. Conclusion and acceptance status

**What is established:**
- Captured robots.txt allows ordinary public crawling under `User-agent: *` and does not disallow Bingbot.
- robots.txt itself is not the evidenced cause of the reported 403.
- The captured robots.txt endpoint returned HTTP 200 from the owner's earlier test captures.
- A repeatable, low-rate, read-only User-Agent comparison script is prepared.

**What is not established:**
- Whether the reported 403 is reproducible today.
- Whether genuine Microsoft Bingbot IPs receive 403.
- Which component issues the 403 or which security rule triggers it.

**Final status:** BLOCKED — the root cause cannot be assigned without the owner's controlled request output and matching host/WAF/CDN logs. The owner actions above are the precise unblock requirements. This satisfies the plan's documented-blocker path, not a claim that the 403 has been fixed. Task #15 remains Open / In Progress.
