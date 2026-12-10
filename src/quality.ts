import { business, designs, packages } from "./data";
import { routes } from "./routes";
import { publishedResources } from "./resources";
export function validateData(production: boolean, origin: string) {
  const errors: string[] = [];
  const unique = (a: string[], label: string) => {
    if (new Set(a).size !== a.length) errors.push("Duplicate " + label);
  };
  unique(
    routes.map((r) => r.path),
    "route",
  );
  unique(
    designs.map((d) => d.id),
    "design ID",
  );
  unique(
    packages.map((p) => p.id),
    "package ID",
  );
  for (const d of designs) {
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug) ||
      !d.rights.trim() ||
      !d.colors.length ||
      !d.counts.length ||
      !d.sections.length ||
      d.counts.some(
        (n) => !Number.isInteger(n) || n < 1 || n > d.sections.length,
      )
    )
      errors.push("Invalid sample " + d.id);
    if (production && !d.approved)
      errors.push("Sample release approval missing: " + d.id);
  }
  for (const p of packages) {
    if (p.eligible.some((id) => !designs.some((d) => d.id === id)))
      errors.push("Unknown eligible design for " + p.id);
    if (p.approved || production) {
      if (
        !p.approved ||
        !Number.isSafeInteger(p.priceMinor) ||
        p.priceMinor === null ||
        p.priceMinor < 0 ||
        (p.priceMinor === 0 && !p.freeApproved) ||
        !p.includes.length ||
        !p.excludes.length ||
        !p.formats.length ||
        !p.revisions ||
        !p.turnaround ||
        !p.fees ||
        p.id.startsWith("preview-")
      )
        errors.push("Incomplete approved fixed package: " + p.id);
    }
  }
  if (business.whatsapp && !/^[1-9]\d{6,14}$/.test(business.whatsapp))
    errors.push("Invalid WhatsApp digits");
  for (const a of publishedResources) {
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug) ||
      !a.author.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(a.reviewedOn) ||
      !a.sections.length ||
      !a.sources.length ||
      a.sources.some((s) => !s.url.startsWith("https://")) ||
      a.relatedDesignIds.some((id) => !designs.some((d) => d.id === id))
    )
      errors.push("Incomplete resource " + a.slug);
  }
  if (
    business.email &&
    !/^[^\s@?&#]+@[^\s@?&#]+\.[a-z]{2,}$/i.test(business.email)
  )
    errors.push("Invalid email");
  if (
    business.messenger &&
    !/^https:\/\/m\.me\/[\w.]+$/.test(business.messenger)
  )
    errors.push("Invalid Messenger URL");
  for (const url of business.social) {
    if (
      !/^https:\/\/(?:www\.)?(?:facebook\.com|instagram\.com|linkedin\.com)\/[\w./%-]+$/.test(
        url,
      )
    )
      errors.push("Invalid social profile URL");
  }
  if (production) {
    if (!business.email || !business.whatsapp || !business.messenger)
      errors.push("Verified contacts required");
    if (!business.legalApproved || !business.brandApproved || !business.logo)
      errors.push("Approved legal copy and brand assets required");
    if (
      !origin ||
      origin !== business.origin ||
      !/^https:\/\/[a-z0-9.-]+$/i.test(origin) ||
      /localhost|example\.|\.invalid|staging|\.test$/.test(origin)
    )
      errors.push("Verified production origin required");
  }
  return errors;
}
export function environment(env: NodeJS.ProcessEnv) {
  const mode = env.SITE_ENV ?? "staging";
  if (!["staging", "production"].includes(mode))
    throw Error("Unknown SITE_ENV");
  const origin =
    env.SITE_ORIGIN ?? (mode === "staging" ? "http://localhost:4173" : "");
  if (origin) {
    const parsed = new URL(origin);
    if (
      !["http:", "https:"].includes(parsed.protocol) ||
      parsed.origin !== origin
    )
      throw Error("SITE_ORIGIN must be a bare HTTP(S) origin");
  }
  return { production: mode === "production", origin };
}
