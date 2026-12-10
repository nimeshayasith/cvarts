# CvArts — SEO & AI Search Strategy (v1.1)

**Mandatory companion to `WEBSITE_SPEC.md`.** Adapted from the owner-provided SEO master prompt; approved decisions in the main specification govern. This is a requirements and research plan, not completed competitor/keyword research, a measured audit or an implementation report. Candidate pages and services require real content, approval and licensing before publication. Technical references were reviewed on 2026-12-10.

## 1. Role and expertise

Act as a senior SEO strategist, full-stack web architect, UI/UX designer, content strategist, digital marketing specialist and web performance optimization engineer with extensive experience building internationally competitive, search-engine-friendly professional service websites.

Your task is to plan, design, develop and optimize a production-ready website for **CvArts**, ensuring that organic search visibility, technical excellence, brand credibility, accessibility and customer conversion are fundamental architectural requirements.

Do not build merely a visually attractive website. Build a sustainable, scalable, SEO-first digital business platform.

## 2. Business information

- **Brand name:** CvArts
- **Brand slogan:** The Art of Professional Success.
- **Industry:** Résumé Design, CV Writing and Career Branding
- **Business model:** Online professional service business
- **Primary market:** Sri Lanka
- **Secondary market:** International customers
- **Primary language:** English
- **Customer communication:** WhatsApp Business and business email
- **Website type:** Static, SEO-friendly professional service and marketing website

The website must not require customers to create accounts, upload confidential documents or store personal information in a website database.

## 3. Brand identity and design system

Follow a premium contemporary creative studio aesthetic inspired by minimalist Swiss typography, modern art galleries and bold editorial design.

Use the following brand colours:

- Charcoal Black: #1F1F1F
- Mustard Gold: #D9A442
- Warm Off-White: #F0EFEB
- Pure White: #FFFFFF

Typography:

- Primary headings: Manrope, weight 500–600
- Body content and supporting typography: Inter, weight 400; navigation/buttons 500–600
- Avoid heavy Anton/Impact display typography; keep approved framed CA logo direction.

Use the official CvArts logo and geometric CA monogram.

Maintain a professional, artistic, trustworthy and internationally recognizable visual identity.

Avoid excessive animations, unnecessary decorative elements, heavy visual effects and generic corporate website layouts.

Ensure visual design decisions do not negatively affect accessibility, performance or search engine visibility.

## 4. Pre-development SEO research

Before implementing the website:

- Research relevant Sri Lankan and international competitors.
- Analyze competitor website architecture, service pages, content, keywords and user experience.
- Identify commercial, transactional, informational and navigational search intent.
- Research primary, secondary, semantic and long-tail keywords.
- Identify content gaps and opportunities.
- Develop a keyword-to-page mapping strategy.
- Identify potential keyword cannibalization.
- Analyze customer questions and common search queries.
- Develop an internal linking strategy.
- Identify realistic opportunities for organic search growth.

Do not fabricate keyword search volumes, keyword difficulty scores, competitor traffic or market statistics. Clearly distinguish verified research from assumptions.

## 5. Target keyword strategy

Research and validate keywords including:

### Sri Lankan commercial keywords

- CV writing service Sri Lanka
- Professional CV design Sri Lanka
- CV making service Sri Lanka
- Resume writing service Sri Lanka
- ATS-friendly CV Sri Lanka
- Europass CV Sri Lanka
- CV preparation service Sri Lanka
- Professional CV makers Sri Lanka
- Cover letter writing service Sri Lanka
- LinkedIn profile optimization Sri Lanka
- CV for foreign jobs Sri Lanka

### International commercial keywords

- Professional resume writing service
- Professional CV design service
- ATS-friendly resume writing
- International CV writing service
- Europass CV writing service
- Executive resume writing service
- Professional career branding services
- Technical resume writing service

### Informational keywords

- How to write a CV
- How to create a professional CV in Sri Lanka
- Best CV format for fresh graduates
- ATS-friendly CV format
- CV format for foreign jobs
- Europass CV format
- Engineering CV examples
- CV without work experience
- CV vs resume
- How to write a professional cover letter

Assign a distinct primary search intent to each indexable page. Use related keywords naturally without keyword stuffing.

## 6. Website information architecture

