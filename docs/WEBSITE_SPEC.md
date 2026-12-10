# CvArts — Website Requirements, UI/UX & Implementation Specification

**Version:** 1.1 — SEO-first and AI discovery revision  
**Status:** Approved design direction and engineering scope; ready for phased implementation. Production launch remains gated on verified business content and owner release approval.  
**Date:** 2026-12-10  
**Audience:** CvArts founders, UI/UX designer, frontend engineer and Codex  
**Brand slogan:** The Art of Professional Success.  
**Marketing tagline:** Your Career. Our Craft.

## 0. How to use this specification

This is the source of truth for the CvArts public website. `docs/SEO_STRATEGY.md` is its mandatory companion for SEO, AI discovery, content research, rendering, and release validation. This revision integrates the owner-supplied SEO master prompt while preserving previously approved typography, pricing, technology, privacy and release controls. In case of conflict, this specification and approved decisions govern; record any new architecture or business change for owner review. The owner approved the seven design decisions and three-branch release model on 2026-12-10 (Sri Lanka time). **Confirmed** means an owner-approved requirement; **Implementation default** means a recommended engineering choice that Codex may implement unless it conflicts with the requirements; **TBD** means a business input that must not be invented. Implement in small, testable phases on `nimesha`. Initial external deployment setup and first public launch require owner authorization; after approved CI/CD activation, a reviewed merge to `dev` or `main` authorizes the corresponding automatic deployment. Do not purchase domains, paid services or publish unverified content. This specification is not an implemented or tested website.

Repository: https://github.com/cvarts-dev/cvarts.git (owner-supplied; current repository contents, access, visibility and branch settings have not been verified). The owner intends to manage branch creation. Do not create, delete or reset remote branches without authorization.

## 1. Project context and source references

CvArts is an online professional CV/résumé writing and design business operated by the founder and their sister. Its website is a marketing and template discovery platform, not a self-service résumé generator or e-commerce checkout. Customers choose a design and contact the team, which collects necessary information privately and creates the résumé manually.

Design references:
- Hostinger Canvas Collective: https://www.hostinger.com/templates/website/art-gallery/canvas-collective-online-art-marketplace
- User-provided screenshots: charcoal backgrounds, warm off-white navigation, mustard-gold accents, editorial composition, gallery grids, pill buttons and large imagery.
- User-provided `download(1).svg`: a 360 × 515 viewBox concept with a split hero, dual-circle placeholder logo, three heavy Impact-style headline lines, small desktop-style navigation, gallery and dark footer. Treat it as a composition reference only, not responsive production UI. Its logo must be replaced with the chosen Concept B framed CA identity. The user specifically rejects excessively bold lettering.
- User-provided latest logo image: charcoal C, golden A with document and upward bars, open golden frame, CvArts wordmark and slogan. Concept B and a frame motif have been accepted in principle; the final vector asset and lighter wordmark treatment require approval. Do not treat the logo image as a finished vector.

Do not copy Hostinger's proprietary code, photography, exact page layout or logo. Produce original components and content. The three core colours are selected brand approximations from the visual reference, not verified original CSS declarations.

## 2. Objectives and scope

### Confirmed objectives
- Build a trustworthy, professional identity with an artistic résumé gallery.
- Present template styles, career-specific guidance, colour options and layout choices.
- Let users request a CV through WhatsApp Business, Gmail or Messenger; integrate Facebook, Instagram and LinkedIn links.
- Keep the site static: no registration, database, uploaded personal files, backend, payment processing, or AI résumé generation at launch.
- Store and manage source code in GitHub; keep deployment expenditure minimal.
- Support desktop, tablet and mobile devices, including visitors using slower connections.
- English-only MVP, fixed package prices in LKR, live colour and page-count previews, warm off-white canvas with charcoal sections and medium-weight Manrope/Inter typography.
- React + TypeScript + Vite, GitHub source control, Cloudflare free static hosting and automatic production release from `main`.

### Proposed audiences
Fresh graduates, internship seekers, experienced professionals, executives and international job seekers. Start with Sri Lanka, with international-ready English content. Role-specific suggestions include engineering/IT, finance, healthcare, hospitality, sales, administration and creative careers. Do not assume equal demand in each sector.

### Success indicators (proposed)
- Users understand the service and can navigate to templates from the hero.
- Visitors can identify a suitable template, preview it, customize permitted options and contact CvArts without registration.
- The customer request contains the chosen template ID and options; no personal information is required on-site.
- Mobile browsing is straightforward, keyboard navigation works, no broken routes or contact links exist.
- Evaluate inquiry quality manually at launch; no analytics tracking by default. Track organic visibility with Google Search Console and Bing Webmaster Tools after owner-authorized verification. See SEO_STRATEGY.md for optional consent-reviewed conversion measurement.

### Out of scope for MVP
Customer accounts, user dashboards, admin CMS, payment gateway, order tracking portal, cloud storage for customer documents, file uploads, automatic CV generation, ATS score predictions, chatbots, AI recommendations, live reviews, newsletter signups and third-party advertising trackers. Add only through an approved future change request.

## 3. Brand & UI/UX design system

### 3.1 Brand position
CvArts combines professional career storytelling and artistic craftsmanship. It should appear credible, approachable and thoughtful, not a generic recruitment agency or a decorative art shop. Avoid promising employment or guaranteed ATS success.

Proposed mission: To empower individuals to present their professional stories through thoughtfully crafted, personalized and accessible résumés.

Proposed vision: To become a trusted career branding studio that helps individuals pursue opportunities with confidence.

### 3.2 Logo system
- Main logo: original framed CA monogram with restrained document/growth symbolism and exact name `CvArts`.
- Frame represents an individual's professional story as a crafted work of art. Slogan: `The Art of Professional Success.`
- Refine excessive wordmark weight and balance frame stroke, spacing and monogram scale; retain recognizability. Do not trace an external logo.
- Create approved SVG variants: full stacked lockup with slogan, horizontal lockup without slogan, symbol-only, dark-background inverse and single-colour variants. Export PNGs for social channels and 32/48 px favicons as needed.
- Provisional clear space: at least one-quarter of symbol width. Provisional minimum widths: full logo with slogan 220 px, horizontal 120 px, icon 32 px; confirm at actual render sizes. Use symbol-only at favicon size.
- Navigation should use the compact horizontal variant; full framed logo belongs in suitable large placements. No distorted aspect ratio, shadows, gradients or unnecessary small-print slogans in navigation.
- Keep logo assets local with appropriate rights. Final asset approval is a launch blocker.

