# Static architecture

A Vite client build emits hashed CSS, two Latin WOFF2 subsets and a small module that checks for interactive components. A separate Vite SSR build compiles the same React components for Node. The generator renders HTML once per record in src/routes.ts. Only catalogue and preview controls hydrate. Page navigation uses ordinary links, so initial content, history and page titles also work with JavaScript disabled. This repository had no existing router. The build-time renderer keeps the short route inventory and two interactive components independent of a runtime routing framework.

src/data.ts owns designs, supported options, package eligibility, integer minor-unit prices and public channels. src/resources.ts defines reviewed editorial content. An empty reviewed list omits the resource hub. src/quality.ts validates data before rendering. src/render.tsx generates titles, descriptions, canonicals, social metadata and visible-content-based JSON-LD. scripts/seo.ts parses built HTML and checks links and assets.

Development uses staging settings and a loopback canonical origin by default. Set SITE_ENV and SITE_ORIGIN explicitly for deployment. Strict production validation checks owner approvals before emitting a deployable artifact. Unknown paths use 404.html. The two Wrangler configurations use separate Worker names, drop-trailing-slash routing and static asset handling. The Node renderer, development dependencies and source files stay outside dist.

Use the Node version in .nvmrc. Exact npm package versions are in package.json and package-lock.json. npm run dev builds then runs the local Workers asset handler. Run npm run check to exercise the built site.
