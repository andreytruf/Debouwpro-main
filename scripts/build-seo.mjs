import { glob, readFile, writeFile } from "node:fs/promises";

const origin = "https://debouwpro.nl";
// Only reviewed customer-facing routes enter Google and the sitemap.
const indexable = new Set([
  "/",
  "/woningrenovatie/",
  "/badkamerrenovatie/",
  "/keukenrenovatie/",
  "/installatiewerk/",
  "/vloeren/",
  "/vloerverwarming/",
  "/graafwerk/",
  "/zakelijk-onderhoud/",
  "/energy/",
  "/energy/tesla/",
  "/energy/ecoflow/",
  "/energy/goodwe/",
  "/energy/peblar/",
  "/energy/samsung/",
  "/energy/whspr/",
]);
const pages = [];
for await (const file of glob("**/index.html", { cwd: "dist" })) {
  const route = "/" + file.slice(0, -"index.html".length).replaceAll("\\", "/");
  const url = new URL(route, origin);
  const path = `dist/${file}`;
  let html = await readFile(path, "utf8");
  if (indexable.has(route)) {
    html = html.replace(/^[\t ]*<meta\b[^>]*\bname=["\']robots["\'][^>]*>[\t ]*\r?\n?/gim, "");
    pages.push(url.href);
  } else if (!/<meta\b[^>]*\bname=["\']robots["\'][^>]*>/i.test(html)) {
    html = html.replace("</head>", '  <meta name="robots" content="noindex, nofollow">\n</head>');
  }
  await writeFile(path, html.replace("</head>", `<link rel="canonical" href="${url}">\n</head>`));
}

if (pages.length !== indexable.size) throw new Error("An indexable page is missing from dist/.");

const entries = pages.sort().map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
