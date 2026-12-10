# Local staging SEO audit · 10 December 2026

The post-build HTML validator passed on 21 routes plus the error document. It checked unique titles and descriptions, H1 text, canonical URLs, Open Graph, JSON-LD, internal links, asset paths, robots, headers and environment-specific sitemap membership. The staging sitemap contains zero URLs and robots.txt permits crawling of the noindex pages.

Playwright followed the JavaScript-disabled path from homepage to gallery, detail, customization and contact. Local Cloudflare tests verified HTTP 200 on services, a canonical redirect for the trailing slash, and HTTP 404 for an unknown route and an unknown template. The built artifact includes no unpublished resource hub or article.

Production domain, live response headers, search crawler access, alias redirection, webmaster verification and sitemap submission remain unverified. No production ranking, inclusion or field traffic measurement has been made. See PERFORMANCE_REPORT.md for the separate lab audit.