Design a scalable, hierarchical website structure using clean, descriptive URLs. The candidate routes below are illustrative; use the canonical no-trailing-slash convention from WEBSITE_SPEC.md (except `/`). Existing approved P0 pages remain; pricing may be integrated into `/services`, and unapproved service/portfolio/resource pages remain unpublished. See §25 for implementation detail.

### Main pages

- `/`
- `/about/`
- `/services/`
- `/templates/`
- `/portfolio/`
- `/pricing/`
- `/how-it-works/`
- `/resources/`
- `/faq/`
- `/contact/`
- `/privacy`
- `/terms`

### Dedicated service pages

- `/services/cv-writing/`
- `/services/cv-design/`
- `/services/resume-writing/`
- `/services/ats-friendly-cv/`
- `/services/europass-cv/`
- `/services/international-cv/`
- `/services/cover-letter-writing/`
- `/services/linkedin-profile-optimization/`
- `/services/career-branding/`
- `/services/cv-review/`

Only publish separate service pages when each page provides genuinely distinct value. Consolidate overlapping services where necessary to avoid duplicate content and keyword cannibalization.

### Profession-specific pages

Develop useful landing pages for:

- Engineering professionals
- Software developers
- IT professionals
- University students
- Fresh graduates
- Accounting professionals
- Healthcare professionals
- Hospitality professionals
- Skilled trade workers
- Executives and managers
- Foreign employment applicants

Each page must contain original, profession-specific guidance rather than automatically generated variations of the same content.

## 7. International SEO strategy

Develop an international CV guidance section covering country-specific recruitment practices.

Potential target countries:

- Sri Lanka
- Australia
- United Kingdom
- United States
- Canada
- Germany
- Singapore
- Malaysia
- Japan
- United Arab Emirates
- New Zealand
- Other European countries

Country-specific content should explain:

- Preferred CV or résumé formats
- Recommended document length
- Personal information conventions
- Photograph requirements and conventions
- ATS compatibility considerations
- Professional terminology
- Recruitment practices
- Common application mistakes

Verify country-specific information using authoritative sources.

Do not create thin country landing pages that merely replace country names. Do not misrepresent CvArts as having physical offices in these countries.

Implement hreflang only when genuine language or regional page variants are introduced.

## 8. Homepage content architecture

Design the homepage using the following content hierarchy.

### Hero section

Suggested primary heading:

Professional CV Writing & Résumé Design Services in Sri Lanka

Supporting content:

Explain how CvArts helps students, graduates, professionals and international job applicants present their qualifications, achievements and career potential through professionally crafted CVs.

Primary call to action:

- Get Your Professional CV

Secondary call to action:

- Explore CV Templates

### Remaining homepage sections

1. Brand introduction and unique value proposition.
2. Professional services overview.
3. Featured CV and résumé templates.
4. Industry-specific CV solutions.
5. ATS-friendly résumé design.
6. Europass and international CV services.
7. How our service works.
8. Portfolio and sample transformations.
9. Pricing or service packages.
10. Why choose CvArts.
11. Genuine customer testimonials when available.
12. Frequently asked questions.
13. Featured career resources.
14. WhatsApp and email contact options.
15. Comprehensive footer navigation.

Do not invent customer testimonials, successful employment statistics, certifications, completed projects or awards.

## 9. On-page SEO requirements

For every indexable page, implement:

- A unique and descriptive HTML title.
- A unique meta description.
- A logical primary H1 heading.
- Hierarchically organized H2 and H3 headings.
- Descriptive, human-readable URLs.
- Relevant and original content.
- Self-referencing canonical URLs where appropriate.
- Descriptive image alternative text.
- Meaningful internal links.
- Breadcrumb navigation where useful.
- Relevant calls to action.
- Open Graph metadata.
- Social sharing metadata.
- Appropriate structured data.

Use natural language that satisfies the user's search intent.

Do not use meta keyword tags, hidden SEO text, excessive keyword repetitions or misleading headings.

Do not impose arbitrary word counts. Content length must be determined by usefulness and search intent.

### Example homepage metadata

Title:

Professional CV Writing & Design in Sri Lanka | CvArts

Meta description:

Stand out with CvArts' professional CV writing, ATS-friendly résumé design, Europass CVs and career branding services for Sri Lankan and international job seekers.

Canonical URL:

Use the verified production domain.

## 10. Content marketing and topical authority

