# Deployment preparation

The GitHub repository is public. On 10 December 2026 the GitHub integration reported pull permission and no push permission. The organization’s subscription and branch/environment protections have not been verified. No workflows or Workers were activated.

## Local verification

Install Node from .nvmrc, run npm ci, then npx playwright install chromium firefox webkit (on Linux add --with-deps). Run npm run check. npm run preview starts Cloudflare's local asset handler at port 4173 after a successful build. npm run validate:production reports the pending business inputs. Set SITE_ENV=production and SITE_ORIGIN to the owner-verified HTTPS origin for a release build. Keep deployment credentials out of Vite variables.

## Actions deployment

CI checks pushes to nimesha and PRs to dev/main. Release pushes rebuild and test the exact commit, upload its dist artifact, and conditionally deploy that artifact after verifying the branch head. Repository variables STAGING_ORIGIN and PRODUCTION_ORIGIN supply public origins. Protected staging and production environments hold their respective Cloudflare credentials. Set exact branch policies and verify plan support before activation. STAGING_ACTIONS_DEPLOY and PRODUCTION_ACTIONS_DEPLOY are disabled by default and require explicit owner authorization to set to enabled.

## Native Cloudflare fallback

If protected deployment credentials are unavailable, leave both Actions deployment switches off. Configure two separate Workers Builds projects only after authorization. Restrict each to its corresponding branch and disable preview builds for other branches. For each environment run npm ci, browser installation where supported, then npm run check before its deploy command. Set SITE_ENV and SITE_ORIGIN explicitly. Production additionally runs npm run validate:production. If browser dependencies are unsupported there, require completed PR browser tests and run lint, typecheck, test, validate:data, build and validate:seo in the native build. Use the environment-specific Wrangler config and exactly one deployment authority.

## Release and rollback

Before enabling production, verify approved data, staging sign-off, DNS, HTTPS, alias policy, robots and real status codes. Run scripts/smoke.mjs against the authorized deployment and record commit, workflow run and Worker deployment ID. Check search crawler access and confirm the separate training-crawler decision. Rehearse rollback on staging. Recover a failed release with a reviewed revert and redeploy, or a supported rollback to a recorded deployment followed by Git reconciliation. Domain setup, Search Console/Bing verification, sitemap submission and rollback rehearsal remain owner-controlled release steps.
