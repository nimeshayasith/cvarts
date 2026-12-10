# Route inventory and internal links
10 December 2026

| Entry point | Essential next links | Initial HTML and indexing policy |
|---|---|---|
| / | Templates, featured details, services, process, contact | Index after release approval |
| /templates | Each published detail, guidance, services | Index clean catalogue. Show all links before hydration. |
| /templates/:slug | Catalogue breadcrumb, customize, related designs | Index only published slugs. Missing slug returns 404. |
| /templates/:slug/customize | Detail, packages and verified contact | Exclude from sitemap. Explain interactive controls and preserve a plain link to contact without JS. |
| /services | Eligible designs, process, inquiry | Index with verified package data. One pricing destination. |
| /how-it-works | Services, templates, contact | Index with approved process. |
| /about | Process, templates, contact | Index with genuine studio information. |
| /contact | Verified channels, privacy, FAQ | Index with actual channels. |
| /faq | Link each answer to service, process, catalogue or privacy | Index when substantive. |
| /privacy and /terms | Footer and verified contact | Proposed public noindex pending owner decision. |
| 404.html | Home and catalogue | Return HTTP 404 for unknown URLs and exclude from sitemap. |
| /resources and /resources/:slug | Reviewed guides, parent hub, genuinely related sample | Defer until substantive content exists. |

Primary navigation exposes Home, Templates, Services, How it works, About and Contact. The footer adds FAQ, privacy, terms and verified social channels. Generate links and sitemap entries from the same published registry. Only the root uses a trailing slash. Keep authenticated or crawlable-noindex staging independent of production. Confirm redirects, status codes, alias handling and headers against Cloudflare before sign-off.