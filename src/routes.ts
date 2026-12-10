import { designs, type Design } from "./data";
import { publishedResources, type Resource } from "./resources";
export interface Route {
  path: string;
  kind: string;
  title: string;
  h1: string;
  description: string;
  index: boolean;
  design?: Design;
  article?: Resource;
}
function page(
  path: string,
  kind: string,
  title: string,
  h1: string,
  description: string,
  index = true,
): Route {
  return { path, kind, title: title + " | CvArts", h1, description, index };
}
export const routes: Route[] = [
  page(
    "/",
    "home",
    "Professional CV Writing & Design in Sri Lanka",
    "Professional CV writing & résumé design in Sri Lanka",
    "Explore the work of a human-led CV studio. Compare résumé designs, read sample pages and choose a layout for your next application.",
  ),
  page(
    "/templates",
    "catalogue",
    "CV Template Gallery",
    "The template gallery",
    "Browse sample CV designs by career, experience, style and length. Inspect real sample pages before choosing a layout.",
  ),
  page(
    "/services",
    "services",
    "CV Writing Packages and Prices",
    "Services & packages",
    "Learn how CvArts pairs personal CV writing and design with fixed-price packages in Sri Lankan rupees.",
  ),
  page(
    "/how-it-works",
    "process",
    "How to Request a CV",
    "How it works",
    "Follow the steps from choosing a design through a private brief, scope confirmation, writing, review and delivery.",
  ),
  page(
    "/about",
    "about",
    "About the CV Studio",
    "About the studio",
    "Meet the idea behind CvArts and learn how human writing and thoughtful design shape a professional CV.",
  ),
  page(
    "/contact",
    "contact",
    "Contact the Studio",
    "Talk to CvArts",
    "Find available studio contact channels and learn what to include when discussing a template or service package.",
  ),
  page(
    "/faq",
    "faq",
    "CV Design and Service Questions",
    "Frequently asked questions",
    "Read answers about template choices, page count, external inquiries, package pricing and application file requirements.",
  ),
  page(
    "/privacy",
    "privacy",
    "Website Privacy Notice",
    "Privacy notice",
    "Read how the website handles design selections and what changes when you open a separate contact service.",
    false,
  ),
  page(
    "/terms",
    "terms",
    "CV Service Terms",
    "Service terms",
    "Review how an inquiry, a confirmed scope and approved package terms fit into the manual CV service.",
    false,
  ),
  ...(publishedResources.length
    ? [
        page(
          "/resources",
          "resources",
          "Career Resources",
          "Career resources",
          "Read reviewed guides on planning, writing and checking a CV for a specific application.",
        ),
      ]
    : []),
  ...publishedResources.map((article) => ({
    ...page(
      "/resources/" + article.slug,
      "article",
      article.title,
      article.title,
      article.description,
    ),
    article,
  })),
  ...designs.flatMap((d) => [
    {
      ...page(
        "/templates/" + d.slug,
        "detail",
        d.name + " CV Template",
        d.name,
        d.summary,
      ),
      design: d,
    },
    {
      ...page(
        "/templates/" + d.slug + "/customize",
        "customize",
        "Customize " + d.name,
        "Customize " + d.name,
        "Choose a supported accent and length for " +
          d.name +
          " and prepare a design inquiry.",
        false,
      ),
      design: d,
    },
  ]),
];
export const missing = page(
  "/404",
  "missing",
  "Page Not Found",
  "Page not found",
  "Return to the studio or browse the CV template gallery.",
  false,
);
export const nav = routes.filter((r) =>
  ["home", "catalogue", "services", "process", "about", "contact"].includes(
    r.kind,
  ),
);
export const pathFor = (kind: string, d?: Design) => {
  const route = routes.find((r) => r.kind === kind && (!d || r.design === d));
  if (!route) throw new Error("Unknown route: " + kind);
  return route.path;
};
