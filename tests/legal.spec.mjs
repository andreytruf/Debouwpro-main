import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { documents } from "../legal/documents.mjs";
test("no public access to working legal documents", async ({page, request}) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({width, height: 900});
    const response = await page.goto("/algemene-voorwaarden");
    expect(response.status()).toBe(200);
    await expect(page.getByRole("heading", {name: "Algemene voorwaarden", exact: true})).toBeVisible();
    await expect(page.locator("a[download]")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 390 || width === 1440) {
      expect((await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze()).violations).toEqual([]);
    }
  }
  for (const pdf of [...documents.map(d => d.pdf),
    "/assets/legal/de-bouw-pro-algemene-voorwaarden-concept-2026-11-08.pdf",
    "/assets/legal/de-bouw-pro-projectformulieren-concept-2026-11-08.pdf"]) {
    expect((await request.get(pdf)).status(), pdf).toBe(404);
  }
  const privacy = await (await request.get("/privacy/")).text();
  expect(privacy).toContain("Welke gegevens gebruiken we en waarom?");
  expect(privacy).not.toMatch(/Interne publicatiecheck|FEITENCHECK|CONTROLEPUNT|CONCEPT v0/);
});
test("legal hub linked throughout corporate and Energy footer", async ({
  request,
}) => {
  for (const path of [
    "/",
    "/energy",
    "/energy/tesla",
    "/energy/ecoflow",
    "/energy/goodwe",
    "/energy/peblar",
    "/energy/samsung",
    "/energy/whspr",
  ]) {
    const html = await (await request.get(path)).text();
    expect(html.match(/<footer\b[\s\S]*?<\/footer>/)[0]).toContain(
      'href="/algemene-voorwaarden"',
    );
  }
});
