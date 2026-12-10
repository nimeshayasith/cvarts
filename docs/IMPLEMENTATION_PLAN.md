# Implementation plan
10 December 2026

| Brief phases | Deliverable and verification |
|---|---|
| 1–4 | Inspect repository and environment. Document public research, intent, routes and first briefs. |
| 5 | On nimesha, pin the React/TypeScript/Vite toolchain and commit a lockfile. Prove one meaningful route, shared registry, hydration and true 404 before expanding. Validate the static output in both staging and production configurations using synthetic data only in controlled tests. |
| 6–7 | Implement responsive editorial design, self-hosted licensed type, semantic header, hero and footer. Inspect desktop, tablet and mobile plus keyboard navigation. |
| 8–14 | Build package model, catalogue, details, deterministic guidance, all supported sample variants, optional package selection, encoded external inquiry and supporting routes. Keep the resource centre unpublished until reviewed content is available. |
| 15–19 | Verify rendered HTML, structured data, links, robots, sitemap, CSP, minimal client code and no tracking. Record accessibility and performance measurements. |
| 20–23 | Run clean install, lint, typecheck, Vitest, data validation, build, SEO validation, Playwright and production gate. Prepare distinct inactive Cloudflare configurations and trusted deployment workflows; review exact commit checks, deployment authority and rollback. |
| 24 | Report diff, test outputs, visual evidence, remaining release gates and deployment status. |

The first implementation milestone is a clean build with a directly addressable service route, no-JS navigation, correct initial metadata, hydrated interaction and a genuine 404 under the Cloudflare asset handler.