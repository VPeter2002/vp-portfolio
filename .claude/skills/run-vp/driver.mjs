/**
 * Driver for VP portfolio – launches Chromium via Playwright, navigates the
 * running dev server (default http://localhost:3000), and exposes a small
 * REPL-style command set for agents to interact with the app.
 *
 * Usage:
 *   node .claude/skills/run-vp/driver.mjs [command] [args...]
 *
 * Commands:
 *   screenshot [path]   Take a full-page screenshot (default: .claude/skills/run-vp/screenshot.png)
 *   scroll [section]    Scroll to a section id  (e.g. services, work, pricing, about, contact)
 *   click [selector]    Click an element by CSS selector
 *   check               Return page title + H1 text to confirm app is live
 *   smoke               Run the full smoke test (navigate all sections, screenshot each)
 */

import { chromium } from "playwright";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.VP_URL ?? "http://localhost:3000";
const SS_DIR = __dirname;

const [, , cmd = "screenshot", ...args] = process.argv;

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto(BASE_URL, { waitUntil: "networkidle" });

switch (cmd) {
  case "check": {
    const title = await page.title();
    const h1 = await page.$eval("h1", (el) => el.textContent).catch(() => "—");
    console.log(JSON.stringify({ ok: true, title, h1 }));
    break;
  }

  case "screenshot": {
    const dest = args[0] ?? path.join(SS_DIR, "screenshot.png");
    await page.screenshot({ path: dest, fullPage: true });
    console.log(`Screenshot saved → ${dest}`);
    break;
  }

  case "scroll": {
    const id = args[0] ?? "services";
    await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: "instant" });
    }, id);
    await page.waitForTimeout(400);
    const dest = path.join(SS_DIR, `screenshot-${id}.png`);
    await page.screenshot({ path: dest });
    console.log(`Scrolled to #${id} → screenshot saved → ${dest}`);
    break;
  }

  case "click": {
    const selector = args[0];
    if (!selector) { console.error("click requires a CSS selector"); process.exit(1); }
    await page.click(selector);
    await page.waitForTimeout(300);
    const dest = path.join(SS_DIR, "screenshot-after-click.png");
    await page.screenshot({ path: dest });
    console.log(`Clicked "${selector}" → screenshot saved → ${dest}`);
    break;
  }

  case "smoke": {
    const sections = ["services", "work", "pricing", "about", "contact"];
    const results = [];

    // Hero
    await page.screenshot({ path: path.join(SS_DIR, "smoke-hero.png") });
    results.push("smoke-hero.png");

    for (const section of sections) {
      await page.evaluate((id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }, section);
      await page.waitForTimeout(500);
      const file = `smoke-${section}.png`;
      await page.screenshot({ path: path.join(SS_DIR, file) });
      results.push(file);
    }

    console.log(JSON.stringify({ ok: true, screenshots: results }));
    break;
  }

  default:
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
}

await browser.close();
