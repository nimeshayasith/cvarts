import assert from "node:assert/strict";
const origin = process.env.SITE_ORIGIN;
assert(origin && new URL(origin).protocol === "https:");
for (const [path, status] of [
  ["/", 200],
  ["/templates", 200],
  ["/services", 200],
  ["/robots.txt", 200],
  ["/sitemap.xml", 200],
  ["/templates/missing-release-smoke", 404],
]) {
  const r = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(r.status, status, path);
  if (path === "/") {
    const body = await r.text();
    assert(body.includes("CvArts"));
    assert.equal(
      r.headers.get("x-robots-tag")?.includes("noindex") ?? false,
      process.env.SITE_ENV !== "production",
    );
  }
}
const alias = await fetch(new URL("/services/", origin), {
  redirect: "manual",
});
assert([301, 307, 308].includes(alias.status));
assert.equal(
  new URL(alias.headers.get("location"), origin).href,
  origin + "/services",
);
console.log("Deployment smoke checks passed for " + origin);
