import { useEffect, useRef, useState } from "react";
import {
  accents,
  careers,
  packages,
  price,
  inquiry,
  contactLinks,
  type Accent,
  type Design,
} from "./data";
import { Paper } from "./Paper";
import { pathFor } from "./routes";
export function ChannelLinks({ summary }: { summary: string }) {
  const links = contactLinks(summary);
  return (
    <div className="actions">
      {links.whatsapp && <a href={links.whatsapp}>Continue on WhatsApp</a>}
      {links.email && <a href={links.email}>Send email inquiry</a>}
      {links.messenger && <a href={links.messenger}>Open Messenger</a>}
    </div>
  );
}
export function Preview({ d, custom }: { d: Design; custom: boolean }) {
  const [color, setColor] = useState<Accent>(d.colors[0]),
    [count, setCount] = useState(d.counts[0]),
    [page, setPage] = useState(1);
  const [career, setCareer] = useState<string>(d.careers[0]),
    [region, setRegion] = useState(""),
    [pkg, setPkg] = useState(""),
    [copied, setCopied] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const enlargeButton = useRef<HTMLButtonElement>(null);
  const eligible = packages.filter(
      (p) => p.approved && p.eligible.includes(d.id),
    ),
    selected = eligible.find((p) => p.id === pkg);
  useEffect(() => {
    document.documentElement.classList.add("interactive");
    const requested = new URLSearchParams(window.location.search).get(
      "package",
    );
    if (
      requested &&
      packages.some(
        (p) => p.id === requested && p.approved && p.eligible.includes(d.id),
      )
    )
      setPkg(requested);
  }, [d.id]);
  const message = inquiry(d, color, count, career, region, selected);
  return (
    <div className="preview-grid">
      <div>
        <div className="preview-stage">
          <Paper d={d} color={color} count={count} page={page} />
        </div>
        <div className="page-controls js-only">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              aria-pressed={page === i + 1}
              onClick={() => setPage(i + 1)}
            >
              Page {i + 1}
            </button>
          ))}
          <button
            ref={enlargeButton}
            onClick={() => dialog.current?.showModal()}
          >
            Enlarge page
          </button>
        </div>
        <noscript>
          {Array.from({ length: count - 1 }, (_, i) => (
            <Paper key={i} d={d} count={count} page={i + 2} />
          ))}
        </noscript>
        <dialog
          ref={dialog}
          onClose={() => enlargeButton.current?.focus()}
          aria-label={"Enlarged " + d.name + " sample"}
        >
          <button autoFocus onClick={() => dialog.current?.close()}>
            Close preview
          </button>
          <Paper d={d} color={color} count={count} page={page} />
        </dialog>
      </div>
      <div className="details">
        <p className="eyebrow">
          {d.id} · {d.style}
        </p>
        <h2>{custom ? "Design selections" : "Inside this design"}</h2>
        <p>{d.summary}</p>
        <p>
          <strong>Career fit</strong>
          <br />
          {d.careers.join(", ")} · {d.levels.join(" / ")}
        </p>
        <p>{d.caution}</p>
        {custom ? (
          <>
            <div className="js-only">
              <fieldset>
                <legend>Accent colour</legend>
                {d.colors.map((c) => (
                  <label key={c}>
                    <input
                      type="radio"
                      name="accent"
                      value={c}
                      checked={c === color}
                      onChange={() => setColor(c)}
                    />
                    {accents.find((a) => a.id === c)!.name}
                  </label>
                ))}
              </fieldset>
              <label>
                Page count
                <select
                  value={count}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    setCount(n);
                    if (page > n) setPage(1);
                  }}
                >
                  {d.counts.map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label>
                Career field
                <select
                  value={career}
                  onChange={(e) => setCareer(e.target.value)}
                >
                  {["Not sure", ...careers].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label>
                Target region (optional)
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                >
                  <option value="">Unspecified</option>
                  <option>Sri Lanka</option>
                  <option>International</option>
                </select>
              </label>
              <label>
                Service package
                <select value={pkg} onChange={(e) => setPkg(e.target.value)}>
                  <option value="">Design-only inquiry</option>
                  {eligible.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} · {price(p.priceMinor!)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <h3>Your request</h3>
            <p className="summary">{message}</p>
            <p>
              Selections reset when you leave. Copy the request for a private
              conversation. An inquiry does not place an order.
            </p>
            <button
              className="js-only"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopied("Request copied.");
                } catch {
                  setCopied(
                    "Select the request text above and copy it manually.",
                  );
                }
              }}
            >
              Copy request
            </button>
            <span role="status">{copied}</span>
            <ChannelLinks summary={message} />
            <p>
              <a href={pathFor("contact")}>Studio contact channels</a>
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>Available lengths</strong>
              <br />
              {d.counts.join(" or ")}{" "}
              {d.counts.length === 1 && d.counts[0] === 1 ? "page" : "pages"}
            </p>
            <a className="button" href={pathFor("customize", d)}>
              Customize this template →
            </a>
          </>
        )}
        <noscript>
          <p>Enable JavaScript for colour choices and zoom, or <a href={pathFor("contact")}>visit the studio contact page</a>.</p>
        </noscript>
      </div>
    </div>
  );
}
