# Mapline Ops — Company Hub

**Proposed live site: [maplineops.pages.dev](https://maplineops.pages.dev)** (Cloudflare Pages project `maplineops`)

The central index for Mapline Ops, an independent studio that builds small, free browser tools for bookkeeping, tax paperwork, shipping, compliance forms, and makers. The hub lists all 17 live tools with plain-English descriptions, category filters (Finance & Tax, Operations & Logistics, Compliance & Forms, Makers & Local), links to each tool, its guides, its MIT source repository, and its optional one-time Pro Pack on Whop. It also hosts the studio-wide [privacy policy](privacy/index.html) and [terms of use](terms/index.html).

![Mapline Ops hub](docs/desktop.png)

## Tools listed

| # | Tool | Live | Pro Pack | Source |
|---|------|------|----------|--------|
| 1 | Gridfinity 42mm Configurator | https://maplineops-gridfinity.pages.dev/ | $19 Pro Maker Pack | [gridfinity-configurator](https://github.com/bkeiffer/gridfinity-configurator) |
| 2 | GBP Suspension Triage Wizard | https://maplineops-gbp-triage.pages.dev/ | $39 Appeal Prep Kit | [gbp-suspension-triage](https://github.com/bkeiffer/gbp-suspension-triage) |
| 3 | PDF Bank Statement Converter | https://maplineops-statement-converter.pages.dev/ | $19 Pro Toolkit | [pdf-statement-converter](https://github.com/bkeiffer/pdf-statement-converter) |
| 4 | AIA-Style Progress Billing Calculator | https://maplineops-progress-billing.pages.dev/ | $29 Pro Pack | [progress-billing-calculator](https://github.com/bkeiffer/progress-billing-calculator) |
| 5 | Resale & Exemption Certificate Tracker | https://maplineops-resale-tracker.pages.dev/ | $29 Pro Pack | [resale-certificate-tracker](https://github.com/bkeiffer/resale-certificate-tracker) |
| 6 | Parcel Shipping & DIM-Weight Auditor | https://maplineops-parcel-auditor.pages.dev/ | $29 Recovery Pack | [parcel-dim-auditor](https://github.com/bkeiffer/parcel-dim-auditor) |
| 7 | Packaging EPR & PPWR Calculator | https://maplineops-epr-rollup.pages.dev/ | $39 Reporting Pack | [packaging-epr-rollup](https://github.com/bkeiffer/packaging-epr-rollup) |
| 8 | STR Occupancy Tax Split Reconciler | https://maplineops-str-tax.pages.dev/ | $29 Pro Pack | [str-occupancy-tax-reconciler](https://github.com/bkeiffer/str-occupancy-tax-reconciler) |
| 9 | Funeral Home GPL & Case Builder | https://maplineops-gpl-builder.pages.dev/ | $39 Pro Pack | [funeral-gpl-builder](https://github.com/bkeiffer/funeral-gpl-builder) |
| 10 | Amazon FBA Reimbursement CSV Auditor | https://maplineops-fba-auditor.pages.dev/ | $29 Recovery Pack | [fba-reimbursement-auditor](https://github.com/bkeiffer/fba-reimbursement-auditor) |
| 11 | CRE CAM Reconciliation Calculator | https://maplineops-cam-calc.pages.dev/ | $39 Pro Pack | [cre-cam-calculator](https://github.com/bkeiffer/cre-cam-calculator) |
| 12 | Sales Tax Economic Nexus CSV Analyzer | https://maplineops-nexus-analyzer.pages.dev/ | $29 Audit Pro Pack | [economic-nexus-analyzer](https://github.com/bkeiffer/economic-nexus-analyzer) |
| 13 | IFTA Quarterly Fuel Tax & Mileage Audit Checker | https://maplineops-ifta-checker.pages.dev/ | $29 Audit & Filing Prep Pro Pack | [ifta-fuel-tax-checker](https://github.com/bkeiffer/ifta-fuel-tax-checker) |
| 14 | Subcontractor COI & Insurance Compliance Tracker | https://maplineops-coi-tracker.pages.dev/ | $29 Compliance Operations Pro Pack | [subcontractor-coi-tracker](https://github.com/bkeiffer/subcontractor-coi-tracker) |
| 15 | IEEPA & CAPE Tariff Refund CSV Auditor | https://maplineops-tariff-auditor.pages.dev/ | $49 Tariff Refund Pro Pack | [ieepa-tariff-refund-auditor](https://github.com/bkeiffer/ieepa-tariff-refund-auditor) |
| 16 | UNFI & KeHE CPG Deduction Auditor | https://maplineops-cpg-deductions.pages.dev/ | $29 Deduction Recovery Pro Pack | [unfi-kehe-deduction-auditor](https://github.com/bkeiffer/unfi-kehe-deduction-auditor) |
| 17 | 12-State Construction Lien Waiver & Draw Auditor | https://maplineops-lien-waivers.pages.dev/ | $29 Lien Waiver & Draw Pro Pack | [construction-lien-waiver-tracker](https://github.com/bkeiffer/construction-lien-waiver-tracker) |

## Featured bundle

The home page carries a featured card for the [$99 Complete Operations & Finance Bundle](https://whop.com/checkout/ch_BAPAhcBV4YWCMTM/): six Pro Packs (Resale Certificate, Parcel DIM Recovery, Packaging EPR, STR Occupancy Tax, Statement Converter, Progress Billing) worth $174 combined, a $75 saving.

## Features

- Editorial "field catalog" layout in the Modern Precision style: warm paper background, Fraunces headings, Plus Jakarta Sans body, JetBrains Mono labels.
- Category filters that work with mouse and keyboard (arrow keys, Home, End), announce the result to screen readers, and support shareable `?category=` links. Without JavaScript, all 17 tools are shown.
- Standalone `/privacy/` and `/terms/` pages in plain English.
- `robots.txt` and `sitemap.xml`.
- WCAG 2.1 AA: checked with axe-core at 1440, 1280, 768, 390, 360, and 320 px widths.

## Files

```
index.html          Hub home page
privacy/index.html  Privacy policy
terms/index.html    Terms of use
assets/hub.css      Styles
assets/hub.js       Category filters (progressive enhancement)
robots.txt
sitemap.xml
LICENSE             MIT
```

## Privacy

The hub collects no files or form data. Page views use cookieless Cloudflare Web Analytics, and fonts load from Google Fonts, as disclosed in the footer and privacy policy.

## License

[MIT](LICENSE) © 2026 Branden Keiffer / Mapline Ops