### 3.3 Colour tokens (approved brand baseline)

| Token | Value | Use |
|---|---|---|
| --brand-charcoal | #1F1F1F | headings, dark backgrounds, wordmark |
| --brand-gold | #D9A442 | accent, primary CTA background, frame |
| --surface-warm | #F0EFEB | main canvas, navigation |
| --surface-white | #FFFFFF | alternating sections, CV previews |
| --text-muted | #706E67 | supporting text on light surfaces |
| --border-subtle | #DEDCD6 | decorative borders and dividers |
| --accent-text | #875B16 | darker gold text on light surfaces |
| --accent-hover | #C59135 | button hover |
| --focus | #875B16 | light-surface focus; use off-white on dark |

Use charcoal on gold, not white on gold, for CTA text. Use warm off-white on charcoal for inverse text. Decorative borders need not be high contrast, but functional input boundaries and focus indicators must be distinguishable. Verify all foreground/background combinations against WCAG 2.2 AA; muted grey should be replaced with a lighter neutral on dark surfaces. Gold is not the only way to indicate active, selected or error states. Use labels and icons as well. UI colours do not constrain the colours of individual résumé templates.

### 3.4 Typography — revised for professional readability

Confirmed pairing: Manrope headings and Inter body/UI, medium weight. Do not use Impact, Anton, faux bold or all-caps display headings. Use sentence case by default and uppercase only for occasional short eyebrow labels. Avoid font weights above 600 for ordinary website headings; reserve 650–700 only for carefully justified emphasis if needed. Use self-hosted licensed WOFF2 files or system fallbacks; include license notices; `font-display: swap`. Test rendering before approval.

| Role | Desktop | Mobile | Weight | Line height |
|---|---|---|---|---|
| Hero H1 | 56–64 px | 36–40 px | 500–600 | 1.12–1.18 |
| Section H2 | 36–44 px | 28–32 px | 500–600 | 1.2 |
| H3 | 22–24 px | 20–22 px | 600 | 1.3 |
| Lead | 18–20 px | 17–18 px | 400 | 1.6 |
| Body | 16 px | 16 px | 400 | 1.6 |
| Navigation/button | 14–16 px | 14–16 px | 500–600 | 1.4 |
| Caption/eyebrow | 12–14 px | 12–14 px | 500 | 1.4 |

Use rem units and fluid `clamp()` sizing where appropriate. Keep readable text measures around 55–75 characters. Headline tracking around -0.02em, not compressed letterforms. Respect browser text zoom and wrapping. Headings are real text, not raster images.

### 3.5 Layout & spacing
- Use 4/8 px base spacing: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96 px.
- Max content width 1280 px (proposed); desktop grid 12 columns with 24–32 px gaps; tablet 8 columns, mobile 4. Gutters: 16–20 px mobile, 24–32 px tablet, 40–64 px desktop.
- Section vertical padding 56–96 px desktop, 40–64 px mobile. Maintain consistent baseline and alignment, avoid empty oversized sections or dense blocks.
- Mobile-first CSS; illustrative breakpoints 640/768/1024/1280 px, with fluid layouts and content-driven adjustments.
- Cards radius 6–12 px, pills 999 px, inputs 8 px; minimal shadows, thin borders. Provide visible keyboard focus with at least 2 px outline and offset.
- Navigation: brand left, primary links centre/right, CTA right. At narrow widths use an accessible mobile menu, not compressed desktop links. Sticky header optional; ensure focus and anchored headings are not obscured.
- Layout: light warm navigation; hero light editorial with restrained gold accent and one strong visual; alternate off-white/white gallery sections; charcoal closing CTA/footer. The light warm hero and charcoal feature/closing sections are approved; do not add a theme toggle or substitute a dark hero without approval.
- Motion: 150–250 ms hover/focus, 200–350 ms transition if useful. Respect `prefers-reduced-motion`; no autoplay carousel, scroll hijacking, flashing or mandatory animation.

### 3.6 Imagery and content
Use original sample résumé previews with fictional identities, properly licensed photos or independently created artwork. Present résumé previews as gallery objects (paper on neutral background or subtle frame) while keeping text legible in detail view. No watermarked third-party stock, borrowed artwork or fabricated testimonials. Avoid excessive abstract artwork that distracts from actual résumé services. Use WebP/AVIF with responsive sizes, intrinsic dimensions and appropriate alt text; use real text for important information. Label examples clearly.

## 4. Site information architecture

Proposed navigation: Home | Templates | Services | How it works | About | Contact. Primary CTA: Explore templates or Let's talk depending on page context. Mobile menu exposes same destinations. Footer includes privacy, terms, FAQ, email, verified social links and copyright. Do not show unconfigured links.

| Path | Purpose | Priority |
|---|---|---|
| / | Homepage and customer entry point | P0 |
| /templates | Searchable/filterable catalogue and career guidance | P0 |
| /templates/:slug | Full preview and template details | P0 |
| /templates/:slug/customize | Style choices and request summary | P0 |
| /services | Explain offerings and fixed package prices | P0 |
| /how-it-works | Service process and expectations | P0 |
| /about | Mission and team introduction | P0 |
| /contact | Contact channels, availability if confirmed | P0 |
| /faq | Common customer questions | P0 |
| /privacy | Reviewed privacy notice | P0 |
| /terms | Reviewed service terms | P0 |
| 404 | Useful recovery navigation | P0 |
| /resources | Career articles | P1, publish only when substantive |
| /services/:slug | Dedicated service landing pages with distinct search intent | P0 for approved core services with original content; otherwise P1 |
| /pricing | Fixed package price detail | P0 if distinct and useful; otherwise /services is canonical |
| /resources/:slug | Original career guides | P1 |
| /portfolio | Fictional labelled examples or consented work | P1 |
| /careers/:slug, /guides/:country | Profession and country guidance | P1, research and approval required |

No checkout, login or shopping cart at MVP. A template comparison/shortlist is optional P1. Template customization may be integrated into the detail page if usability tests favour that simpler route.

## 5. Page-by-page requirements