Develop a sustainable career resource centre with interconnected content clusters.

### CV writing cluster

- Complete guide to writing a professional CV
- Sri Lankan CV formats and examples
- CV writing mistakes to avoid
- How to write a CV without work experience
- How to present professional achievements
- How to write an effective professional summary

### ATS optimization cluster

- What is an Applicant Tracking System?
- How to create an ATS-friendly CV
- How to optimize résumé keywords
- Common ATS compatibility mistakes
- ATS-friendly CV layout examples

### International employment cluster

- Europass CV guide
- Australian résumé formats
- UK CV formats
- American résumé formats
- German CV conventions
- CV preparation for Middle Eastern employment

### Career development cluster

- Cover letter writing
- LinkedIn profile optimization
- Job application strategies
- Personal branding
- Professional portfolio development
- Interview preparation

Create contextual internal links between educational articles, templates and relevant commercial service pages.

Every article must provide practical, accurate and original information. Include credible references, examples, publication dates, meaningful update dates and genuine author information where appropriate.

Avoid mass-producing low-quality AI-generated articles.

## 11. CV template catalogue

Develop an SEO-friendly professional template catalogue.

Each published template should have:

- A unique template name.
- A descriptive URL.
- Optimized preview images.
- A detailed HTML description.
- Recommended industries.
- Suitable experience levels.
- Layout characteristics.
- ATS compatibility considerations.
- Recommended use cases.
- Related templates.
- Relevant service links.
- A clear WhatsApp or email inquiry option.

Create relevant catalogue categories such as:

- Professional
- Minimalist
- Modern
- Creative
- ATS-oriented
- Europass
- Academic
- Engineering
- Graduate
- Executive

Ensure useful template information is available as crawlable HTML text and is not embedded exclusively inside images.

Clearly distinguish illustrative sample résumés from actual customer work.

## 12. Technical SEO architecture

Use the approved React + TypeScript + Vite stack with mandatory build-time static site generation. Evaluate the existing project architecture and choose a compatible prerendering method (React Router framework-mode prerender or a Vite SSR build-time renderer). No framework migration or runtime SSR server without explicit owner approval. See §25.

Technical requirements:

- Search-engine-readable HTML.
- Server-generated or statically generated content.
- Crawlable anchor links.
- Consistent URL structures.
- Correct HTTP status codes.
- HTTPS enforcement.
- XML sitemap generation.
- Properly configured robots.txt.
- Canonical URL management.
- Correct handling of trailing slashes.
- Permanent redirects for moved pages.
- Custom 404 page returning HTTP 404.
- Prevention of broken internal links.
- Prevention of redirect loops.
- Prevention of duplicate indexable URLs.
- Appropriate indexing controls for staging and development environments.
- Mobile-first responsive implementation.

Avoid relying entirely on client-side JavaScript to render essential content.

The production website must remain publicly accessible and crawlable without authentication.

## 13. Structured data implementation

Implement accurate JSON-LD structured data using Schema.org vocabulary where appropriate.

Potential schema types:

- Organization
- WebSite
- WebPage
- Service
- BreadcrumbList
- Article
- BlogPosting
- ImageObject
- Offer, where genuine pricing information is published

Include only truthful and verifiable business information.

Do not implement fake review markup, fabricated ratings, nonexistent office locations or misleading LocalBusiness data.

Do not assume that structured data automatically guarantees rich results.

Validate supported markup using Google's Rich Results Test and validate general vocabulary using Schema Markup Validator.

## 14. Performance optimization

Design the website to achieve excellent Core Web Vitals.

Performance targets:

- Largest Contentful Paint (LCP): 2.5 seconds or less.
- Interaction to Next Paint (INP): 200 milliseconds or less.
- Cumulative Layout Shift (CLS): 0.1 or less.

Aim for the good thresholds at the 75th percentile of real-user visits when sufficient field data becomes available.

Implementation requirements:

- Minimize JavaScript.
- Remove unused CSS and dependencies.
- Use optimized WebP or AVIF images.
- Use SVG for suitable logos and vector graphics.
- Implement responsive image sizes.
- Lazy-load below-the-fold images.
- Do not lazy-load the primary LCP image.
- Reserve image dimensions to prevent layout shifts.
- Optimize font loading.
- Prefer appropriately licensed, self-hosted WOFF2 fonts.
- Use compression and efficient caching.
- Use CDN delivery where appropriate.
- Reduce unnecessary third-party requests.
- Avoid render-blocking resources where possible.

