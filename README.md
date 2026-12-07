# Australian Tax Calculator

A Vue-based personal finance demonstration for estimating Australian income tax and take-home pay across pay frequencies.

**Live demo:** [Open application](https://tax-calculator-lyart.vercel.app/)

## System architecture and business flow

```mermaid
flowchart LR
 A[Income and financial year] --> B[Input validation]
 B --> C[Annualize gross pay]
 C --> D[Marginal tax brackets]
 D --> E[Optional standard Medicare levy]
 E --> F[Take-home estimate]
 C --> G[Super guarantee estimate]
 F --> H[Results and presentation]
 G --> H
```

## Features and calculation rules

| Area | Implementation |
|---|---|
| Navigation | Vue Router: home, calculator, result and help |
| Income conversion | Yearly, monthly, fortnightly, weekly, daily and hourly inputs |
| Tax | Progressive resident marginal brackets; only income within each bracket is taxed at that rate |
| Superannuation | Year-specific guarantee rates in the calculation module |
| Medicare | Optional standard 2% estimate in the current calculator UI, without reductions or exemptions |
| Advanced logic | Separate module for resident/foreign/working-holiday status, offsets, loan repayments and levy estimates; do not assume every option is wired into the current UI |

The current UI explicitly excludes deductions, offsets, HELP and surcharge calculations. The rate tables include 2018–2019 through 2026–2027. Source references are recorded in the code; verify each year against the [ATO](https://www.ato.gov.au/) before relying on any estimate. This is an educational tool, not a tax return, payroll engine or professional tax advice.

## Core source responsibilities

| File | Responsibility |
|---|---|
| `src/main.js`, `src/App.vue` | Mount the Vue application and shared layout |
| `src/router.js` | Route configuration and numeric result parameter conversion |
| `src/pages/TaxCalculator.vue` | Inputs, validation and reactive estimate display |
| `src/data/taxRates.js` | Rate tables, progressive tax and pay-period conversion |
| `src/data/advancedTax.js` | Additional tax scenarios, thresholds and official source links |
| `src/components/` | Form, results, chart, recommendations, sharing, contact and modal presentation |
| `tests/taxRates.test.js` | Bracket boundaries, annualization, invalid input and super-rate checks |
| `.github/workflows/tax-ci.yml` | Install, run Node tests and Vite build |

## Setup and verification

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
node --test tests/taxRates.test.js
npm run build
npm run preview
```

Vercel uses the Vite build output (`dist`). Validate the home, calculator, help and direct-link routes; compare bracket boundaries and representative estimates against official examples. The existing production deployment predates the refreshed main source; a new build was blocked by the Vercel free deployment quota on 7 December 2026. Do not treat the current live site as proof that the new calculations are deployed. Never commit real environment files or credentials. A tracked environment file was detected by name and should be reviewed privately and removed/rotated if it contains secrets.

## Repository file index

The following index is generated from the tracked source tree on `main`. Configuration containing potential secrets is intentionally omitted; file paths are not proof that a feature is active.

<details>
<summary>Expand complete active file list (35 files)</summary>

- [`.eslintrc.js`](.eslintrc.js)
- [`.github/workflows/tax-ci.yml`](.github/workflows/tax-ci.yml)
- [`.gitignore`](.gitignore)
- [`.prettierrc.json`](.prettierrc.json)
- [`README.md`](README.md)
- [`index.html`](index.html)
- [`package-lock.json`](package-lock.json)
- [`package.json`](package.json)
- [`postcss.config.js`](postcss.config.js)
- [`public/favicon.ico`](public/favicon.ico)
- [`src/App.vue`](src/App.vue)
- [`src/assets/logo.svg`](src/assets/logo.svg)
- [`src/assets/main.css`](src/assets/main.css)
- [`src/components/AppFooter.vue`](src/components/AppFooter.vue)
- [`src/components/AppHeader.vue`](src/components/AppHeader.vue)
- [`src/components/BarChart.vue`](src/components/BarChart.vue)
- [`src/components/CalculatorForm.vue`](src/components/CalculatorForm.vue)
- [`src/components/ContactForm.vue`](src/components/ContactForm.vue)
- [`src/components/ErrorModal.vue`](src/components/ErrorModal.vue)
- [`src/components/FAQSection.vue`](src/components/FAQSection.vue)
- [`src/components/ResultDisplay.vue`](src/components/ResultDisplay.vue)
- [`src/components/ShareModal.vue`](src/components/ShareModal.vue)
- [`src/components/SuccessModal.vue`](src/components/SuccessModal.vue)
- [`src/components/TaxRecommendation.vue`](src/components/TaxRecommendation.vue)
- [`src/data/advancedTax.js`](src/data/advancedTax.js)
- [`src/data/taxRates.js`](src/data/taxRates.js)
- [`src/main.js`](src/main.js)
- [`src/pages/ContactPage.vue`](src/pages/ContactPage.vue)
- [`src/pages/HomePage.vue`](src/pages/HomePage.vue)
- [`src/pages/ResultPage.vue`](src/pages/ResultPage.vue)
- [`src/pages/TaxCalculator.vue`](src/pages/TaxCalculator.vue)
- [`src/router.js`](src/router.js)
- [`tailwind.config.js`](tailwind.config.js)
- [`tests/taxRates.test.js`](tests/taxRates.test.js)
- [`vite.config.js`](vite.config.js)

</details>

## Pay scenario assistant (proposed)

The local assistant accepts a constrained English pay request, extracts amount, pay period and super basis, calls the existing tax rules and displays assumptions. Users explicitly apply the preview to the manual calculator. It uses no LLM, key or remote service; broader AI interpretation remains future work. See [payAssistant.js](src/data/payAssistant.js) and the existing unit test suite. Inclusive-super packages above A$180,000 are intentionally unsupported.