### 5.1 Homepage
1. Header with compact logo, links and primary contact CTA.
2. Split hero: proposed descriptive H1 `Professional CV writing & résumé design in Sri Lanka`, eyebrow `The Art of Professional Success`, supporting brand line `Your career. Your story. Our craft.`, short explanation and primary CTA `Explore templates`, secondary CTA `Get expert guidance`. Right-side original résumé visual with subtle frame motif. On mobile, stack text before visual. No forced full viewport height.
3. Value proposition: personalized writing, role-aware layouts, human review, confidential handling (only claims matching actual operations). Do not invent customer counts or success rates.
4. Featured templates: three or four approved designs, cards show name, type, career fit, page count and preview CTA.
5. Browse by career: 4–6 curated categories with links into filtered catalogue.
6. How it works: choose, contact, share information privately, review, receive final CV.
7. Services preview and clear link to full services/pricing.
8. About/brand story explaining the art of professional success.
9. Optional reviews only after real customers consent; omit section until then.
10. Closing CTA and footer.

### 5.2 Catalogue
- Display collection title, explanation, result count, optional search and filters: career field, style, experience level, page count, target region where relevant, ATS-oriented layout.
- Show 3 cards per row on wide desktop, 2 tablet and 1 on small phone (2 only if readability holds). Responsive filters collapse into a labeled accessible disclosure/drawer on mobile.
- Card includes image, name, template ID (on details at minimum), brief guidance, pages and preview link. Indicate available colour options, not a fake rating or sale badge.
- Search case-insensitively over template names, career tags and description. Apply OR within selected values of a facet and AND across different facets. Update result count, allow clear all, provide helpful empty state.
- Filters may be non-sensitive URL query parameters for sharing/back navigation; never put personal details in URLs. No external search service.
- Career suggestions are deterministic, transparent rules, not AI; support `Not sure` and explain alternatives.

### 5.3 Template details
- Full sample previews (all pages), thumbnail navigation, template name and ID, intended career and experience, supported formats and page choices, layout description, accessibility-friendly text description and relevant cautions.
- Provide accessible enlarge/zoom dialog with close control, focus trap and return focus; users can also access preview without dialog. Include a downloadable sample PDF only if licensed and uses fictional details.
- CTA `Customize this template` and optional `Ask us about this design`. Related templates use relevant rules, not false personalization.
- Explain that colours and layout may be adapted after review. Do not claim universal ATS compatibility; only label a template ATS-oriented after actual text extraction and reading-order review.

### 5.4 Customization and inquiry
- Select supported page count, approved palette/accent, target career category and target region (optional non-identifying selections). Do not ask for name, address, NIC, telephone, email, CV text, employer name, documents or free-text personal history.
- Render immediate colour and page-count previews from a deterministic sample layout or pre-generated variant images. Changing page count must update the actual number of preview pages; show all pages, retain the selected accent, and reset an invalid active page to page 1. Every published colour/page-count combination must have a real matching fictional sample preview. Keep preview dimensions consistent with A4 aspect ratio; provide zoom and a readable page selector. Unsupported combinations must not be selectable. Do not merely recolour unrelated image backgrounds and call it a CV preview. If a preview is not available for an option, show a clear sample/illustrative label or disable unsupported choice with explanation.
- Provide selected colour name and visible selection state in addition to colour swatch. Gold website theme is independent of CV accent options.
- Summary includes template ID, name, selected colour, page count, role category, target region if selected, selected service package ID/name and fixed price/currency if selected; no personal details or sensitive content. Do not silently assign a package based on layout. If no package is selected, offer a package choice or send a design-only inquiry without a price claim.
- Actions: `Continue on WhatsApp`, `Send email inquiry`, `Copy request`. Messenger link opens verified Page conversation; copy request allows the user to paste the summary because prefilling arbitrary Messenger text is not assumed supported.
- Example message: `Hello CvArts, I would like to discuss template CA-ATS-001 (The Professional). Career field: Engineering & IT; colour: Navy; pages: 2. Please advise on the next steps.` Encode message once with URLSearchParams/encodeURIComponent. WhatsApp format `https://wa.me/<countrycode-and-number>?text=<encoded>`; email use `mailto:<approved email>?subject=<encoded>&body=<encoded>`. Use actual verified phone without +, spaces or leading domestic 0. Never embed private keys.
- Keep selections in React memory or non-personal route query parameters; no persistent storage by default. Refresh/reset behaviour must be explicit. If a contact channel is missing, hide/disable it gracefully; never create an invalid link or simulate success. Copy fallback: selectable text.
- Tell customer that an external app opens and that submitting an inquiry is not placing a paid order. Confirmation occurs only through the team, not through site automation.

### 5.5 Services, process and contact
Proposed service offerings: new professional CV, existing CV redesign, graduate CV, ATS-oriented résumé, executive CV, Europass assistance, cover letter and LinkedIn profile support (publish only owner-approved offerings). **Confirmed pricing model: fixed package prices, not quote-only or starting-price marketing.** LKR is the implementation default for the initial Sri Lankan market; international currencies are out of scope until approved. Cards show exact price, currency, package name, included deliverables, exclusions, revision allowance, turnaround and file formats only when confirmed. Use `Choose package` or `Contact us about this package` as the CTA. No fake discounts, hidden fees or invented prices. Clarify taxes/fees, if applicable, and additional services separately. Differentiate CvArts from official Europass; link https://europa.eu/europass/ if relevant.

Candidate package organization (not yet approved): Essential CV, Professional CV, Executive CV; optionally distinct Europass or add-on offerings. The owner must provide package names, amounts, deliverables, revisions, turnaround, formats and any applicable taxes before launch. Staging may display clearly marked synthetic fixtures or `Price pending approval`; production must fail validation if a published package lacks an approved fixed price. Do not advertise fixtures publicly or replace fixed pricing with a quotation-only page.

Store packages in typed static data, separate from templates; many templates may be eligible for a package. Display money with `Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR' })` or consistent accessible LKR formatting. Store integer minor units to avoid floating-point calculations. No cart or payment processing.

```ts
interface ServicePackage {
  id: string;
  name: string;
  description: string;
  priceMinor: number | null; // integer minor units; null only in unpublished/preview records
  currency: 'LKR';
  includes: string[];
  excludes: string[];
  revisionPolicy: string | null;
  turnaround: string | null;
  formats: ('pdf' | 'docx' | 'tex')[];
  eligibleTemplateIds: string[];
  approved: boolean;
  published: boolean;
}
```

Production validation: unique IDs, valid eligible template references, non-negative safe integer approved prices, confirmed policy fields and nonempty approved deliverables, no fixture content. A published zero price requires explicit owner approval. Unit-test currency formatting and inquiry summary price consistency.

Process: discover → select → contact → private information collection → confirm selected package, fixed price and scope → manual creation → review/revisions → agreed delivery. Exact amounts, payment policy, file formats and turnaround require owner approval. No onsite transactions.

