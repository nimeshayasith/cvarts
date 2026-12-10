# QA evidence · 10 December 2026

| Check | Observed result |
|---|---|
| Branches | Local dev created from aa3fad2. Local nimesha created from dev in .worktrees/nimesha. Both remote creation mechanisms returned HTTP 403. |
| Install | npm ci succeeded. Zero vulnerabilities reported during the locked install. The host default Node v22.12.0 produced engine warnings. The pinned project runtime is v22.24.0. |
| Lint and strict TypeScript | Both passed. |
| Vitest | Five tests passed for environment validation, search/facets, exact-once URL encoding, consistent package price and sample content across supported variants. |
| Data and build | Preview data validation passed. Vite emitted 21 directly addressable routes and 404.html. |
| Raw HTML | validate:seo passed across all 22 documents, including links, local assets, metadata, structured data, sitemap and staging crawl controls. |
| Production readiness | validate:production exited 1 as intended. Each unapproved sample, package, contact, brand/legal and domain requirement is reported. |
| Browser | Chromium, Firefox and WebKit passed the no-JS journey, local Cloudflare routing, filtering, colour/page changes, request text, modal focus restoration and history navigation. Final single-worker suite completed with 10 passed. Two duplicate visual/axe cases were intentionally skipped outside Chromium. The Chromium run covers eight widths and five axe scans. |
| Visual review | Desktop, tablet and mobile screenshots in docs/qa. Corrected tablet overflow and miniature document text during review. |

Hosted HTTPS, public crawler access, staging sign-off, deployment smoke tests, physical device and assistive technology checks remain outstanding. No real messages were sent.
All three GitHub Actions YAML files parsed successfully. Execution on a hosted runner remains pending repository access.

The final npm run check completed successfully with the default two-worker configuration. It ran lint, strict TypeScript, five unit tests, data validation, the staging build, raw HTML SEO validation and all three browser engines. Playwright reported 10 passed and 2 Chromium-only duplicate cases skipped.
