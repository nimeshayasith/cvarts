import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { load } from "cheerio";
import { routes, missing } from "../src/routes";
import { environment, validateData } from "../src/quality";
const { origin, production } = environment(process.env);
assert.deepEqual(validateData(production, origin), []);
const titles = new Set<string>(),
  descriptions = new Set<string>(),
  paths = new Set(routes.map((r) => r.path));
for (const r of [...routes, missing]) {
  const file = "dist" + (r.path === "/" ? "/index" : r.path) + ".html";
  const html = await readFile(file, "utf8"),
    $ = load(html);
  assert.equal($("html").attr("lang"), "en", file);
  assert.equal($("title").text(), r.title, file);
  assert.equal($("h1").length, 1, file);
  assert.equal($("h1").text(), r.h1, file);
  const desc = $("meta[name=description]").attr("content");
  assert.equal(desc, r.description);
  assert(!titles.has(r.title) && !descriptions.has(desc), file);
  titles.add(r.title);
  descriptions.add(desc);
  assert($("main p").length && $("main a[href]").length, file);
  assert.equal(
    $("link[rel=canonical]").attr("href"),
    r === missing ? undefined : origin + r.path,
  );
  assert.equal(
    $("meta[name=robots]").attr("content"),
    !production
      ? "noindex, nofollow"
      : r.index
        ? "index, follow"
        : "noindex, follow",
  );
  for (const [key, value] of Object.entries({
    title: r.title,
    description: desc,
    url: origin + r.path,
    image: origin + "/studio-card.png",
  }))
    assert.equal(
      $('meta[property="og:' + key + '"]').attr("content"),
      value,
      file,
    );
  const graph = JSON.parse($('script[type="application/ld+json"]').text())[
    "@graph"
  ];
  assert(
    graph.some(
      (n: Record<string, string>) =>
        n["@type"] === "WebPage" && n.url === origin + r.path,
    ),
  );
  for (const link of $("a[href]").toArray()) {
    const href = $(link).attr("href")!;
    if (href.startsWith("#")) {
      assert($(href).length, file);
      continue;
    }
    const url = new URL(href, origin);
    if (url.origin === origin)
      assert(paths.has(url.pathname), "Broken link " + href + " in " + file);
  }
  for (const el of $(
    'script[src],link[rel=stylesheet],img[src],meta[property="og:image"]',
  ).toArray()) {
    const path =
      $(el).attr("src") ?? $(el).attr("href") ?? $(el).attr("content")!;
    const url = new URL(path, origin);
    assert.equal(url.origin, origin);
    await access("dist" + url.pathname);
  }
  if (production)
    assert(
      !/development preview|draft for owner review|pending owner approval/i.test(
        $.root().text(),
      ),
      "Unapproved copy in " + file,
    );
}
const sitemap = load(await readFile("dist/sitemap.xml", "utf8"), {
  xmlMode: true,
});
assert.equal(sitemap("urlset").length, 1);
assert.deepEqual(
  sitemap("loc")
    .map((_, e) => sitemap(e).text())
    .get()
    .sort(),
  production
    ? routes
        .filter((r) => r.index)
        .map((r) => origin + r.path)
        .sort()
    : [],
);
const headers = await readFile("dist/_headers", "utf8"),
  robots = await readFile("dist/robots.txt", "utf8");
assert.equal(headers.includes("X-Robots-Tag: noindex"), !production);
assert(headers.includes("frame-ancestors 'none'"));
assert(robots.includes("User-agent: OAI-SearchBot\nAllow: /"));
assert.equal(
  robots.includes("Sitemap: " + origin + "/sitemap.xml"),
  production,
);
console.log(
  "Verified " +
    (routes.length + 1) +
    " raw HTML documents, internal links, asset references, metadata, schema, sitemap, robots and headers.",
);
