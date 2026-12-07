// Renders scripts/og-image.html to site/og-image.png (1200x630) with Playwright.
// Run: node scripts/og-image.mjs  (set PLAYWRIGHT to the playwright module path if it isn't installed here)
import { fileURLToPath, pathToFileURL } from "node:url";
const pw = process.env.PLAYWRIGHT || "/home/softlocked/.local/share/pw-tools/node_modules/playwright/index.mjs";
const { chromium } = await import(pw);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(pathToFileURL(fileURLToPath(new URL("og-image.html", import.meta.url))).href);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: fileURLToPath(new URL("../site/og-image.png", import.meta.url)) });
await b.close();