Contact page: primary verified business number, Gmail and Messenger, optionally opening hours/time zone, plus social links. Show only confirmed data. No form in MVP. About: brand story, mission and team details with approval; no invented biographies or photos. FAQ: formats, template choice, customization, fixed package pricing, privacy, revisions, delivery, ATS limitations; defer unconfirmed promises.

### 5.6 Privacy, terms and error states
Privacy notice explains no onsite submission/storage of CV details, provider access logs and third-party navigation, private handling of customer communications, access controls, retention, rights and contact. Do not claim zero data collection across hosting/messaging systems. Terms cover fixed package scope and price, payment, scope, revision, cancellation/refund, customer accuracy, permitted file use and no employment guarantee. Owner/legal review required before public launch; no legal compliance certification in this draft.
404 page has a plain explanation, home and catalogue links. Missing template slug returns not-found state (ideally HTTP 404). Error and empty states explain recovery rather than dead ends. No misleading fake order confirmations.

## 6. Catalogue data and guidance

### 6.1 Proposed initial collections

| ID | Name | Intended use |
|---|---|---|
| CA-ATS-001 | The Professional | General ATS-oriented single-column |
| CA-TECH-001 | The Technical | Engineering, IT and technical roles |
| CA-GRD-001 | The Graduate | Graduates and internships |
| CA-EXE-001 | The Executive | Senior and management roles |
| CA-MOD-001 | The Modern | General modern layout |
| CA-CRE-001 | The Creative | Creative applications/portfolio contexts |
| CA-FIN-001 | The Analyst | Finance, accounting, business |
| CA-HOS-001 | The Service | Hospitality and customer service |
| CA-HLT-001 | The Care | Healthcare and relevant credentials |
| CA-EU-001 | The European | Europe-oriented guidance/Europass assistance |

These are catalogue proposals, not existing templates or approved services. Launch with 6–12 fully tested designs depending on readiness. Do not publish a Europass-branded template as owned by CvArts. Do not promise photo inclusion or a particular layout based solely on destination; consider employer instructions and local norms.

### 6.2 Example data schema (TypeScript)

```ts
type TemplateStyle = 'ats-oriented' | 'modern' | 'executive' | 'creative' | 'classic';
interface Template {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  style: TemplateStyle;
  careerFields: string[];
  experienceLevels: ('entry' | 'mid' | 'senior')[];
  targetRegions: string[]; // optional guidance, not guarantees
  pageCounts: (1 | 2 | 3)[];
  defaultPageCount: 1 | 2 | 3;
  accents: { id: string; name: string; hex: string }[];
  defaultAccentId: string;
  previews: { page: number; src: string; alt: string; accentId?: string; pageCount: number }[];
  formats: ('pdf' | 'docx' | 'tex')[]; // confirmed deliverables only
  atsOriented: boolean;
  atsReviewStatus: 'not-reviewed' | 'reviewed';
  guidance: string[];
  featured: boolean;
  published: boolean;
  license: { name: string; sourceUrl?: string; attribution?: string; internalRecord: string };
}
```

Store in typed local JSON/TS under `src/data`; validate on build for unique IDs/slugs, valid local image references, non-empty required fields, supported defaults and reviewed rights. Public catalogue includes only published templates. Keep private source assets and customer files outside the public repository. For third-party Overleaf/Word templates, verify individual license and redistribution/modification terms; record author, source URL, version, attribution and rights. Free availability does not equal commercial permission.

### 6.3 Recommendations
Prefer clear single-column, text-extractable layouts for many online applications, particularly technical and corporate roles. Entry-level: prioritize projects, internships, skills and education; senior: experience and outcomes; creative: consider portfolio-oriented design and an alternate ATS-oriented version. Region guidance must be conditional on employer requirements. Rank matching career and experience tags, explain why, permit manual override. No ATS score, automatic career eligibility decision or guaranteed interview outcome.

## 7. Accessibility, responsiveness and performance

### Accessibility acceptance target
WCAG 2.2 AA target (not certified). Normal text ≥4.5:1 contrast; large text ≥3:1; functional component boundaries/indicators ≥3:1 where required. Prefer 44×44 CSS px touch targets as project UX standard; WCAG AA minimum 24×24 subject to its exceptions. Use semantic landmarks, skip link, unique page titles, descriptive links, logical H1–H3 order, labels, alt text, keyboard-operable dialogs/menus, visible focus, meaningful error messages, reduced-motion support and live announcements for filter counts where appropriate. No hover-only content, colour-only distinctions or keyboard traps. Test at 200% zoom and 320 CSS px width with no horizontal overflow except a justified isolated preview region. Run axe automated tests plus manual keyboard and screen reader checks; automation alone cannot certify conformance.

### Responsive test matrix
320, 375, 390, 430, 768, 1024, 1440 and 1920 px viewports; portrait and landscape; Chrome, Edge, Firefox and Safari (including iOS/Android where devices or emulation available). Test real touch behaviour and mobile external-app links. Main actions remain visible and accessible without fixed overlays obstructing content.

### Performance budgets (targets, not measured results)
- Target p75 Core Web Vitals: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 when sufficient field data exists.
- Lighthouse mobile stretch target ≥95 in all four categories on representative routes; existing minimum release targets ≥90 performance, ≥95 accessibility and ≥90 SEO remain, with documented exceptions and owner review. Manually verify separately; scores are diagnostic, not ranking guarantees.
- Aim initial compressed JS ≤150 KB, CSS ≤40 KB and initial homepage transfer ≤1 MB where feasible. Measure and justify deviations; do not sacrifice content clarity. Lazy-load below-fold gallery images; preload only essential hero asset, optimize font subsets; route-level splitting if justified. Avoid unnecessary large animation libraries and third-party embeds.

## 8. Technical architecture

**Confirmed core stack:** React + TypeScript + Vite. Implementation defaults: Tailwind CSS (or structured CSS tokens for component styling); React Router in a compatible prerender-capable setup (or a documented Vite build-time renderer); Lucide icons; npm; Vitest + Testing Library; Playwright + axe for end-to-end tests. Use compatible stable versions and pin dependency lockfile. Keep the approved core stack unless the owner approves a change.

