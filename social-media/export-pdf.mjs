import { chromium } from "playwright";
import { fileURLToPath } from "url";
import path from "path";

const root = path.dirname(fileURLToPath(import.meta.url));
const campaign = process.argv[2] ?? "ciasta-swiateczne-2026-a4";
const dir = path.join(root, campaign);
const html = path.join(dir, `${campaign}.html`);
const out = path.join(dir, `${campaign}.pdf`);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`file:///${html.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print" });
await page.pdf({
  path: out,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});
await browser.close();
console.log("Wrote", out);