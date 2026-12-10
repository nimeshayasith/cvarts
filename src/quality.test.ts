import { describe, it, expect } from "vitest";
import {
  designs,
  inquiry,
  contactLinks,
  business,
  price,
  packages,
} from "./data";
import { matches } from "./Gallery";
import { validateData, environment } from "./quality";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { Paper } from "./Paper";
describe("studio contract", () => {
  it("accepts preview data and rejects it for production", () => {
    expect(validateData(false, "")).toEqual([]);
    expect(validateData(true, "https://example.test").length).toBeGreaterThan(
      0,
    );
    expect(() => environment({ SITE_ENV: "typo" })).toThrow();
  });
  it("combines OR within facets and AND across facets", () => {
    expect(
      matches(designs[0], "TECH", {
        Career: ["Hospitality", "Engineering & IT"],
        Pages: ["2"],
      }),
    ).toBe(true);
    expect(
      matches(designs[0], "", { Career: ["Hospitality"], Pages: ["2"] }),
    ).toBe(false);
  });
  it("encodes each inquiry once and omits an unselected price", () => {
    const m = inquiry(designs[0], "olive", 2, "Engineering & IT", "");
    expect(m).not.toContain("LKR");
    const links = contactLinks(m, {
      ...business,
      whatsapp: "94123456789",
      email: "test@example.test",
    });
    expect(new URL(links.whatsapp).searchParams.get("text")).toBe(m);
    expect(new URL(links.email).searchParams.get("body")).toBe(m);
    expect(contactLinks(m).email).toBe("");
  });
  it("uses the same minor-unit price for the request", () => {
    const p = { ...packages[0], approved: true, priceMinor: 123456 };
    expect(inquiry(designs[0], "ink", 1, "Not sure", "", p)).toContain(
      price(123456),
    );
  });
  it("renders distinct matching sample content for every supported page and accent", () => {
    for (const d of designs)
      for (const color of d.colors)
        for (const count of d.counts) {
          const samples = Array.from({ length: count }, (_, i) =>
            renderToStaticMarkup(
              createElement(Paper, { d, color, count, page: i + 1 }),
            ),
          );
          for (const s of d.sections)
            expect(
              samples.filter((html) => html.includes(s.text)),
            ).toHaveLength(1);
          for (const html of samples) expect(html).toContain("accent-" + color);
        }
  });
});