SEO requirement (mandatory): generate complete HTML, metadata, canonical and appropriate JSON-LD for every published route at build time using React + TypeScript + Vite. No client-only shell for indexable routes. Prefer React Router framework-mode static prerendering if compatible with the repository; otherwise use Vite SSR build plus a deterministic route-manifest renderer and React hydration. Choose after a small proof of concept; no Astro/Next.js migration without owner approval. Deploy only static output to dist/ (normalize framework output if needed); no runtime SSR server. Verify no-JS content, hydration, direct URLs, real 404, sitemap parity and output status codes. See SEO_STRATEGY.md for exact contracts.

```mermaid
flowchart TD
    U[Visitor browser] --> H[Static CDN hosting]
    H --> S[HTML, CSS, JS, licensed public assets]
    S --> G[Template catalogue and local guidance]
    G --> P[Preview and customization in browser]
    P --> W[WhatsApp Business]
    P --> E[Gmail]
    P --> M[Messenger / copy inquiry]
    W --> T[CvArts team handles order privately]
    E --> T
    M --> T
    R[GitHub repository] --> B[CI checks and build]
    B --> H
```

No runtime API, Worker script, database, authentication, secret or server-side processing needed. Hosting/CDN can still process standard access logs. Only approved public contact settings are bundled into client code.

### Repository structure (proposed)

```text
cvarts/
  AGENTS.md                 # concise coding rules; points to approved spec
  README.md
  docs/
    WEBSITE_SPEC.md         # owner-approved version of this file
    DESIGN_DECISIONS.md
    SEO_STRATEGY.md         # mandatory SEO/AI discovery requirements
    KEYWORD_RESEARCH.md     # sourced research, no fabricated metrics
    KEYWORD_MAPPING.md
    CONTENT_STRATEGY.md
    SEO_AUDIT.md
    ASSET_LICENSES.md
    QA_CHECKLIST.md
  public/
    brand/                 # approved SVGs, icons, social assets
    templates/             # fictional licensed previews only
    fonts/                 # licensed WOFF2 files and notices
    # robots.txt, sitemap.xml and _headers generated per environment
  src/
    app/                   # entry, routing, providers if necessary
    components/
      layout/              # header, navigation, footer
      ui/                  # buttons, inputs, dialog, cards
      templates/           # preview, filters, options, summary
    pages/                 # route views
    data/                  # typed static catalogue, services, FAQ
    config/                # approved contact, site metadata, feature flags
    features/              # recommendation and inquiry logic
    lib/                   # URL encoding, validation, utilities
    styles/                # tokens, global styles, type
    tests/
  e2e/
  scripts/                 # catalogue validation, metadata/sitemap, prerender
  .github/workflows/
    ci.yml                   # PR and branch quality checks
    deploy.yml               # trusted push CI + environment-specific deployment
  .gitignore
  package.json
  package-lock.json
  tsconfig.json
  vite.config.ts
  wrangler.staging.jsonc   # staging static asset deployment
  wrangler.production.jsonc # production static asset deployment
  .nvmrc                   # supported Node LTS, pinned consistently
```

Configuration: placeholders for business email, WhatsApp E.164 digits, verified Messenger URL, Facebook/Instagram/LinkedIn URLs, canonical site origin, approved brand asset and business hours. Values are public; do not store personal credentials in frontend env variables. Missing values are handled in development and block production where required. Keep one centralized source of contact truth. Never add a customer's CV to git even if private. Branch protection/PR checks and collaborator access where available; founder controls deployment credentials, MFA and repository permissions. Commit in logical increments.

## 9. SEO, security and data handling

**Mandatory companion:** `docs/SEO_STRATEGY.md`. Integrate search intent, original content, static rendering, Google/Bing/AI crawler accessibility, schema, SEO testing and post-launch monitoring into each phase, not as a late enhancement. Keep production public and crawler-accessible. For public staging permit crawling of the noindex response (do not simultaneously block it via robots.txt); use authentication for private staging. Production `robots.txt` and Cloudflare bot/WAF policy must permit legitimate search crawlers, with separate owner decision on model-training crawlers. Do not claim guaranteed AI citations or rankings.

- Generate sitemap from published routes after canonical domain confirmed; set robots rules appropriate for preview vs production; staging deployments noindex (HTML meta and X-Robots-Tag), no public sitemap and separate site origin; robots.txt is not an access-control mechanism. Add per-page metadata, Open Graph image using approved brand, descriptive URLs, internal links, proper headings, accessible image descriptions. Add truthful Organization/Service structured data if applicable; no fake aggregateRating, address or social identities. Verify Google Search Console and Bing Webmaster Tools ownership and submit the production sitemap after authorized launch; this is a launch follow-up requirement, not a prerequisite to local coding.
- HTTPS, sensible Content-Security-Policy (test all requirements), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` or stricter, clickjacking protection via CSP `frame-ancestors`, minimal Permissions-Policy. No mixed content, arbitrary HTML injection, unsafe URL schemes or remote scripts by default. Use `rel=noopener noreferrer` on applicable new-tab links and provide notice where useful. Prefer dependency audits and secure version updates.
- No client-side customer fields, cookies, tracking pixels, analytics, external font requests or localStorage by default. Any later tracking must be separately reviewed. Do not log inquiry text to analytics. Avoid personal data in URLs, console logs, fixtures and screenshots.
- External communications: use business accounts, least-privilege access, MFA and reviewed retention/deletion practices. Customer records remain outside website and repository. Retention schedule TBD; proposed 30 days for working files after delivery, subject to owner and applicable obligations. Establish privacy notice before collecting customer details. Use only authorized data in AI tools.

## 10. Git workflow, CI/CD, deployment and budget

### 10.1 Approved repository and release model

Remote: `https://github.com/cvarts-dev/cvarts.git`. The owner will create/manage the branches. Preserve existing history. `main` is the production source of truth, `dev` is the staging integration branch, and `nimesha` is the owner's development branch.

| Branch | Role | Quality gate | Deployment |
|---|---|---|---|
| `nimesha` | Local development and feature integration | CI on push; PR review to dev | None by default |
| `dev` | Staging / integration | Approved PR, green CI | Automatic staging deploy after successful checks |
| `main` | Production | Approved release PR from dev, green CI, staging sign-off, production content validation | Automatic production deploy after successful checks |

```mermaid
flowchart LR
  N[nimesha] -->|PR and CI| D[dev]
  D -->|CI passes| S[Cloudflare staging]
  S -->|Owner reviews and signs off| R[Release PR dev to main]
  D --> R
  R -->|Review and CI pass; merge| M[main]
  M -->|Production checks and build| P[Cloudflare production]
  P --> Q[Smoke tests and release record]
```

