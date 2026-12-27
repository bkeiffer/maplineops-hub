# Hub QA — CAV-52 (tools #10/#11 + $99 bundle), Dec 24, 2026

Local server http://127.0.0.1:8952 serving tech/web-tools/maplineops-hub. Artifacts: maplineops-hub-qa/cav52/.

| Cycle | Change reviewed | axe-core (WCAG 2.1 AA + best-practice), 3 pages x 6 widths | Console errors | Overflow 320-1440 | Broken links |
|---|---|---|---|---|---|
| 1 | Added #10 (Operations & Logistics), #11 (Finance & Tax), counts 9->11, bundle card after hero | 0 | 0 | none | 0 (fonts preconnect origins 404 as before, expected) |
| 2 | Removed strikethrough on per-pack prices, added "What's included" label, kept CTA label on one line at 320 | 0 | 0 | none | 0 |
| 3 | Added "$99 bundle" header nav link | 0 | 0 | none; no element exceeds 320 px | 0 |

Filters: Finance 4, Ops 3, Compliance 2, Makers 2, all 11; keyboard arrows/End/Space OK; ?category= deep links OK; no-JS shows all 11. Skip link OK.
Parity: deploy zip (20,092 bytes, 7 files) byte-identical to GitHub bkeiffer/maplineops-hub 75c75228941b1e0c55e5ab8350a8a89e486d3c8c and to the working folder.
