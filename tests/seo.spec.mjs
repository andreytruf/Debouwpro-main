import { expect, test } from "@playwright/test";

const origin = "https://debouwpro.nl";
const routes = [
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
  "/energy/whspr/"
];

test("public discovery exposes only the intended production pages", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(await robots.text()).not.toMatch(/^Disallow:\s*\//m);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(urls).toEqual(routes.map((route) => origin + route).sort());
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
    expect(response.headers()["x-robots-tag"] ?? "", route).not.toMatch(/noindex|nofollow/i);
    const html = await response.text();
    expect(html, route).not.toMatch(/<meta\b[^>]*name=["']robots["']/i);
    expect(html, route).toContain(`<link rel="canonical" href="${origin + route}">`);
  }
  for (const route of ["/privacy/", "/cookies/", "/algemene-voorwaarden/"]) {
    const response = await request.get(route);
    expect(response.status()).toBe(200);
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
    expect(await response.text()).toMatch(/<meta\b[^>]*name=["']robots["'][^>]*noindex/i);
  }
  expect((await request.get("/missing-seo-check-page")).status()).toBe(404);
});
