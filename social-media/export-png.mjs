import { chromium } from "playwright";
import { fileURLToPath } from "url";
import path from "path";

const root = path.dirname(fileURLToPath(import.meta.url));
const campaign = process.argv[2] ?? "ciasta-swiateczne-2026";
const dir = path.join(root, campaign);
const html = path.join(dir, `${campaign}.html`);
const out = path.join(dir, `${campaign}.png`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 2400 } });
await page.goto(`file:///${html.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
await page.addStyleTag({
  content: "body{padding:0!important;margin:0!important;display:block!important;min-height:0!important;}",
});

const dims = await page.$eval(".canvas", (el) => {
  const w = parseInt(getComputedStyle(el).width, 10);
  const h = parseInt(getComputedStyle(el).height, 10);
  return { width: w, height: h };
});
await page.setViewportSize(dims);
await page.locator(".canvas").screenshot({ path: out, type: "png" });
await browser.close();
console.log("Wrote", out, `(${dims.width}×${dims.height})`);