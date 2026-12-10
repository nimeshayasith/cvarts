import { designs, packages, price, business } from "./data";
import { nav, pathFor, routes, type Route } from "./routes";
import { Paper } from "./Paper";
import { Gallery, DesignCard } from "./Gallery";
import { Preview, ChannelLinks } from "./Preview";
const labels: Record<string, string> = {
  home: "Home",
  catalogue: "Templates",
  services: "Services",
  process: "How it works",
  about: "About",
  contact: "Contact",
};
const steps = [
  [
    "Choose a design",
    "Browse full samples and choose a layout that gives your most relevant work room to breathe.",
  ],
  [
    "Tell us about the role",
    "Open a private conversation with the studio. Share the vacancy and your background through the agreed channel.",
  ],
  [
    "Confirm the scope",
    "Agree on the package, fixed price, deliverables and revision terms before work begins.",
  ],
  [
    "Review your CV",
    "The team writes and designs your CV. Review the draft together before receiving the agreed files.",
  ],
];
const faq = [
  [
    "How do I choose a template?",
    "Start with the evidence your target role asks for. A project-led layout can suit technical work, while a graduate layout brings coursework and internships forward.",
    "catalogue",
  ],
  [
    "Can I change the colour or length?",
    "Each design has its own supported options. Choose a page count and inspect every page before copying your selections.",
    "catalogue",
  ],
  [
    "How much does a CV cost?",
    "The studio uses fixed packages in LKR. Each approved package lists its deliverables and terms. A design-only inquiry carries no package price.",
    "services",
  ],
  [
    "Which file format should I send an employer?",
    "Follow the instructions in the vacancy. Confirm the file formats available in your chosen package with the studio.",
    "services",
  ],
  [
    "Does a design guarantee an interview?",
    "Recruitment systems and employer requirements vary. Use a readable layout and support each claim with relevant experience.",
    "process",
  ],
  [
    "Where do I send my existing CV?",
    "Agree on a private channel with the studio first. This website has no document upload or personal information form.",
    "contact",
  ],
];
function Brand() {
  return (
    <a className="brand" aria-label="CvArts homepage" href="/">
      <img
        src={
          business.brandApproved && business.logo ? business.logo : "/mark.svg"
        }
        alt=""
        width="30"
        height="30"
      />
      CvArts
    </a>
  );
}
function Nav({ r }: { r: Route }) {
  return nav.map((p) => (
    <a
      key={p.path}
      href={p.path}
      aria-current={p.path === r.path ? "page" : undefined}
    >
      {labels[p.kind]}
    </a>
  ));
}
function Header({ r }: { r: Route }) {
  return (
    <header>
      <div className="wrap mast">
        <Brand />
        <nav className="wide-nav" aria-label="Main navigation">
          <Nav r={r} />
        </nav>
        <a className="contact-pill" href={pathFor("contact")}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
        <details className="mobile-nav">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            <Nav r={r} />
          </nav>
        </details>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap footer">
        <div>
          <Brand />
          <p>The Art of Professional Success.</p>
        </div>
        <nav aria-label="Footer">
          {["catalogue", "services", "contact", "faq", "privacy", "terms"].map(
            (k) => (
              <a key={k} href={pathFor(k)}>
                {labels[k] ??
                  { faq: "FAQ", privacy: "Privacy", terms: "Terms" }[k]}
              </a>
            ),
          )}
          {routes
            .filter((r) => r.kind === "resources")
            .map((r) => (
              <a key={r.path} href={r.path}>
                Career resources
              </a>
            ))}
          {business.social.map((url) => (
            <a key={url} href={url}>
              {new URL(url).hostname.replace(/^www\./, "")}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
function Home() {
  const d = designs[0];
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <i /> The Art of Professional Success.
            </div>
            <h1>{routes[0].h1}</h1>
            <p className="lead">
              Your career. Our craft. Explore thoughtfully written, individually
              designed CVs for the role you want next.
            </p>
            <div className="actions">
              <a className="button" href={pathFor("catalogue")}>
                Explore templates <span aria-hidden="true">→</span>
              </a>
              <a className="text-link" href={pathFor("contact")}>
                Get expert guidance ↗
              </a>
            </div>
          </div>
          <figure className="hero-art">
            <div className="art-frame" />
            <div className="back-paper" aria-hidden="true" />
            <div className="hero-paper">
              <Paper d={d} mini />
            </div>
            <figcaption>
              <span>The Technical</span>
              <span>Fictional studio sample</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <i /> The collection
              </p>
              <h2>Featured CV designs</h2>
            </div>
            <a className="text-link" href={pathFor("catalogue")}>
              View all templates →
            </a>
          </div>
          <p className="intro">
            Explore fictional studio samples. Look inside each design to see how
            it presents a different professional story.
          </p>
          <div className="cards">
            {designs.slice(0, 3).map((d) => (
              <DesignCard key={d.id} d={d} />
            ))}
          </div>
        </div>
      </section>
      <section className="section charcoal">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Career guidance</p>
            <h2>Start with your field.</h2>
            <p>
              A useful layout puts the evidence an employer needs where they can
              find it. These starting points match the career tags on each
              sample.
            </p>
          </div>
          <div className="career-list">
            {designs.map((d) => (
              <a key={d.id} href={pathFor("detail", d)}>
                {d.careers[0]} <span>↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <h2>From sample to finished CV</h2>
            <p>
              Choose a layout, share your brief privately and review the writing
              with the studio.
            </p>
            <a className="text-link" href={pathFor("process")}>
              How it works →
            </a>
          </div>
          <div>
            <h2>A package for the work</h2>
            <p>
              Design and writing are agreed together. Compare what each fixed
              package covers before you inquire.
            </p>
            <a className="text-link" href={pathFor("services")}>
              Explore services →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Services() {
  return (
    <>
      <p>
        Choose the writing and design work you need independently of the layout.
        Packages use fixed prices in Sri Lankan rupees.
      </p>
      {packages.map((p) => (
        <article className="package" key={p.id}>
          <h2>{p.name}</h2>
          {p.approved && p.priceMinor !== null ? (
            <>
              <p>{price(p.priceMinor)}</p>
              <dl>
                {Object.entries({
                  Includes: p.includes.join(", "),
                  Excludes: p.excludes.join(", "),
                  Revisions: p.revisions,
                  Turnaround: p.turnaround,
                  Formats: p.formats.join(", "),
                  Fees: p.fees,
                }).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {designs
                .filter((d) => p.eligible.includes(d.id))
                .map((d) => (
                  <a
                    key={d.id}
                    href={
                      pathFor("customize", d) +
                      "?package=" +
                      encodeURIComponent(p.id)
                    }
                  >
                    Choose package with {d.name}
                  </a>
                ))}
            </>
          ) : (
            <p>
              Development preview · Price and package terms pending owner
              approval.
            </p>
          )}
        </article>
      ))}
      <a href={pathFor("catalogue")}>Compare template designs →</a>
    </>
  );
}
function Supporting({ r }: { r: Route }) {
  switch (r.kind) {
    case "resources":
      return (
        <ul>
          {routes
            .filter((p) => p.article)
            .map((p) => (
              <li key={p.path}>
                <a href={p.path}>{p.h1}</a>
                <p>{p.description}</p>
              </li>
            ))}
        </ul>
      );
    case "article": {
      const a = r.article!;
      return (
        <article>
          <p>{r.description}</p>
          <p>
            By {a.author} · Reviewed{" "}
            <time dateTime={a.reviewedOn}>{a.reviewedOn}</time>
          </p>
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <h2>Sources</h2>
          <ul>
            {a.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url}>{s.label}</a>
              </li>
            ))}
          </ul>
          <p>
            <a href={pathFor("resources")}>Career resources</a>
          </p>
          {designs
            .filter((d) => a.relatedDesignIds.includes(d.id))
            .map((d) => (
              <p key={d.id}>
                <a href={pathFor("detail", d)}>{d.name}</a>
              </p>
            ))}
        </article>
      );
    }
    case "services":
      return <Services />;
    case "process":
      return (
        <ol className="steps">
          {steps.map(([h, p]) => (
            <li key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      );
    case "faq":
      return (
        <div className="faqs">
          {faq.map(([q, a, k]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>
                {a} <a href={pathFor(k)}>{labels[k]} →</a>
              </p>
            </details>
          ))}
        </div>
      );
    case "about":
      return (
        <>
          <h2>Your Career. Our Craft.</h2>
          <p>
            CvArts is a family-run writing and design studio. The founder and
            their sister work on CVs by hand, shaping each document around the
            applicant’s experience and intended role.
          </p>
          <p>
            The gallery makes that process easier to discuss. You can point to a
            particular project layout, compare a second page and bring your
            choices to the team.
          </p>
          <a href={pathFor("catalogue")}>Explore the gallery →</a>
        </>
      );
    case "contact":
      return (
        <>
          <h2>Start a private conversation</h2>
          <p>
            Bring the template ID, your preferred page count and the package you
            want to discuss. Share personal documents only after agreeing on a
            private channel with the team.
          </p>
          {!business.email && !business.whatsapp && !business.messenger && (
            <p className="notice">
              Development preview · Studio contact channels are awaiting
              verification.
            </p>
          )}
          <ChannelLinks summary="Hello CvArts, I would like to discuss a CV design." />
          <p>
            Contact links open an external service. You decide whether to send
            your message there.
          </p>
          <a href={pathFor("catalogue")}>Choose a sample first →</a>
        </>
      );
    case "privacy":
      return (
        <>
          {!business.legalApproved && (
            <p className="notice">Draft for owner review.</p>
          )}
          <h2>While you browse</h2>
          <p>
            The site keeps your design selections in the current page. It has no
            CV upload, account or customer form. Hosting providers may process
            ordinary request logs.
          </p>
          <h2>When you contact us</h2>
          <p>
            Copying an inquiry copies the selections you can see. Opening a
            contact link passes the displayed request to that provider where
            supported. Its privacy terms then apply. Contact the studio to
            discuss handling of documents before sharing them.
          </p>
        </>
      );
    case "terms":
      return (
        <>
          {!business.legalApproved && (
            <p className="notice">Draft for owner review.</p>
          )}
          <h2>Before work begins</h2>
          <p>
            A template selection or inquiry starts a conversation. Confirm the
            fixed price, scope, payment, revision allowance, delivery,
            cancellation and usage terms with the studio before commissioning
            work.
          </p>
          <h2>Review and use</h2>
          <p>
            Review your information for accuracy and follow the instructions for
            each vacancy. Employment decisions remain with the employer.
          </p>
        </>
      );
    default:
      return (
        <>
          <p>
            The requested page could not be found. You can continue from the
            gallery or homepage.
          </p>
          <a href="/">Home</a> ·{" "}
          <a href={pathFor("catalogue")}>Template gallery</a>
        </>
      );
  }
}
export function App({ r }: { r: Route }) {
  const d = r.design;
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header r={r} />
      <main id="content">
        {r.kind === "home" ? (
          <Home />
        ) : (
          <div className="wrap interior">
            <div className="breadcrumbs">
              <a href="/">Home</a> /{" "}
              {d && (
                <>
                  <a href={pathFor("catalogue")}>Templates</a> /{" "}
                </>
              )}
              {r.kind === "customize" && d && (
                <>
                  <a href={pathFor("detail", d)}>{d.name}</a> /{" "}
                </>
              )}
              {r.h1}
            </div>
            <h1>{r.h1}</h1>
            {r.kind === "catalogue" ? (
              <>
                <p className="lead">
                  Choose a fictional sample to explore its layout, colours and
                  page options. The studio uses your selection as a starting
                  point for a privately written CV.
                </p>
                <div id="gallery">
                  <Gallery />
                </div>
              </>
            ) : d ? (
              <>
                <p className="sample-label">
                  Fictional studio sample
                  {!d.approved && " · Development preview"}
                </p>
                <div
                  id="preview"
                  data-design={d.slug}
                  data-custom={r.kind === "customize"}
                >
                  <Preview d={d} custom={r.kind === "customize"} />
                </div>
                <h2>Explore another layout</h2>
                <a
                  href={pathFor(
                    "detail",
                    designs.find(
                      (other) =>
                        other !== d &&
                        other.levels.some((l) => d.levels.includes(l)),
                    ) ?? designs[0],
                  )}
                >
                  Compare a design for a similar experience level →
                </a>
              </>
            ) : (
              <div className="prose">
                <Supporting r={r} />
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
