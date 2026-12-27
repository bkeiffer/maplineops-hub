# QA: Mapline Ops Company Hub (`maplineops-hub`), 3 continuous-improvement cycles

- **Date:** Thursday, Dec 24, 2026, 11:38 AM to 11:46 AM MST
- **Scope:** `index.html`, `privacy/index.html`, `terms/index.html`, `assets/hub.css`, `assets/hub.js`, `robots.txt`, `sitemap.xml`
- **Method:** Local static server (`python3 -m http.server`), headless Chrome via Playwright, axe-core with tags wcag2a, wcag2aa, wcag21a, wcag21aa and best-practice, at widths 1440, 1280, 768, 390, 360 and 320 px. Link crawl of every `href`/`src` plus in-page anchors. Keyboard and filter interaction script. Screenshots reviewed visually at desktop and mobile sizes.
- **Spend:** $0.00. Not deployed to Cloudflare (deploy is a separate step).

## Cycle 1: first build review
Findings:
1. axe **color-contrast** (serious) on the 9 decorative catalog index numbers at 320 to 390 px: `#B9AB93` on `#F6F1E7` was below 4.5:1.
2. axe **landmark-unique** (moderate): the header `<nav aria-label="Site">` was not distinguishable.
3. Privacy policy wording "on their own pages.dev addresses" and "reference sources in our guides" was awkward or inaccurate for the hub.

## Cycle 2: fixes and interaction review
Fixes:
- Index numbers now use `--index-num: #6F6553` (5.09:1 on paper).
- Header nav relabeled `aria-label="Primary"`.
- Privacy copy rewritten: "each on its own web address" and "including GitHub and Whop".

Interaction checks (all passed):
- Filter "Finance & Tax" shows 3 tools and announces "Showing 3 tools in Finance & Tax."
- ArrowRight moves focus between filter buttons; Enter applies "Operations & Logistics" (2 tools); End plus Space applies "Makers & Local" (2 tools).
- `?category=compliance` deep link shows 2 tools; an unknown category falls back to all 9.
- Skip link jumps to `#main`.
- With JavaScript off, all 9 tools are visible and the filter bar stays hidden.
- Visible 3 px focus outline on every tab stop.

Visual review notes: mobile catalog rows, Pro Pack cards, and footer read cleanly; the eyebrow line broke as "NO / SIGN-UP" on narrow screens.

## Cycle 3: final polish and verification
Fixes:
- Eyebrow segments wrapped in `nowrap` spans so phrases no longer split mid-phrase.
- At 380 px and below, nav link padding tightened so Tools / How we build / Privacy / Terms stay on one line at 320 and 360 px.

Results:
| Check | Result |
|---|---|
| axe-core violations, 3 pages x 6 widths | **0** |
| Console errors / page errors | **0** |
| Horizontal overflow at 320 to 1440 px | **None** |
| Broken links | **0** among reachable links. All 9 tool URLs, 7 tool `/guides/` hubs, 9 GitHub repos, 9 Whop checkouts, GitHub profile repos, Google/Cloudflare/Whop privacy pages return HTTP 200. |
| Internal anchors | All resolve |

Notes on link checks:
- `https://fonts.googleapis.com` and `https://fonts.gstatic.com` appear only as `preconnect` hints; requesting the bare origin returns 404, which is normal. The actual font stylesheet URL returns 200.
- Canonical/OG URLs on `https://maplineops.pages.dev/` do not resolve yet because the hub has not been deployed. They become live after the Cloudflare Pages project `maplineops` is created and uploaded.

## Content checks
- All 9 tools listed with category, plain-English description, "Open free tool", Guides link where a real `/guides/` hub exists (7 tools; STR and Funeral GPL have none, since `/guides/` there falls back to the home page), GitHub MIT link, and Whop Pro Pack link with price matching the live tool CTA.
- Footer carries the cookieless Cloudflare Web Analytics + Google Fonts disclosure, the independence/non-affiliation statement, and the not-legal/tax/accounting/regulatory-advice statement.
- Privacy: client-side processing, no uploads, local storage note, cookieless analytics, Google Fonts, hosting logs, Whop payment processing, contact `maplineops@gmail.com`.
- Terms: MIT, "as is", informational utilities only, non-affiliation, Whop digital-pack delivery terms.

## Parity
- Deploy zip `maplineops-hub-deploy.zip` contents are byte-identical to `tech/github-staging/maplineops-hub/` (excluding `.git`, `LICENSE`, `README.md`, `docs/`) and to the GitHub `main` tree of `bkeiffer/maplineops-hub` (commit `8ab872af6022eea63e663e7ba16523a0c28871f0`).
