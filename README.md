# Australian Tax Calculator

A simple web app for understanding Australian income tax and estimating take-home pay. Enter an income, choose a financial year and pay frequency, and see how the estimate is broken down.

[Open the calculator](https://tax-calculator-lyart.vercel.app/)

## How it works

The Vue interface collects the user's pay details. A separate calculation module converts the amount into annual income, applies the selected year's resident marginal tax brackets and estimates employer superannuation. Results are then displayed across annual, monthly, fortnightly and weekly pay periods.

```mermaid
flowchart LR
    Q[Simple pay question] --> A[Pay details]
    A --> B[Input validation]
    B --> C[Annual income]
    C --> D[Tax and levy rules]
    C --> E[Super estimate]
    D --> F[Take-home pay]
    E --> G[Results]
    F --> G
```

The pay assistant also accepts simple requests such as `100k per year including super`. It interprets a limited set of English phrases locally and passes the values to the same calculation rules. It does not use a language model or send income details to an external service.

## Project structure

| Folder | What it does |
| --- | --- |
| `src/pages/` | Home, calculator, results and help |
| `src/components/` | Forms and result presentation |
| `src/data/` | Tax rates, pay conversion and calculation rules |
| `src/router.js` | Page navigation |
| `tests/` | Calculation and input validation tests |

The calculation logic is kept separate from the interface so that tax rules can be maintained and tested independently.

**Built with:** Vue 3, Vite and Tailwind CSS.

## Run locally

```bash
npm ci
npm run dev
node --test tests/taxRates.test.js
npm run build
```

This is an educational estimate, not tax advice. The current calculator does not cover every tax situation, and the live version may use older rules. Check the [ATO](https://www.ato.gov.au/) for official rates and eligibility.
