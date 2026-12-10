# Design and implementation decisions

The homepage introduces the human writing service, /services owns fixed-package comparisons, and /templates lets visitors inspect designs. Package selection is independent of template choice. The reviewed resource collection controls whether its hub exists.

Use a light warm hero, charcoal guidance and footer, gold actions with charcoal text, medium Manrope headings and Inter body. The small framed CA mark is provisional. Use original HTML document layouts for every supported page and accent so sample contents and reading order can be inspected. Render ordinary navigation and the initial sample at build time. Reveal interactive controls after hydration and explicitly return focus to the control that opened a modal.

The local Cloudflare asset handler demonstrated direct static navigation, no-trailing-slash canonical redirects and a true missing-page status. See QA_CHECKLIST.md for actual verification.