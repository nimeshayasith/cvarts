export const careers = [
  "Engineering & IT",
  "Business & finance",
  "Graduate & internship",
  "Creative",
  "Management",
  "Hospitality",
] as const;
export const levels = ["Entry", "Experienced", "Senior"] as const;
export const accents = [
  { id: "ink", name: "Midnight blue", hex: "#32455b" },
  { id: "olive", name: "Olive green", hex: "#556347" },
  { id: "clay", name: "Terracotta", hex: "#994c38" },
] as const;
export type Accent = (typeof accents)[number]["id"];
export type Career = (typeof careers)[number];
export type Level = (typeof levels)[number];
export type Section = { heading: string; text: string };
export interface Design {
  id: string;
  slug: string;
  name: string;
  style: string;
  careers: Career[];
  levels: Level[];
  summary: string;
  caution: string;
  person: string;
  role: string;
  profile: string;
  sections: Section[];
  counts: number[];
  colors: Accent[];
  approved: boolean;
  rights: string;
}
type Sample = Omit<Design, "colors" | "approved" | "rights">;
const samples: Sample[] = [
  {
    id: "CA-TECH-001",
    slug: "the-technical",
    name: "The Technical",
    style: "Structured",
    careers: ["Engineering & IT"],
    levels: ["Entry", "Experienced"],
    person: "Mira Sen",
    role: "Systems engineer",
    summary:
      "A project-led layout for technical work, with room to explain the decisions behind a result.",
    caution:
      "Choose a shorter project list when the vacancy prioritises recent employment.",
    profile:
      "I translate service problems into small, testable changes, from instrumenting a queue to documenting recovery.",
    sections: [
      {
        heading: "Selected project",
        text: "Designed a retry queue for a fictional ticket service. Recorded failure cases and compared recovery time in repeatable tests.",
      },
      {
        heading: "Engineering experience",
        text: "Maintained a deployment checklist and paired with support staff to trace intermittent faults.",
      },
      {
        heading: "Tools & practice",
        text: "TypeScript, service monitoring, code review and incident documentation.",
      },
      {
        heading: "Project notes",
        text: "Built a small dashboard to compare queue depth before and after the change. Shared the checks with the next rotation.",
      },
    ],
    counts: [1, 2],
  },
  {
    id: "CA-GRD-001",
    slug: "the-graduate",
    name: "The Graduate",
    style: "Editorial",
    careers: ["Graduate & internship", "Business & finance"],
    levels: ["Entry"],
    person: "Ari Vale",
    role: "Economics graduate",
    summary:
      "Places education and a substantial academic project near the top for a first application.",
    caution:
      "Once your work history carries more evidence, lead with experience.",
    profile:
      "My coursework combines economic reasoning with practical data collection. I enjoy making research legible to community teams.",
    sections: [
      {
        heading: "Education",
        text: "Economics degree project focused on the cost of travelling to a fictional district campus.",
      },
      {
        heading: "Research project",
        text: "Designed an anonymous travel diary and compared journey patterns across three class schedules.",
      },
      {
        heading: "Campus involvement",
        text: "Coordinated volunteer shifts and prepared a handover guide for the next events team.",
      },
      {
        heading: "Methods",
        text: "Spreadsheet analysis, interview preparation and concise written reporting.",
      },
    ],
    counts: [1, 2],
  },
  {
    id: "CA-CRE-001",
    slug: "the-creative",
    name: "The Creative",
    style: "Portfolio",
    careers: ["Creative"],
    levels: ["Experienced", "Senior"],
    person: "Noa Linden",
    role: "Visual designer",
    summary:
      "Pairs a clear design point of view with selected projects and the contribution behind each one.",
    caution:
      "Include a separate portfolio when the application requests work samples.",
    profile:
      "I design visual identities and publications with an emphasis on typography, rhythm and legibility.",
    sections: [
      {
        heading: "Selected work",
        text: "Developed a typographic identity for a fictional independent publishing season.",
      },
      {
        heading: "Design process",
        text: "Tested cover structures across short and long titles and refined the grid for print.",
      },
      {
        heading: "Studio practice",
        text: "Prepared image specifications, print proofs and a reusable production checklist.",
      },
      {
        heading: "Collaboration",
        text: "Worked with editors to clarify content hierarchy and documented the final design system.",
      },
    ],
    counts: [1, 2],
  },
  {
    id: "CA-FIN-001",
    slug: "the-analyst",
    name: "The Analyst",
    style: "Structured",
    careers: ["Business & finance"],
    levels: ["Experienced"],
    person: "Ira Rowan",
    role: "Operations analyst",
    summary:
      "Groups analytical methods with examples of the decisions they informed.",
    caution: "Include the business question before listing tools.",
    profile:
      "I reconcile operational records and help teams explain discrepancies in plain language.",
    sections: [
      {
        heading: "Analysis",
        text: "Compared forecast and actual materials use for a fictional workshop.",
      },
      {
        heading: "Reporting",
        text: "Designed a monthly variance note with a separate section for assumptions.",
      },
      {
        heading: "Methods",
        text: "Reconciliation, scenario analysis and spreadsheet documentation.",
      },
      {
        heading: "Review",
        text: "Recorded exceptions and agreed follow-up dates with team leads.",
      },
    ],
    counts: [1, 2],
  },
  {
    id: "CA-EXE-001",
    slug: "the-executive",
    name: "The Executive",
    style: "Editorial",
    careers: ["Management"],
    levels: ["Senior"],
    person: "Eli Arden",
    role: "Operations director",
    summary:
      "Opens with leadership scope and follows with decisions, responsibilities and outcomes.",
    caution: "Give each leadership claim a specific example.",
    profile:
      "I coordinate multidisciplinary teams through changes to delivery schedules and service standards.",
    sections: [
      {
        heading: "Leadership scope",
        text: "Led the transition of a fictional regional programme to a shared operating calendar.",
      },
      {
        heading: "Selected decision",
        text: "Reassigned review responsibilities to make escalation paths clear across teams.",
      },
      {
        heading: "People & practice",
        text: "Coached team leads and introduced structured handovers between projects.",
      },
      {
        heading: "Governance",
        text: "Presented a monthly decision log to programme sponsors.",
      },
    ],
    counts: [2],
  },
  {
    id: "CA-HOS-001",
    slug: "the-service",
    name: "The Service",
    style: "Classic",
    careers: ["Hospitality"],
    levels: ["Entry", "Experienced"],
    person: "Kit Maren",
    role: "Guest services lead",
    summary:
      "Gives guest-facing experience and shift responsibilities a straightforward reading order.",
    caution:
      "Include language proficiency only at a level you can demonstrate.",
    profile:
      "I coordinate guest arrivals, prepare shift handovers and coach colleagues on service recovery.",
    sections: [
      {
        heading: "Guest experience",
        text: "Organised check-in coverage for a fictional coastal guesthouse during a local festival.",
      },
      {
        heading: "Shift leadership",
        text: "Maintained the handover record and reviewed open requests at the start of each shift.",
      },
      {
        heading: "Training",
        text: "Prepared short practice scenarios for new reception colleagues.",
      },
      {
        heading: "Service recovery",
        text: "Documented recurring requests and worked with housekeeping on follow-up.",
      },
    ],
    counts: [1],
  },
];
export const designs: Design[] = samples.map((d) => ({
  ...d,
  colors: ["ink", "olive", "clay"],
  approved: false,
  rights:
    "Original fictional development sample. Owner release approval pending.",
}));
export interface Package {
  id: string;
  name: string;
  priceMinor: number | null;
  includes: string[];
  excludes: string[];
  revisions: string;
  turnaround: string;
  formats: string[];
  fees: string;
  eligible: string[];
  approved: boolean;
  freeApproved: boolean;
}
export const packages: Package[] = [
  {
    id: "preview-writing",
    name: "CV writing package",
    priceMinor: null,
    includes: [],
    excludes: [],
    revisions: "",
    turnaround: "",
    formats: [],
    fees: "",
    eligible: designs.map((d) => d.id),
    approved: false,
    freeApproved: false,
  },
];
export const business = {
  email: "",
  whatsapp: "",
  messenger: "",
  social: [] as string[],
  logo: "",
  origin: "",
  legalApproved: false,
  brandApproved: false,
};
export const price = (minor: number) =>
  new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    currencyDisplay: "code",
  }).format(minor / 100);
export function contactLinks(summary: string, config = business) {
  return {
    email: config.email
      ? "mailto:" +
        config.email +
        "?subject=" +
        encodeURIComponent("CvArts design inquiry") +
        "&body=" +
        encodeURIComponent(summary)
      : "",
    whatsapp: config.whatsapp
      ? "https://wa.me/" +
        config.whatsapp +
        "?text=" +
        encodeURIComponent(summary)
      : "",
    messenger: config.messenger,
  };
}
export function inquiry(
  d: Design,
  color: Accent,
  count: number,
  career: string,
  region: string,
  p?: Package,
) {
  const parts = [
    "Hello CvArts, I would like to discuss " + d.id + " (" + d.name + ").",
    "Colour: " + accents.find((a) => a.id === color)!.name + ".",
    "Pages: " + count + ".",
    "Career field: " + career + ".",
  ];
  if (region) parts.push("Target region: " + region + ".");
  if (p?.approved && p.priceMinor !== null)
    parts.push(
      "Package: " + p.id + " (" + p.name + "), " + price(p.priceMinor) + ".",
    );
  return parts.join(" ");
}
