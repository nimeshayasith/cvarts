import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App";
import { routes, missing, type Route } from "./routes";
import { packages, business } from "./data";
export { routes, missing };
export { environment } from "./quality";
export function documentFor(
  r: Route,
  origin: string,
  production: boolean,
  script: string,
  css: string[],
) {
  const url = origin + r.path,
    org = origin + "/#organization";
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": org,
      name: "CvArts",
      url: origin + "/",
      ...(business.logo ? { logo: origin + business.logo } : {}),
      ...(business.social.length ? { sameAs: business.social } : {}),
    },
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      name: "CvArts",
      url: origin + "/",
      publisher: { "@id": org },
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: r.h1,
      description: r.description,
      isPartOf: { "@id": origin + "/#website" },
    },
  ];
  if (r.kind === "services")
    graph.push({
      "@type": "Service",
      name: "CV writing and design",
      provider: { "@id": org },
      offers: packages
        .filter((p) => p.approved)
        .map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: p.priceMinor! / 100,
          priceCurrency: "LKR",
        })),
    });
  if (r.article)
    graph.push({
      "@type": "Article",
      headline: r.h1,
      description: r.description,
      author: { "@type": "Person", name: r.article.author },
      dateModified: r.article.reviewedOn,
      mainEntityOfPage: url,
      publisher: { "@id": org },
    });
  if (r.design) {
    const crumbs = [
      routes[0],
      routes.find((x) => x.kind === "catalogue")!,
      ...(r.kind === "customize"
        ? [routes.find((x) => x.kind === "detail" && x.design === r.design)!]
        : []),
      r,
    ];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.h1,
        item: origin + c.path,
      })),
    });
  }
  const head = renderToStaticMarkup(
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{r.title}</title>
      <meta name="description" content={r.description} />
      <meta
        name="robots"
        content={
          !production
            ? "noindex, nofollow"
            : r.index
              ? "index, follow"
              : "noindex, follow"
        }
      />
      <link rel="icon" href="/mark.svg" type="image/svg+xml" />
      {r !== missing && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="CvArts" />
      <meta property="og:title" content={r.title} />
      <meta property="og:description" content={r.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={origin + "/studio-card.png"} />
      <meta name="twitter:card" content="summary_large_image" />
      {css.map((h) => (
        <link key={h} rel="stylesheet" href={"/" + h} />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </head>,
  );
  return (
    '<!doctype html><html lang="en">' +
    head +
    "<body>" +
    renderToString(<App r={r} />) +
    '<script type="module" src="/' +
    script +
    '"></script></body></html>'
  );
}
