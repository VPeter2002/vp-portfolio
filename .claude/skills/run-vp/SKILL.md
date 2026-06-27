---
name: run-vp
description: Run, start, build, screenshot, test, or drive the VP portfolio and WaaS platform. Use when asked to launch the app, take a screenshot, verify a UI change, or interact with any section of the site.
---

# VP Portfolio — run skill

This is a Next.js 16 + Tailwind CSS v4 + Framer Motion single-page portfolio and WaaS (Website-as-a-Service) platform. The agent interaction harness is `driver.mjs` in this directory, which uses Playwright/Chromium headlessly against the running dev server.

All paths below are relative to the project root (`VP/`).

---

## Prerequisites

Node.js 18+ required. Playwright's Chromium is bundled via `npm install` — no separate browser install needed after `npm install`.

```
npm install
```

That's it. The first run also downloads Playwright's Chromium automatically via `npx playwright install chromium`.

---

## Build

```
npm run build
```

Produces an optimized `.next/` output (Next.js 16 + Turbopack).

---

## Run (agent path) — PRIMARY

Start the dev server in the background, then use `driver.mjs` to interact:

```powershell
# 1. Start dev server (background)
Start-Job -ScriptBlock { Set-Location "c:\Users\Peti ROG\Desktop\webodalak\VP"; npm run dev }

# 2. Wait ~5 seconds for it to be ready, then drive:
node .claude/skills/run-vp/driver.mjs check
node .claude/skills/run-vp/driver.mjs screenshot
node .claude/skills/run-vp/driver.mjs smoke
node .claude/skills/run-vp/driver.mjs scroll <section>
node .claude/skills/run-vp/driver.mjs click <css-selector>
```

### Driver commands

| Command | Effect |
|---|---|
| `check` | Returns JSON `{ok, title, h1}` — confirms app is live |
| `screenshot [path]` | Full-page screenshot → `.claude/skills/run-vp/screenshot.png` |
| `smoke` | Screenshots every section (hero, services, work, pricing, about, contact) → `smoke-*.png` in skill dir |
| `scroll <id>` | Scrolls to `#<id>` and screenshots → `screenshot-<id>.png` |
| `click <selector>` | Clicks element and screenshots → `screenshot-after-click.png` |

Set `VP_URL` env var to override the server URL (default: `http://localhost:3000`).

---

## Run (human path)

```
npm run dev
```

Opens `http://localhost:3000` in your browser. Hot-reload is enabled via Turbopack. Ctrl-C to stop.

---

## Sections / routes

All content lives on a single page (`/`). Sections are anchor-linked:

| Anchor | Content |
|---|---|
| `#services` | 6-card service grid (Web Design, Dev, WaaS, SaaS UI, Perf, Brand) |
| `#work` | 4 project cards with gradient previews |
| `#pricing` | 3-tier WaaS pricing with monthly/yearly toggle |
| `#about` | Bio, tech stack, avatar |
| `#contact` | Contact form (simulated send, no backend) |

---

## Gotchas

- **Directory named "VP" (capital letters)**: `npm init` / `create-next-app` reject capital letters in package names. The `package.json` uses `"name": "vp-portfolio"` to work around this. Don't rename it.
- **Workspace root warning**: Next.js detects a `package-lock.json` in `C:\Users\Peti ROG\` and warns about multiple lockfiles. Silenced via `turbopack.root` in `next.config.ts`. Safe to ignore if you see it.
- **Framer Motion animations**: the `whileInView` animations require a real browser scroll — static HTML responses from curl won't show the animated state. Use `driver.mjs scroll <section>` to get the post-scroll state.
- **Contact form**: submit is simulated (1.2s delay then `status: sent`). There is no backend endpoint — wiring up a real mailer (Resend, Nodemailer) is a future step.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `driver.mjs` hangs / no output | Check dev server is running: `Invoke-WebRequest http://localhost:3000 -UseBasicParsing` should return 200 |
| `Cannot find module 'playwright'` | Run `npm install` from `VP/` |
| Port 3000 in use | Set `PORT=3001 npm run dev` and `VP_URL=http://localhost:3001 node driver.mjs ...` |
| Screenshot is blank/black | Wait an extra 2-3s after server start; Framer Motion needs JS hydration |
| `next: command not found` | Run from `VP/` directory — `next` is in `VP/node_modules/.bin` |
