# Local Blog Hub — Initial DOM Baseline — 2026-12-02

**Environment:** XAMPP / `http://localhost/blog.html`  
**Local project root:** `C:\\xampp\\htdocs\\rajtm`  
**Evidence origin:** Console output and HTML source supplied by the user in the task conversation.  
**Evidence classification:** User-reported/manual observation; not independently executed by the assistant.

## 1. Article inventory

The local file `blogmaker/posts.json` was parsed with PowerShell. Results:

- JSON record count: 11
- Unique URL count: 11
- URL list was exported by the user to Desktop as `article-urls.txt`.

See the full URL list in [delivery report](../DELIVERY_REPORT_2026-12-02.md#3-فهرست-۱۱-url-یکتای-مقاله).

## 2. DOM and pagination output

The user supplied the following browser Console result for `http://localhost/blog.html`:

| Field | Value |
|---|---:|
| total | 11 |
| visible | 6 |
| hidden | 5 |
| pagination | صفحه 1 از 2 |
| canonical | `https://rajtm.ir/blog.html` |

The user also pasted the full `document.documentElement.outerHTML` into the conversation. The visible markup showed:
- `<html lang="fa" dir="rtl" class="js">`
- Page title: `وبلاگ راژ | مقالات برندینگ و دیجیتال‌سازی کسب‌وکار`
- One canonical element targeting `https://rajtm.ir/blog.html`
- 11 `article.blog-card` elements under `#blog-list`
- 6 cards without `hidden` and 5 cards with `hidden`
- Pagination text `صفحه 1 از 2`
- JavaScript pagination configured with `POSTS_PER_PAGE = 6`

## 3. Interpretation

The initial DOM contains all 11 article cards. On page 1, six cards are visible and five are hidden by the client-side pagination logic. This is consistent with 6 items per page and 11 total articles (2 pages). The canonical URL reported by the user is the expected Blog Hub URL.

## 4. Related manual tests already reported

- Page list and article page load locally.
- Full article content opens.
- Page 2 works with JavaScript enabled.
- Images and CSS on the article page display correctly.
- With JavaScript disabled, the article list and article content remain accessible; pagination is absent and all articles appear together. This is recorded as the current no-JS fallback, not as a content failure.

## 5. Artifact gaps — do not treat as completed

The HTML source was pasted into the conversation, but the user has not yet confirmed that a standalone `blog-hub-initial.html` file was saved. A raw HTTP response capture from `Invoke-WebRequest` has also not yet been supplied. A mobile screenshot has not yet been supplied.

Therefore:
- DOM values above are recorded as user-provided evidence.
- A standalone HTML capture is still pending.
- Raw server response and HTTP status capture are still pending.
- Mobile screenshot is still pending.

No Production changes were made.