Rules: no routine direct pushes, force pushes or deletions on `main`/`dev`; use PRs and require current CI checks where plan supports. Prefer merge commits for long-lived branch promotion so history remains traceable; avoid repeatedly squash-merging `dev` into `main`. Feature commits may be logically squashed before promotion if desired. Review deployment/workflow changes with particular care. Set `main` default branch, disable automatic deletion of long-lived branches, require resolved conversations, block force push and deletion, and use least privilege. Require an independent reviewer where available; if the owner is working alone, owner documents the review and staging verification (do not require impossible self-approval). `nimesha` can be updated from `dev` before each change. After release/hotfix, sync changes back into `dev` and `nimesha` via reviewed merges. Additional personal branches are optional later; no need to invent the sister's branch now.

Branch bootstrap (owner runs only for missing branches after inspecting remote; if repository is empty, create a reviewed initial commit on main with README/spec before creating branches, with deployments disabled):

```bash
git clone https://github.com/cvarts-dev/cvarts.git
cd cvarts
git fetch origin --prune
git branch -a
# Only if dev does not exist remotely:
git switch -c dev origin/main
git push -u origin dev
# Only if nimesha does not exist remotely:
git switch -c nimesha origin/dev
git push -u origin nimesha
```

If branches already exist, use `git switch --track origin/<branch>` for a missing local branch or `git switch <branch>` for an existing local one. Never force-push to fix conflicts. Normal cycle: switch to nimesha, fetch, merge origin/dev (resolve conflicts), make commits, push nimesha, open PR to dev, verify staging, open release PR dev to main, merge after approval. Production deployment is automatic after a successful main push once explicitly enabled, not a manually repeated upload. Until first-launch approval, keep production deployment disabled and production worker/domain disconnected.

### 10.2 Hosting architecture

GitHub is the code repository, not the commercial web host. GitHub Pages terms restrict online business use. Use Cloudflare Workers Static Assets on Free for both environments; no runtime Worker script, database, server-side API or paid runtime required. Two separately named static deployments (suggested names): `cvarts-staging` and `cvarts-production`. Separate configuration files point to `dist/`; avoid accidentally deploying staging to production. Use provider-issued workers.dev URLs for setup (actual URLs TBD), optional `staging.<approved-domain>` only if useful, and approved custom domain for production. No staging custom domain purchase required. Staging is not necessarily private: use Cloudflare Access or other approved access protection if confidentiality is necessary, otherwise only publish fictional, non-sensitive assets. `noindex` is not authentication.

Use build-time prerendering and actual `404.html`; configure static asset routing to serve generated routes with correct HTTP statuses. Example baseline for `wrangler.staging.jsonc` (JSONC, compatibility date chosen and verified during implementation):

```jsonc
{
  "name": "cvarts-staging",
  "compatibility_date": "2026-12-10",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  }
}
```

Use an analogous `wrangler.production.jsonc` with name `cvarts-production`. Verify current Wrangler schema and direct deep-link behaviour before enabling deploy. Do not add a catch-all SPA fallback that returns 200 for unknown URLs if prerendering is used. Keep environment-specific public config (origin, indexability, contact enablement) in build-time config, not secrets. For staging generate `noindex,nofollow`, `X-Robots-Tag: noindex, nofollow` and omit production sitemap; production generate correct canonical URLs, sitemap and indexable headers. Use Cloudflare-supported static `_headers` for security headers and confirm by HTTP tests. Preview builds must not send real customer messages during tests.

### 10.3 GitHub Actions — preferred CI/CD implementation

Create `.github/workflows/ci.yml` and `.github/workflows/deploy.yml` only during implementation. Use a supported Node LTS pinned in `.nvmrc`, package-lock, official actions pinned to verified immutable full commit SHAs, npm cache, read-only `contents: read` default permissions, and no `pull_request_target` executing untrusted code. CI is independent of credentials and safe for PRs. Do not echo secrets, expose them as `VITE_` variables or inject them into static output.

| Trigger | Required checks | Result |
|---|---|---|
| Push `nimesha` | Install, lint, typecheck, unit tests, data validation, build | CI only |
| PR targeting `dev` or `main` | Same checks, browser E2E/axe, target-specific build and content validation | No deployment, no deploy secrets |
| Push `dev` | Repeat checks against exact merged commit, staging build, E2E | Deploy staging only if green |
| Push `main` | Repeat checks, strict production data/config validation, production build, E2E | Deploy production only if green and initial activation approved |

Suggested scripts: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test` (noninteractive), `npm run validate:data`, `npm run build`, `npm run validate:seo`, `npm run test:e2e`, `npm run validate:production`, `npm run preview`. Set explicit `SITE_ENV=staging|production` (or equivalent documented mode) for validation and build. A PR to main must test production-mode inputs. Use test fixtures for automated tests but production build must reject unapproved published prices, contacts, assets and legal copy; no staging fixtures in deployable production output. Browser tests must exercise the built output. Keep check job names stable. Use workflow concurrency to cancel obsolete CI; serialize deployments per environment with `cancel-in-progress: false` and ensure only newest eligible commit is deployed (recheck branch head immediately before deploy). Separate staging and production deployment jobs or workflows, each restricted to a trusted `push` on its exact branch. No deployment on PRs or nimesha pushes.

Pipeline implementation contract (not executable YAML; Codex must translate and test):

```text
ci.yml:
  on push: nimesha
  on pull_request: dev, main
  checks: checkout -> setup Node -> npm ci -> lint -> typecheck -> unit tests
          -> validate data -> target build -> validate SEO artifact -> E2E/axe -> report

deploy.yml:
  on push: dev, main
  jobs: checks and build (same quality gates; target from exact branch)
        upload immutable dist artifact linked to commit SHA
        staging deploy (needs checks; refs/heads/dev only)
        production deploy (needs checks; refs/heads/main only; activation gate)
        smoke test corresponding URL and write deployment record