Aim for Lighthouse scores of 95 or above across Performance, Accessibility, Best Practices and SEO on representative pages.

Treat Lighthouse scores as diagnostic targets rather than guarantees of search rankings.

## 15. Mobile-first optimization and accessibility

Ensure excellent usability across mobile phones, tablets, laptops and desktop computers.

Follow WCAG 2.2 AA accessibility requirements.

Implement:

- Semantic HTML.
- Accessible navigation.
- Keyboard accessibility.
- Visible focus indicators.
- Sufficient colour contrast.
- Descriptive link text.
- Accessible buttons.
- Meaningful image alternative text.
- Screen reader compatibility.
- Reduced-motion support.
- Appropriately sized touch targets.
- Responsive typography.

Ensure the mustard gold brand colour is used with appropriate contrast.

## 16. Conversion rate optimization

Build clear customer conversion paths throughout the website.

Primary conversion channels:

- WhatsApp Business
- Business Gmail

Potential calls to action:

- Get Your Professional CV
- Request a CV Review
- Explore CV Templates
- View Fixed-Price Packages
- Contact CvArts
- Discuss Your Requirements
- Start Your Career Branding Journey

Implement a lightweight WhatsApp contact option.

Provide service-specific prefilled WhatsApp messages where appropriate.

Make pricing, delivery expectations, revision policies and service limitations transparent.

Avoid intrusive pop-ups, misleading urgency, fake discounts and disruptive advertising.

## 17. Trust, authority and credibility

Strengthen the website's credibility through content that demonstrates experience, expertise, authoritativeness and trustworthiness.

Include:

- Genuine business and team information.
- Clear descriptions of the service process.
- Original CV design samples.
- Transparent service packages.
- Accurate contact information.
- Genuine customer feedback when available.
- Privacy policy.
- Terms and conditions.
- Clear revision policies.
- Professional content authorship.
- Relevant authoritative references.

Explain ATS compatibility accurately without guaranteeing that a résumé will pass every recruitment system.

Never guarantee employment, interviews, visa approval or recruitment success.

## 18. AI search visibility and semantic optimization

Make the website understandable to conventional search engines and AI-powered search systems.

Potential discovery platforms include:

- Google Search
- Google AI Overviews
- Bing
- ChatGPT Search
- Perplexity
- Other AI-assisted search systems

Implement:

- Consistent brand and business descriptions.
- Clearly defined services.
- Structured and crawlable HTML.
- Direct answers to common questions.
- Well-organized headings.
- Accurate structured data.
- Original, evidence-supported content.
- Consistent business identity across official platforms.
- Credible references.
- Clear author and organization information.

Evaluate emerging AI search practices critically. Do not claim that experimental files, special markup or optimization methods guarantee inclusion in AI-generated answers.

## 19. Analytics and search engine monitoring

Prepare integrations for (Search Console and Bing owner-authorized after launch; GA4 and all tracking disabled by default pending explicit consent/privacy approval):

- Google Search Console
- Google Analytics 4
- Bing Webmaster Tools
- Google PageSpeed Insights
- Google Lighthouse

If the owner separately approves analytics after privacy review, configure privacy-conscious conversion events such as:

- WhatsApp link clicks
- Email link clicks
- Service page visits
- Template views
- Pricing page visits
- Contact page visits
- Package selection clicks

Do not transmit customer résumé contents, email addresses, phone numbers or other personal information to analytics services.

Implement appropriate privacy disclosures and consent mechanisms where required.

## 20. Security and privacy

Maintain a secure, minimal architecture.

Requirements:

- HTTPS.
- Appropriate security headers.
- Content Security Policy.
- Secure external links.
- Dependency vulnerability checks.
- No exposed API keys.
- No unnecessary backend infrastructure.
- No customer database.
- No unnecessary customer data collection.
- No confidential CV documents stored on the public website.

Customer-specific information should be handled through approved communication channels with appropriate privacy safeguards.

## 21. Off-page SEO and brand development

Develop an ethical organic brand growth strategy using:

- LinkedIn Company Page
- Facebook Business Page
- Instagram Business Account
- WhatsApp Business
- Relevant professional communities
- University career development communities
- Original career education resources
- Legitimate partnerships
- Relevant editorial backlinks

