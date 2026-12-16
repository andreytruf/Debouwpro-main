import { readFile, mkdir, writeFile } from "node:fs/promises";
import { renderLegalInfo } from "../legal/public-info.mjs";
import { notices, renderNotice } from "../legal/privacy.mjs";
export async function buildLegal() {
  const home = await readFile("index.html", "utf8");
  await mkdir("dist/algemene-voorwaarden", { recursive: true });
  await writeFile(
    "dist/algemene-voorwaarden/index.html",
    renderLegalInfo(home),
  );
  for (const notice of notices) {
    await mkdir(`dist/${notice.slug}`, { recursive: true });
    await writeFile(
      `dist/${notice.slug}/index.html`,
      renderNotice(home, notice),
    );
  }
  console.log("Algemene voorwaarden: public information page ready; concept documents are not published.");
}
