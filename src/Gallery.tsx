import { useEffect, useState } from "react";
import { designs, careers, levels, type Design } from "./data";
import { pathFor } from "./routes";
import { Paper } from "./Paper";
const facets = {
  Career: careers,
  Experience: levels,
  Style: [...new Set(designs.map((d) => d.style))],
  Pages: ["1", "2"],
};
type Facet = keyof typeof facets;
export type Filters = Partial<Record<Facet, string[]>>;
export function matches(d: Design, search: string, filters: Filters) {
  const values: Record<Facet, readonly string[]> = {
    Career: d.careers,
    Experience: d.levels,
    Style: [d.style],
    Pages: d.counts.map(String),
  };
  return (
    [d.name, d.summary, ...d.careers, d.style]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()) &&
    (Object.keys(facets) as Facet[]).every(
      (k) =>
        !filters[k]?.length || filters[k]!.some((v) => values[k].includes(v)),
    )
  );
}
export function DesignCard({ d }: { d: Design }) {
  return (
    <a className="design-card" href={pathFor("detail", d)}>
      <div className={"mount mount-" + d.slug}>
        <Paper d={d} mini />
      </div>
      <div className="card-line">
        <span>{d.style}</span>
        <span>
          {d.counts.join(" or ")}{" "}
          {d.counts.length === 1 && d.counts[0] === 1 ? "page" : "pages"}
        </span>
      </div>
      <h3>
        {d.name} <span aria-hidden="true">↗</span>
      </h3>
      <p>{d.summary}</p>
    </a>
  );
}
export function Gallery() {
  useEffect(() => {
    document.documentElement.classList.add("interactive");
  }, []);
  const [search, setSearch] = useState(""),
    [filters, setFilters] = useState<Filters>({});
  const [career, setCareer] = useState(""),
    [level, setLevel] = useState("");
  const suggestions = designs
    .map((d) => ({
      d,
      field: d.careers.some((c) => c === career),
      stage: d.levels.some((l) => l === level),
    }))
    .filter((m) => m.field || m.stage)
    .sort(
      (a, b) =>
        Number(b.field) * 2 +
        Number(b.stage) -
        (Number(a.field) * 2 + Number(a.stage)),
    )
    .slice(0, 2);
  const results = designs.filter((d) => matches(d, search, filters));
  function toggle(k: Facet, v: string) {
    setFilters((f) => ({
      ...f,
      [k]: f[k]?.includes(v)
        ? f[k]!.filter((x) => x !== v)
        : [...(f[k] ?? []), v],
    }));
  }
  return (
    <>
      <div className="controls js-only">
        <label>
          Search designs
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <details>
          <summary>Filter designs</summary>
          <div className="facet-grid">
            {(Object.keys(facets) as Facet[]).map((k) => (
              <fieldset key={k}>
                <legend>{k}</legend>
                {facets[k].map((v) => (
                  <label key={v}>
                    <input
                      type="checkbox"
                      checked={filters[k]?.includes(v) ?? false}
                      onChange={() => toggle(k, v)}
                    />
                    {v}
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
        </details>
        <button
          onClick={() => {
            setSearch("");
            setFilters({});
          }}
        >
          Clear filters
        </button>
      </div>
      <p aria-live="polite">
        {results.length} {results.length === 1 ? "design" : "designs"}
      </p>
      <div className="cards">
        {results.map((d) => (
          <DesignCard key={d.id} d={d} />
        ))}
      </div>
      {!results.length && (
        <p>Try a broader search or clear your filters to see all designs.</p>
      )}
      <details className="guide js-only">
        <summary>Help me choose a design</summary>
        <p>
          Choose your field and career stage. Designs matching your field appear
          first, with experience as the next consideration.
        </p>
        <label>
          My career field
          <select value={career} onChange={(e) => setCareer(e.target.value)}>
            <option value="">Not sure</option>
            {careers.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          My experience
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Not sure</option>
            {levels.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <div aria-live="polite">
          {suggestions.map(({ d, field, stage }) => (
            <p key={d.id}>
              <a href={pathFor("detail", d)}>{d.name}</a> matches{" "}
              {[field && career, stage && level].filter(Boolean).join(" and ")}.
            </p>
          ))}
        </div>
      </details>
    </>
  );
}