Maintain consistent brand naming, logo usage, business descriptions and contact information across all official platforms.

Do not purchase spam backlinks, participate in link schemes or create fake business listings.

Do not create a Google Business Profile for an online-only business that does not meet current eligibility requirements. Do not invent a physical location.

## 22. Implementation phases

### Phase 1 — Research and planning

Produce:

- Competitor analysis.
- Keyword research.
- Search intent classification.
- Keyword-to-page mapping.
- Content gap analysis.
- Website sitemap.
- Internal linking architecture.
- Content strategy.
- Technical architecture recommendation.

### Phase 2 — Content development

Produce:

- Homepage content.
- Service page content.
- About page content.
- Template catalogue content.
- Pricing page structure.
- Frequently asked questions.
- Initial career resource articles.
- SEO metadata for each page.

### Phase 3 — Website development

Implement:

- Reusable UI components.
- Responsive layouts.
- SEO metadata system.
- Structured data system.
- Content management structure.
- Template catalogue.
- Service landing pages.
- Resource centre.
- Contact integrations.
- Performance optimizations.

### Phase 4 — SEO and quality assurance

Test:

- Website crawlability.
- Indexing configurations.
- HTML metadata.
- Structured data.
- Internal links.
- Accessibility.
- Mobile responsiveness.
- Core Web Vitals.
- Lighthouse performance.
- Security.
- Conversion tracking.
- Sitemap accuracy.
- Cross-browser compatibility.

### Phase 5 — Production deployment

Prepare:

- Production domain configuration.
- Hosting configuration.
- HTTPS setup.
- Search Console verification.
- Sitemap submission.
- Bing Webmaster Tools verification.
- Analytics configuration.
- Post-launch SEO monitoring plan.

### Phase 6 — Continuous optimization

Develop a 30-day, 60-day and 90-day SEO improvement roadmap based on actual performance data.

Monitor:

- Organic search impressions.
- Organic search clicks.
- Indexed pages.
- Search query performance.
- Click-through rates.
- Organic landing page performance.
- Core Web Vitals.
- WhatsApp and email conversions.
- Content gaps.
- Technical SEO issues.

## 23. Required documentation

Generate and maintain the following project documentation:

- `README.md`
- `SEO_STRATEGY.md`
- `KEYWORD_RESEARCH.md`
- `KEYWORD_MAPPING.md`
- `CONTENT_STRATEGY.md`
- `INFORMATION_ARCHITECTURE.md`
- `DESIGN_SYSTEM.md`
- `TECHNICAL_ARCHITECTURE.md`
- `PERFORMANCE_REPORT.md`
- `ACCESSIBILITY_REPORT.md`
- `SECURITY_CHECKLIST.md`
- `SEO_AUDIT.md`
- `DEPLOYMENT_GUIDE.md`
- `CONTENT_CALENDAR.md`

Document all important technical decisions, assumptions, testing results and outstanding requirements.

## 24. Final acceptance criteria

The completed CvArts website must be:

- SEO-first.
- Mobile-first.
- Accessible.
- Secure.
- High-performance.
- Internationally scalable.
- Easy to maintain.
- Content-driven.
- Search-engine crawlable.
- Customer-conversion focused.
- Consistent with the CvArts brand identity.

Follow Google's Search Essentials, Google Search Central developer documentation, Schema.org standards, Core Web Vitals recommendations and recognized web accessibility guidelines.

Do not promise first-page Google rankings or guaranteed organic traffic.

Do not fabricate business information or research data.

**Begin with research, keyword mapping, website architecture and content planning before writing production code. Present the complete strategy, explain your technical decisions and identify missing business information. Proceed to implementation after the planning stage has been reviewed.**

The ultimate objective is to establish CvArts as a credible, discoverable, premium professional résumé design and career branding studio serving Sri Lankan and international customers.

**CvArts — The Art of Professional Success.**
---

## 25. Binding implementation contract — React/Vite static generation

### 25.1 Foundation proof of concept

Use React Router framework-mode prerendering with runtime SSR disabled if compatible with the existing React/Vite project. Otherwise, use Vite client and SSR builds with a Node build-time renderer (React `renderToString` or compatible static prerender API). Record the choice, versions, routing conventions and tests in `docs/TECHNICAL_ARCHITECTURE.md`. No paid service, runtime server or bot-specific HTML. React hydration must use the same initial data and component tree; browser-only effects must not run at build time. Prefer code splitting and hydrate only necessary interactive areas where supported. Avoid a second application tree solely for crawlers.

