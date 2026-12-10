import "./fonts.css";
import "./styles.css";
const gallery = document.getElementById("gallery"),
  preview = document.getElementById("preview");
if (gallery) {
  const [{ hydrateRoot }, { Gallery }] = await Promise.all([
    import("react-dom/client"),
    import("./Gallery"),
  ]);
  hydrateRoot(gallery, <Gallery />);
}
if (preview) {
  const [{ hydrateRoot }, { Preview }, { designs }] = await Promise.all([
    import("react-dom/client"),
    import("./Preview"),
    import("./data"),
  ]);
  const d = designs.find((x) => x.slug === preview.dataset.design)!;
  hydrateRoot(
    preview,
    <Preview d={d} custom={preview.dataset.custom === "true"} />,
  );
}
