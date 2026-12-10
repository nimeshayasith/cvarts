import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { routes, missing, environment, documentFor } from "../.build/render.js";
const { origin, production } = environment(process.env);
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const client = manifest["src/client.tsx"];
for (const route of [...routes, missing]) {
  const file =
    route.path === "/" ? "dist/index.html" : "dist" + route.path + ".html";
  await mkdir(dirname(file), { recursive: true });
  await writeFile(
    file,
    documentFor(route, origin, production, client.file, client.css ?? []),
  );
}
const urls = production
  ? routes
      .filter((r) => r.index)
      .map((r) => "<url><loc>" + origin + r.path + "</loc></url>")
      .join("")
  : "";
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls +
    "</urlset>",
);
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n" +
    (production ? "\nSitemap: " + origin + "/sitemap.xml\n" : ""),
);
await writeFile(
  "dist/_headers",
  [
    "/*",
    "  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
    "  Referrer-Policy: no-referrer",
    "  X-Content-Type-Options: nosniff",
    "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
    ...(production ? [] : ["  X-Robots-Tag: noindex, nofollow"]),
    "",
    "/assets/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "",
  ].join("\n"),
);
console.log(
  "Generated " +
    routes.length +
    " routes and 404.html for " +
    (production ? "production" : "staging") +
    ".",
);