One typed route registry must define canonical path, title, description, H1/content source, indexability, last meaningful revision, applicable JSON-LD and published state. Generate all published routes, including dynamic template slugs and approved articles, from that registry. Static public navigation uses real `<a href>` links (React Router links are acceptable when rendered as anchors). Use the History API if navigating client-side; update route metadata, focus and scroll correctly. No hash-based primary page routes. Content and ordinary contact links must work without JavaScript; preview controls may require it and must gracefully explain this.

Pipeline contract:

```text
Approved typed data/content + route registry
    -> validate data, content, licenses and URL inventory
    -> Vite client build and build-time rendering
    -> complete HTML files + hashed JS/CSS + optimized assets
    -> generate sitemap.xml, robots.txt, headers, real 404.html
    -> validate:seo -> browser and accessibility checks
    -> deploy immutable dist artifact to Cloudflare static assets
```

Use `dist/index.html`, `dist/services/index.html` (or `dist/services.html` if using no-trailing-slash file convention), and equivalent per-route HTML. Normalize framework output into `dist/`; don't deploy Node server bundles. Set and test Wrangler `assets.html_handling` consistent with chosen canonical path (`drop-trailing-slash` is the proposed choice); `assets.not_found_handling: "404-page"`. For no-trailing-slash routes, verify direct /services and /services/ behavior against actual preview hosting, not just Vite dev. Redirect aliases once to canonical URL. No SPA fallback returning 200 for nonexistent pages. Keep public deployment aliases off index (disable the production workers.dev alias after custom domain activation or ensure a tested redirect); never serve duplicate indexable copies. Until a custom domain is verified, owner can choose the stable provider URL as canonical or keep preview noindex.

### 25.2 Candidate keyword-to-page mapping (hypotheses, not measured research)

| Canonical candidate | Main intent / keyword | Supporting topics | Release condition |
|---|---|---|---|
| `/` | CV writing service Sri Lanka | professional CV design, résumé service, local and overseas applicants | P0, actual approved offering |
| `/services` | CV service packages Sri Lanka | deliverables, revisions, fixed LKR pricing | P0, verified prices |
| `/services/ats-friendly-cv` | ATS-friendly CV Sri Lanka | text-readable layouts, tailoring, limitations | Approved offering and reviewed sample |
| `/services/europass-cv` | Europass CV Sri Lanka | European CV conventions, when appropriate | Approved service and official sources |
| `/services/international-cv` | CV for foreign jobs Sri Lanka | country guidance, format considerations | Distinct offering and content |
| `/templates` | CV templates Sri Lanka | styles, roles, experience levels | P0, licensed fictional examples |
| `/templates/:slug` | specific CV template name and role | page count, example, layout, intended application | P0, unique meaningful HTML |
| `/pricing` | CV writing prices Sri Lanka | fixed package comparison | Only if useful separately; otherwise use /services |
| `/resources/graduate-cv-guide` | CV format for fresh graduates | education, projects, no experience | P1, authored guide |
| `/resources/ats-cv-guide` | how to create an ATS-friendly CV | parser caveats, examples | P1, evidence-backed guide |
| `/guides/:country` | CV/resume format for country | verified country-specific norms | P1, unique content, no false office claims |

Research each candidate using dated public search results for Sri Lanka and relevant markets, Google Trends where useful (relative interest, not volumes), optional authorized Keyword Planner data, competitor public pages, and later Search Console. Record query, region/language, date, result URLs, observations, intent, suggested page, and confidence. Do not claim this table is verified demand. Merge overlapping CV writing/design/resume pages unless actual differences justify them. Do not ship automated city/country/industry variants or thin landing pages. A genuinely useful page may use related terms without exact-match repetition.

### 25.3 Indexation and environment policy

