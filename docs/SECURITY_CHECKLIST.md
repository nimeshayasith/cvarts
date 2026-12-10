# Security and privacy review

- Reviewed generated static asset architecture. The app has no runtime API, accounts, free-text inquiry fields, uploads, checkout, analytics, client secrets or persistent selection storage. Catalogue search stays on the page.
- Contact configuration is centralized. Unconfigured channels produce no links. The unit suite checks that design-only inquiries omit price and URL decoding yields the original message. No test sends a real inquiry.
- CSS, scripts and fonts are same-origin. Local Worker tests verify the response CSP and staging noindex header. The CSP restricts frames, forms, base URLs, scripts, styles and network destinations. JSON-LD escapes the less-than character.
- npm ci reported zero known vulnerabilities for the locked dependency tree during this run. The original Vitest development dependency was upgraded after npm surfaced advisories.
- GitHub workflows use read-only repository permissions, pinned official action SHAs, trusted push-only deployment gates and per-environment credentials. No tokens or services were configured.
- Actual account permissions, hosted headers, alias behavior, retention policy and external provider controls require owner review before release.