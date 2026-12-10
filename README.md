# CvArts

A static React, TypeScript and Vite website for the CvArts CV writing and design studio. The local staging build includes six clearly identified fictional designs. Public release requires the owner inputs listed in docs/BLOCKERS.md.

Use Node from .nvmrc and run npm ci. Run npm run dev for a built preview on port 4173. For browser checks install Chromium, Firefox and WebKit with npx playwright install chromium firefox webkit. Run npm run check for the quality gates and npm run validate:production for strict launch readiness.

Start with docs/WEBSITE_SPEC.md and docs/SEO_STRATEGY.md. See docs/TECHNICAL_ARCHITECTURE.md for route generation and docs/DEPLOYMENT_GUIDE.md for release configuration. Generated output is in dist.