| Route class | Production policy | Sitemap |
|---|---|---|
| Published main, service, template detail and editorial pages | 200, indexable, self-canonical | Include |
| Unpublished or missing slugs | 404 | Exclude |
| Template customization standalone route | 200, noindex, accessible, no canonical conflict; links back to detail | Exclude |
| Filters, sort, color and pagination variants of same content | Prefer local state, no crawlable combinatorial links; canonical clean catalogue if identical query variants exist | Exclude |
| Privacy/terms | Public; proposed noindex unless owner chooses indexable | Exclude if noindex |
| Staging & preview | Authenticated if private, otherwise crawlable noindex via response header and HTML meta; no production sitemap | Exclude |

Choose one canonical scheme (HTTPS + preferred host + no trailing slash except root). Generate absolute canonical and OG URLs from verified `SITE_ORIGIN`; fail production validation on placeholder/staging URLs or noindex on public indexable routes. No conflicting canonical and noindex as a generic duplicate remedy. XML sitemap includes only canonical published indexable URLs returning 200 and honest `lastmod` where known, not the build timestamp for unchanged pages. Expose `/robots.txt` and `/sitemap.xml` as actual files. Do not block CSS/JS required by crawlers. Sitemap submission is a discovery hint, not guaranteed indexing.

Example production robots policy (generate with real origin, not literal placeholder):

```text
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

# Optional only after owner approves opting out of model training:
# User-agent: GPTBot
# Disallow: /

Sitemap: https://<verified-production-host>/sitemap.xml
```

OAI-SearchBot enables eligibility for ChatGPT search discovery; GPTBot training policy is independent. Googlebot/Bingbot and other legitimate search crawlers must not be unintentionally blocked by Cloudflare bot settings, WAF challenges or authentication on production. Verify user-agent access and provider-recommended IP ranges for bots where appropriate; do not blindly exempt spoofed user agents from security rules. Check Perplexity's current official crawler policy before adding any explicit bot rules. For staging use X-Robots-Tag noindex and meta noindex; if relying on noindex, do not simultaneously disallow crawling via robots. Access protection is the actual confidentiality boundary. No llms.txt requirement: Google explicitly says AI search doesn't need it or special AI markup; optionally evaluate separately for other consumers, never substitute for HTML or claim guaranteed results.

### 25.4 Metadata and content requirements

Home title proposal: `Professional CV Writing & Design in Sri Lanka | CvArts`. Home H1 proposal: `Professional CV writing & résumé design in Sri Lanka`. Retain the slogan and artistic brand line as supporting text, not as a replacement for descriptive service information. Final copy must reflect confirmed offerings. Example description: `Explore professionally crafted CVs, résumé templates and personalized career branding services for Sri Lankan and international job seekers.` Unique descriptions per page; no rigid character-count rule. Use visible headings, descriptive HTML paragraphs, comparisons, examples, appropriate alt text, Open Graph title/description/url/image (absolute), and social card metadata. Do not stuff keywords into alt text. Each article identifies real author/reviewer where available, meaningful dates, citations and examples. Use HTML text accompanying previews; the image is not the only source of essential information.

Use JSON-LD from the same typed data as visible content: Organization with stable @id (`<origin>/#organization`), verified URL/logo/sameAs; WebSite and appropriate WebPage; Service linked to provider, genuine Offer with numeric price and LKR currency if published; BreadcrumbList on eligible hierarchy; Article/BlogPosting for authored guides. Schema.org vocabulary is not the same as Google's rich-result eligibility. FAQ can be helpful HTML; do not promise FAQ rich results for this business. No fabricated ratings, review schema, physical address, awards, JobPosting or Product markup that misrepresents the offer. Escape script-breaking content safely and test CSP with JSON-LD. Use Schema Markup Validator and Google Rich Results Test for supported types.

### 25.5 AI discovery and authority

Google AI Overviews/AI Mode: focus on indexable, helpful original pages and Search Essentials; verify current Search Console generative AI inclusion setting if available. No separate AI ranking guarantee, special schema, keyword density or AI text file requirement. ChatGPT Search: permit OAI-SearchBot, provide explicit service/pricing/guidance content, and verify reachability. Bing/Copilot: Bing Webmaster Tools sitemap and current guidance, optionally IndexNow for changed production URLs after owner approval. Perplexity: verify documented discovery controls and maintain accessible factual text. Use honest, consistent entity information across CvArts website and verified business profiles. Publish answer-first explanations, concrete reviewed examples, pros/cons and sourced country guidance, not contrived question pages or text designed to manipulate AI systems. Measure AI discovery separately where platform reporting is available; manual citation checks are samples, not dependable rankings.