```

Use official Cloudflare Wrangler action or locked local Wrangler CLI. Example commands after installing Wrangler as a pinned dev dependency and building the correct environment:

```bash
npx --no-install wrangler deploy --config wrangler.staging.jsonc
# production job only:
npx --no-install wrangler deploy --config wrangler.production.jsonc
```

Deploy the verified `dist` artifact from the same run and commit, not a second uncontrolled build. In deploy jobs, use pinned checkout and tool installation with approved lockfile. Configure `CLOUDFLARE_API_TOKEN` as a protected secret and `CLOUDFLARE_ACCOUNT_ID` as a protected variable or secret. Use separate staging/production tokens where feasible, restricted to the intended Cloudflare account and minimal Workers deployment permissions; do not assume token permissions can restrict a single Worker. Use separate accounts if isolation requires it. Do not grant DNS edit to CI unless necessary and authorized. Configure production domain/DNS manually once. Never share credentials in chat or commit them. Use GitHub environments `staging` and `production` with exact branch policies when supported. Keep production activation variable disabled until owner approval; thereafter PR approval is the routine release gate, not an extra manual step for every deployment. Verify GitHub/Cloudflare permissions and plan before implementation. Disable native Cloudflare Git auto-deploy if Actions is the deployment authority, to avoid duplicate releases.

### 10.4 Free-plan fallback and repository visibility

Repository visibility/plan are not verified. GitHub Free supports protected branches and deployment environments for public repositories; private organization repositories may require a paid plan for these controls. Do not switch the repository public or upgrade without authorization. If public and owner approves visibility, use protected `dev`/`main` and protected environment secrets. If private Free and protected environments/rules are unavailable, prefer native Cloudflare Workers Builds with two Worker projects, staging production branch `dev` and live production branch `main`, and GitHub Actions for PR CI only. Disable other preview branch deployment and configure each Cloudflare build command to run the same environment-specific validation, lint, typecheck, tests, build and validate:seo before its deploy command; include browser tests if supported in that build environment, otherwise document the required PR E2E gate and its manual enforcement. Do not use repo-wide production deployment secrets accessible to untrusted development workflow edits as a substitute for protection. Restrict repository write access and enforce the PR/review policy operationally where technical protection is unavailable; document the residual risk. Verify both Workers can be configured against the same repository and distinct branches before activation; if unavailable, report the blocker instead of claiming automatic releases. Choose one deployment authority per environment and stay within free quotas. GitHub Actions usage in private repos and Cloudflare build quotas are limited; verify current plan and disable paid overages if available. No paid infrastructure assumed.

### 10.5 Initial setup and release checklist

1. Owner verifies repository, branch existence, visibility, permissions and MFA; configure PR rules where available.
2. Add CI on `nimesha`, open PR to `dev`; run clean install and all checks. Prepare Cloudflare staging only after approval; verify two environment configs and credentials.
3. Enable staging deployment after approval, merge `nimesha` → `dev` and confirm staging build, URL, noindex and correct fictional preview. Document smoke test results and commit SHA.
4. Review desktop/mobile visuals, package prices, contact links, legal copy and final assets; verify production validation succeeds. Resolve all P0 defects. Owner approves first public release.
5. Provision production target, set canonical origin, optionally purchase and configure approved domain only after checking availability and renewal price; verify HTTPS and redirect preference. Activate main deployment. Open and approve release PR `dev` → `main`.
6. Merge; pipeline must automatically build/test/deploy exact commit. Confirm HTTP 200 on known routes, 404 on unknown routes, CSS/JS/images, correct price and contact links (do not send test inquiry), robots/sitemap, canonical host and HTTPS. Record workflow run, commit, Cloudflare deployment/version ID, URL and QA outcome.
7. On failed pre-deploy checks, existing live site stays unchanged. On failed post-deploy smoke test, notify owner, halt further promotions, assess rollback. Prefer reverting offending PR/commit via reviewed release and automatic redeploy; for immediate recovery use supported Cloudflare rollback to recorded known-good deployment if available, then reconcile Git history. Do not force-push. Test rollback on staging before first launch. Rollback may not revert DNS/config changes; document separately. Never claim rollback succeeded until smoke tests pass.

Estimated deployment cost for static-only hosting within free quotas: LKR 0/month. GitHub Free and Cloudflare Free are approved; custom domain optional and separately priced. `cvarts.lk` is unverified, not reserved. Business registration, advertising, labor, paid tools, data and domain not included. Verify quotas and terms at configuration time; no paid upgrade without approval.

## 11. Codex step-by-step implementation sequence

Every phase produces reviewable work. Before foundation implementation, complete a reviewable Phase 0A SEO research and content plan (competitors, evidence-backed keyword mapping, route inventory, internal links, first content briefs). During foundation prove static generation and validation on a representative route; do not postpone the rendering architecture until Phase 8. Do not jump from specification to a full production release. Before coding, read approved `docs/WEBSITE_SPEC.md` and `AGENTS.md`, inspect current repository and summarize implementation plan. Preserve existing user files and never overwrite unknown work. If conflicts or unresolved decisions affect production behaviour, flag them; use explicitly marked non-production placeholders only for independent work.

| Phase | Tasks | Exit criteria |
|---|---|---|
| 0 — Approval | Record approved decisions; review final logo and visual sketches, enumerate missing business inputs | WRS v1.1 ready; remaining launch blockers tracked |
| 1 — Foundation | Inspect existing repo; owner verifies branches; initialize on nimesha, TypeScript/Vite, static-rendering proof of concept, route registry, metadata contract, styling, lint, test config, CI, data/config schema | Clean install/build, CI passes |
| 2 — Design system | Tokens, type, spacing, Button, Card, Header, Footer, dialogs, focus styles, responsive navigation | Component review at 390/768/1440 px, keyboard working |
| 3 — Homepage | Original hero, value proposition, featured cards, career links, process, CTA, footer | Owner reviews desktop/mobile; no placeholder claims |
| 4 — Catalogue | Validated static template data, gallery, search, filtering, recommendation rules, empty state | Unit/E2E tests, correct filter results and clear all |
| 5 — Detail/customize | Preview pages, accessible dialog, real variant previews, permitted options, selection summary | Correct previews/selection, keyboard, no personal inputs |
| 6 — Contact integration | Encoded WhatsApp/email links, Messenger, copy summary, missing config states | Tested links and no accidental personal data |
| 7 — Supporting pages | Services, process, about, contact, FAQ, privacy, terms, 404 | Approved copy, no fake reviews or unconfirmed promises |
| 8 — Build and quality | Validate existing static metadata/prerender, sitemap, AI crawler access, image optimization, security headers, cross-browser, accessibility | CI passes, QA evidence recorded, remaining issues documented |
| 9 — Preview and sign-off | PR nimesha → dev; automated staging deployment after authorized setup, review actual pages, fix priority defects | Founder approves production release |
| 10 — Production | Approved initial hosting/domain setup; PR dev → main; automatic production deployment after green checks, smoke test, rollback record | Live verified URL, no unresolved P0 blockers |
| 11 — Maintenance | Update catalogue, patch dependencies, review links and content | Owner-controlled periodic process |

Codex instructions: use TypeScript strict mode; prefer small reusable components, semantic HTML and plain CSS where sufficient; avoid hardcoded repeated data, unnecessary libraries and global state. Do not implement unapproved business features, invent data or use copyrighted reference assets. Run checks after each phase; report commands and results, files changed, open issues and screenshots if available. If a browser/tool is unavailable, report that rather than claim tests passed. Request approval before initial external deployment setup, first public launch or billing changes; subsequent approved branch merges trigger configured automatic deploys. Update documentation alongside implementation.

## 12. Acceptance checklist

- [ ] All P0 pages exist, meaningful 404, direct navigation and back/forward work.
- [ ] Final logo assets approved; consistent charcoal/gold/off-white theme and lighter typography; no old dual-circle placeholder or heavy Impact headings.
- [ ] Desktop/mobile visual review completed; no overlapping text, clipped CTAs, compressed nav or horizontal page overflow.
- [ ] Catalogue displays approved templates only, unique IDs, correct search/filter/recommendation logic, meaningful empty state.
- [ ] All supported variant options render correct sample or transparently identified preview; default/reset behaviour correct.
- [ ] Inquiry summary correct, URL encoding safe, all approved external contacts work; missing contacts handled; copy tested.
- [ ] No customer fields, uploads, backend, payment integration, hidden trackers or personal data in assets/fixtures/repository.
- [ ] All sample names fictional, licenses verified and attribution documented; no misleading ATS or employment claims.
- [ ] Mobile menu, dialog, controls, focus, keyboard, screen-reader labels, contrast, zoom and reduced-motion tested.
- [ ] Performance audit recorded, assets compressed, metadata and sitemap validated; crawlable HTML and HTTP status tested.
- [ ] Fixed package prices, currency, inclusions, exclusions, revision and delivery terms verified; production build rejects placeholders; price in inquiry matches package.
- [ ] Privacy/terms and service terms approved; no false reviews or fabricated team claims.
- [ ] SEO acceptance checks in SEO_STRATEGY.md pass, including no-JS HTML, correct indexability, unique metadata, canonical/sitemap parity, crawlable links, schema and true 404; owner reviews any exceptions.
- [ ] CI install/lint/typecheck/tests/build/validate:seo pass on clean checkout; documented environment and rollback.
- [ ] Hosting terms/limits, HTTPS, actual contact information, canonical domain and release permissions confirmed.
- [ ] nimesha pushes and PRs never deploy; dev merges deploy staging only; main merges deploy production only after activation and successful checks.
- [ ] Repository plan/visibility, permissions, CI secrets and deployment authority verified; no duplicate deployment integration; staging noindex verified.
- [ ] Failed checks do not deploy; staging smoke tests and rollback rehearsal documented; production smoke test and release record complete.

## 13. Decision register and outstanding launch inputs

Owner approval recorded 2026-12-10, Sri Lanka time, from the submitted design decisions. This document finalizes the requirements, not the visual mockups or business content.

| ID | Decision | Status |
|---|---|---|
| D1 | Warm off-white with charcoal sections; Manrope + Inter, medium weight | Confirmed |
| D2 | English initially | Confirmed |
| D3 | Display fixed package prices | Confirmed; actual package details pending |
| D4 | Live colour and page-count preview | Confirmed |
| D5 | React + TypeScript + Vite | Confirmed |
| D6 | GitHub + Cloudflare free hosting | Confirmed |
| D7 | `main` production, `dev` staging, `nimesha` owner branch; automatic main deployment | Confirmed |
| D8 | GitHub Actions CI/CD preferred; native Cloudflare builds fallback if required by plan | Engineering default; verify before setup |
| D9 | Framed CA monogram Concept B | Approved in principle; final vector and typography treatment pending |
| D10 | SEO-first and AI search discovery | Owner requested; static generation and companion strategy are implementation defaults |
| D11 | Analytics privacy | No tracking by default; GA4/event tracking only after explicit privacy review and approval |
| D12 | Search vs model-training crawlers | Permit legitimate search discovery; owner to decide separate training policy |

### Production blockers (do not invent)

| Input | Required owner decision/evidence |
|---|---|
| Package content | Exact fixed LKR prices, service/package names, eligibility, scope, revision limits, file formats, turnaround, payment/refund terms and taxes/fees |
| Logo and visual design | Final vector logo/variants; approval of actual responsive screens, lighter typography and frame |
| Catalogue | Approved fictional template previews for all offered variants; verified commercial use rights; real ATS text extraction review for any relevant claims |
| Business contacts | Verified Gmail, WhatsApp Business number, Messenger and approved social links; contact availability |
| Privacy and terms | Reviewed policies including actual data retention and customer handling procedures |
| Hosting and release | Repository access/visibility/plan, branch protection or documented fallback, staging/production URLs, domain if purchased, CI permissions, owner approval of initial launch |

These blockers do not prevent local engineering or authorized staging work using clearly labeled fixtures. Production must not publish placeholders or false business claims. Keep a dated decision log and update this specification through reviewed PRs. Later options include localized content, genuine testimonials, resource articles, shortlist and additional approved integrations.

## 14. Official technical references

Technical references from the original draft and additional CI/CD guidance reviewed for v1.0 and updated for v1.1 on 2026-12-10; revisit at implementation:
- GitHub Pages usage restrictions: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Cloudflare Workers Static Assets: https://developers.cloudflare.com/workers/static-assets/
- Cloudflare static hosting migration/free asset requests: https://developers.cloudflare.com/pages/migrate-to-workers/
- Cloudflare SPA routing: https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/
- Wrangler configuration: https://developers.cloudflare.com/workers/wrangler/configuration/
- Cloudflare GitHub Actions: https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/
- Cloudflare Workers Builds configuration: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- Cloudflare static asset configuration: https://developers.cloudflare.com/workers/static-assets/binding/
- GitHub protected branches: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- GitHub deployment environments: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
- Vite static deployment: https://vite.dev/guide/static-deploy
- WCAG 2.2: https://www.w3.org/TR/WCAG22/

- Google JavaScript SEO: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google generative AI optimization: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Vite prerender: https://vite.dev/guide/ssr.html
- React Router prerender: https://reactrouter.com/how-to/pre-rendering
- Cloudflare SSG routing: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- OpenAI crawlers: https://developers.openai.com/api/docs/bots
- Bing webmaster guidelines: https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a

Design inspiration is separate from the official technical references. This specification contains approved requirements and clearly identified engineering defaults, not measured performance results, a legal review or a completed implementation.
