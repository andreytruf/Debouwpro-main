import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const route of ["/privacy/", "/cookies/"]) {
  test(`${route}: responsive, accessible, linked and refreshable`, async ({
    page,
    request,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const r = await page.goto(route);
      expect(r.status()).toBe(200);
      expect(r.headers()["x-robots-tag"]).toContain("noindex");
      await expect(page.locator("h1")).toHaveCount(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      if (width === 390 || width === 1440) {
        const a = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        expect(
          a.violations.map((v) => ({
            id: v.id,
            targets: v.nodes.map((n) => n.target),
          })),
        ).toEqual([]);
      }
    }
    await page.locator(".legal-index a").nth(1).click();
    await expect(page.locator("#onderdeel-2")).toBeInViewport();
    await page.reload();
    await expect(page.locator("#onderdeel-2")).toBeInViewport();
    await expect(
      page.getByRole("link", { name: "Cookies en privacy", exact: true }),
    ).toHaveAttribute("href", "/cookies/");
    if (route === "/cookies/") {
      await expect(
        page.getByText(
          "Cookies zijn als waterdruppels: klein, maar belangrijk",
          { exact: true },
        ),
      ).toBeVisible();
    }
    for (const slug of ["privacy/", "cookies/", "algemene-voorwaarden"])
      await expect(page.locator(`footer a[href="/${slug}"]`)).toHaveCount(1);
    expect((await request.get("/legal/privacy.mjs")).status()).toBe(404);
  });
}
test("current website uses no application cookies, browser storage or external page requests", async ({
  browser,
}) => {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 900 },
  });
  const page = await context.newPage();
  const responses = [];
  context.on("response", (response) => responses.push(response));
  const external = [];
  page.on("request", (r) => {
    if (new URL(r.url()).origin !== "http://127.0.0.1:8787")
      external.push(r.url());
  });
  for (const route of [
    "/",
    "/woningrenovatie/",
    "/badkamerrenovatie/",
    "/keukenrenovatie/",
    "/installatiewerk/",
    "/vloeren/",
    "/vloerverwarming/",
    "/graafwerk/",
    "/zakelijk-onderhoud/",
    "/energy",
    "/energy/tesla",
    "/energy/ecoflow",
    "/energy/goodwe",
    "/energy/peblar",
    "/energy/samsung",
    "/energy/whspr",
    "/algemene-voorwaarden",
    "/privacy/",
    "/cookies/",
  ]) {
    const response = await page.goto("http://127.0.0.1:8787" + route);
    expect(response.status(), route).toBe(200);
    if (route === "/") {
      const form = page.locator("#offerte");
      await form.getByRole("button", { name: "Open e-mailconcept" }).click();
      await expect(form.locator(":invalid").first()).toBeVisible();
      await form.getByLabel("Naam").fill("Test");
      await form.getByLabel("E-mailadres").fill("test@example.com");
      await form.getByLabel("Bericht").fill("Testbericht");
      await form.locator("select").selectOption("Complete woningrenovatie");
      expect(await form.evaluate((element) => element.checkValidity())).toBe(
        true,
      );
    }
    if (route === "/energy")
      await page.getByRole("button", { name: "Warmte", exact: true }).click();
    expect(await context.cookies()).toEqual([]);
    expect(
      await page.evaluate(async () => ({
        local: Object.keys(localStorage),
        session: Object.keys(sessionStorage),
        indexedDB: await indexedDB.databases(),
        caches: await caches.keys(),
        workers: (await navigator.serviceWorker.getRegistrations()).length,
      })),
    ).toEqual({
      local: [],
      session: [],
      indexedDB: [],
      caches: [],
      workers: 0,
    });
    expect(
      await page
        .locator('form:not(#offerte),iframe,script[src^="http"]')
        .count(),
    ).toBe(0);
    for (const slug of ["privacy/", "cookies/"])
      await expect(page.locator(`footer a[href="/${slug}"]`)).toHaveCount(1);
  }
  expect(external).toEqual([]);
  const cookieHeaders = await Promise.all(
    responses.map((response) => response.headerValue("set-cookie")),
  );
  expect(cookieHeaders.filter(Boolean)).toEqual([]);
  await context.close();
});