### 25.6 Required CI and release evidence

`npm run validate:seo` runs after `npm run build` on nimesha/PRs and on exact dev/main deployment commits. Implement with a Node HTML parser, route registry and local static host/preview where appropriate. Add to native Cloudflare build fallback as well. It must fail on missing HTML, duplicate route paths, missing/duplicate titles or descriptions for indexable pages, missing/incorrect canonical, missing visible primary heading/content, broken internal links/assets, malformed JSON-LD or sitemap, mismatched route indexability, staging hostname leakage, production placeholder contacts/prices, or a site-wide production noindex. Validate HTTP status/redirects/headers using actual Cloudflare preview and smoke tests after deployment (local file inspection alone is insufficient). Avoid using a fixed arbitrary content word count as a gate; manual quality review checks intent and originality.

Playwright cases: direct route loads with JS disabled (visible service name, description, template guidance, real links); client hydration has no unexpected mismatch/error; mobile gallery/filter/preview and contact links work; deep links, back/forward, unknown URL 404; canonical/trailing slash redirect; prod and stage headers/sitemap checked separately. Lighthouse mobile ≥95 stretch in Performance, Accessibility, Best Practices, SEO; release minima inherited from main spec, document device/network settings and any exceptions. p75 LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 once real-user data exists; no claim of achieved field thresholds before measurement. Use repeatable lab checks, image/font optimization and privacy-preserving field reports when available. Report no-JS screenshots, static HTML samples, audit logs and test results by commit. Never send a real inquiry in tests.

### 25.7 Post-launch plan (owner approval for account actions)

Day 0–30: verify production domain in Google Search Console and Bing Webmaster Tools, submit sitemap, inspect homepage/services/templates, record indexed pages, errors, impressions and clicks. Verify real contact links, provider logs and bot accessibility. Fix crawl/index errors before adding pages. Day 31–60: review actual search queries and page performance, improve titles/content where evidence supports it, publish approved graduate/ATS guides and internal links, pursue genuine university/community partnerships. Day 61–90: review conversion quality, search landing pages, field CWV if available, AI referral/citation reporting if available, expand only evidence-supported international and profession content. No guarantee of indexing, rankings, traffic or AI citations. GA4/other tracking remains off until separately approved; use aggregate Search Console/Bing data and manual inquiry counts initially. If IndexNow is enabled, submit added/updated/deleted canonical production URLs only after successful deployment; do not submit staging or send secrets/personal data.

### 25.8 Documentation and phase gates

Phase 0A: produce dated KEYWORD_RESEARCH.md, KEYWORD_MAPPING.md, CONTENT_STRATEGY.md, INFORMATION_ARCHITECTURE.md and initial content briefs; owner reviews before page coding. Phase 1: demonstrate SSG and one representative route, validate:seo, environment configs and HTTP 404; record TECHNICAL_ARCHITECTURE.md. Phases 2–7: deliver original page content and metadata alongside components, maintain DESIGN_SYSTEM.md, ASSET_LICENSES.md and approved route registry. Phase 8: SEO_AUDIT.md, PERFORMANCE_REPORT.md, ACCESSIBILITY_REPORT.md and SECURITY_CHECKLIST.md with actual evidence; Phase 9: staging indexability sign-off. Phase 10: DEPLOYMENT_GUIDE.md, canonical host, sitemap submission and owner-authorized search verification. Phase 11: CONTENT_CALENDAR.md and dated 30/60/90-day review. None of these reports should pretend research or tests have already been completed.

## 26. Official technical references

- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google JavaScript SEO: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google AI features: https://developers.google.com/search/docs/appearance/ai-features
- Google sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google robots introduction: https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google organization markup: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Schema.org: https://schema.org/
- Vite SSR/prerender: https://vite.dev/guide/ssr.html
- React Router prerender: https://reactrouter.com/how-to/pre-rendering
- React static prerender: https://react.dev/reference/react-dom/static/prerender
- Cloudflare SSG routing: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- Cloudflare HTML handling: https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
- OpenAI crawler policy: https://developers.openai.com/api/docs/bots
- Bing Webmaster Guidelines: https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a
- Core Web Vitals: https://web.dev/articles/vitals

Review current official documentation again at implementation and release. The architecture decisions are proposed engineering defaults within the approved stack, not claims of already implemented behavior.
