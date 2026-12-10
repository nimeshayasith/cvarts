import { type Accent, type Design } from "./data";

export function Paper({
  d,
  color = d.colors[0],
  count = d.counts[0],
  page = 1,
  mini = false,
}: {
  d: Design;
  color?: Accent;
  count?: number;
  page?: number;
  mini?: boolean;
}) {
  const portion = Math.ceil(d.sections.length / count);
  const sections = d.sections.slice((page - 1) * portion, page * portion);
  return (
    <div
      className={
        "paper paper-" +
        d.style.toLowerCase() +
        " accent-" +
        color +
        (mini ? " miniature" : "")
      }
      aria-hidden={mini || undefined}
    >
      <div className="paper-top">
        <span>
          {d.person
            .split(" ")
            .map((x) => x[0])
            .join("")}
        </span>
        <small>Curriculum vitae</small>
      </div>
      <div className="paper-name">{d.person}</div>
      <div className="paper-role">{d.role}</div>
      {page === 1 && <p className="paper-profile">{d.profile}</p>}
      {sections.map((s) => (
        <section key={s.heading}>
          <div className="paper-section">{s.heading}</div>
          <p>{s.text}</p>
        </section>
      ))}
      <div className="paper-foot">
        <span>Fictional sample</span>
        <span>
          {page} / {count}
        </span>
      </div>
    </div>
  );
}
