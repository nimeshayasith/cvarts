# CvArts — Codex engineering instructions

## Source of truth
Read `docs/WEBSITE_SPEC.md` (v1.1) and `docs/SEO_STRATEGY.md` before making changes. If either is missing, stop and report the missing specification. Follow approved requirements; do not invent business information or silently expand scope. Record implementation decisions in `docs/DESIGN_DECISIONS.md` and QA evidence in `docs/QA_CHECKLIST.md`.

## Git and releases
- Repository: https://github.com/cvarts-dev/cvarts.git.
- Inspect `git status`, current branch, remote and existing files before edits. Preserve user changes. Routine work belongs on `nimesha`; do not switch a dirty working tree without approval.
- `nimesha` → PR → `dev` (staging) → reviewed release PR → `main` (production).
- Do not create/delete remote branches, force-push, merge PRs, push changes, activate deployments, configure secrets or buy services unless explicitly authorized. Owner manages branch creation. After authorized CI/CD setup, approved merges trigger deployment automatically.
- Never use GitHub Pages for the commercial production website. Cloudflare free static assets is the approved target. Use distinct staging/production targets and exactly one deployment authority per environment. Verify GitHub plan/visibility before adopting protected environments; see specification §10 for fallback.

## Architecture and UI/UX
- React + TypeScript (strict) + Vite; static output with prerendered public routes and real 404 handling. Use pinned compatible dependencies and committed lockfile. No runtime backend, database, login, CV uploads, checkout or AI-generated CVs.
- Charcoal #1F1F1F, mustard gold #D9A442, warm off-white #F0EFEB, white #FFFFFF. Light editorial hero, charcoal feature/footer sections. Manrope headings 500–600, Inter body 400; no Impact/Anton, excessive bolding or forced uppercase display headings. Original responsive components, not copied reference assets.
- Use semantic HTML, accessible navigation/dialogs, keyboard focus, contrast, reduced motion, mobile-first layouts and responsive imagery. Target WCAG 2.2 AA; do not claim certification. Keep components reusable and dependency footprint small.
- Live CV accent and page-count preview must show genuine matching fictional samples, all supported pages and valid option combinations. Deterministic career guidance, not AI or guaranteed ATS outcomes.
- Fixed package prices from typed approved data; no invented amounts or starting-price/quotation-only substitution. Validate published packages, options, license rights and contacts. Reject placeholders in production. Preview fixtures clearly labeled; no real customer CVs anywhere in repository.
- No personal information fields, tracking, external scripts or persistent storage by default. Inquiries contain only non-identifying selections and go to approved external contact channels. No private keys in client code or `VITE_` variables. Never print secrets.

## SEO and AI discovery — non-negotiable
- Complete evidence-based keyword research and content/route mapping before writing production pages. Do not invent volumes, competitor metrics, prices or search results. Follow the approved Manrope/Inter and fixed-price decisions even if older prompts differ.
- Implement build-time SSG for every published route, including template details; verify the raw HTML with JavaScript disabled. Use one route/content registry for generation, metadata, internal links and sitemap. No empty root shell, hash routing, bot-only content or catch-all 200 fallback. Preserve React live preview via hydration and lazy-load optional interactive code.
- Generate distinct title, description, visible H1, canonical, OG metadata and applicable JSON-LD in initial HTML. Use substantive content and real anchor hrefs; no doorway pages, fake claims, ratings or special AI markup promises. Explicitly exclude filter/preview/customization duplicates from sitemap. Do not add unapproved services or country pages.
- Generate environment-specific robots, sitemap and headers; production indexable, staging noindex with crawlable directives or access protection. Verify final HTTP 200/301/404, correct canonical host, no unwanted indexing of deployment aliases, and Cloudflare access for legitimate search crawlers. Permit OAI-SearchBot for search; training crawler policy is separate and must be recorded for owner approval.
- `validate:seo` is a required post-build CI gate on both deploy paths, including native Cloudflare fallback. Test raw HTML, links, metadata, schema, sitemap, headers and JS-disabled user journey; browser checks cover hydration and performance. Report genuine audit evidence, not guessed scores. Follow docs/SEO_STRATEGY.md for exact tests and targets.
- No GA4, pixels, personal data analytics or external tracking until separately approved; Search Console/Bing verification after owner-authorized launch. No ranking or AI citation guarantees.

## Workflow
1. Inspect repository, summarize relevant requirements and propose a small implementation milestone.
2. Implement only the requested phase. Add or update tests and documentation.
3. Run `npm ci` on clean install as needed, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run validate:data`, `npm run build`, `npm run validate:seo`, and applicable `npm run test:e2e`; use `npm run validate:production` for production readiness. Create these scripts during foundation work. Never claim an unrun test passed.
4. Review desktop and mobile screenshots (if browser tools are available), keyboard accessibility, real URLs, valid data, layout overflow, error states and performance. Report any unavailable testing capability.
5. Summarize changes, files, checks, screenshots if available, unresolved issues and next steps. Do not move to a public release with unapproved business content, unresolved P0 issues or missing owner release approval.

## Launch gates
Final logo variants; actual fixed package amounts and policies; licensed fictional template assets; verified business email, WhatsApp and social links; reviewed privacy/terms; approved visual QA; validated environment/domain config; documented branch/CI permissions; staging sign-off; production deployment activation. See `docs/WEBSITE_SPEC.md` §§12–13 for full acceptance requirements.
