# Mobile lab performance · 10 December 2026

Lighthouse 13.8.0 measured the homepage served by the local Cloudflare asset handler. The mobile preset used simulated throttling and a cold navigation in headless Chrome. The raw result, including throttling parameters and audit details, is in qa/lighthouse-home.json.

| Measurement | Result |
|---|---:|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 69 |
| Largest contentful paint | 1.7 s |
| Cumulative layout shift | 0.001 |
| Total blocking time | 20 ms |
| Total transfer | 83 KiB |

The only failing binary audit was crawlability. Staging deliberately sends noindex in raw HTML and HTTP headers. Repeat the SEO audit on the authorized indexable production origin before evaluating the release target. Lighthouse reported a slower host CPU than its calibration reference. These are local lab results. Field LCP, INP and CLS require post-launch observations.

The final Vite build reported 3.12 kB gzip for site CSS and 1.03 kB gzip for the client entry. The React DOM chunk is loaded for interactive routes and measured 66.41 kB gzip. The homepage renders from HTML and uses locally hosted fonts.
The simulated network profile used 150 ms RTT, 1638.4 kbps throughput and a 4× CPU slowdown.
