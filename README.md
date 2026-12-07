# Australian Tax Calculator

A web application for estimating Australian resident income tax and take-home pay across different financial years and pay frequencies.

[Open the calculator](https://tax-calculator-lyart.vercel.app/)

## Architecture

The Vue interface collects pay details and validates inputs. A separate calculation module converts pay to annual income, applies the selected year's tax and levy rules and calculates an employer superannuation estimate. Results are presented in multiple pay frequencies.

```mermaid
flowchart TD
    I[Income and financial year] --> V[Input validation]
    V --> A[Annualised income]
    A --> T[Tax and levy calculation]
    A --> S[Superannuation estimate]
    T --> N[Estimated take-home pay]
    N --> R[Results by pay frequency]
    S --> R
```

## Main features

- Financial-year selection and marginal tax calculations.
- Annual, monthly, fortnightly and weekly pay breakdowns.
- Estimated employer superannuation.
- Separately maintained calculation rules and validation tests.

## Project structure

| Directory | Responsibility |
| --- | --- |
| `src/pages/` | Calculator, results and help pages |
| `src/components/` | Input forms and result presentation |
| `src/data/` | Tax rates and calculation logic |
| `src/router.js` | Page navigation |
| `tests/` | Calculation and input validation tests |

**Technology:** Vue 3, JavaScript, Vite, Tailwind CSS and Chart.js.

## Getting started

```bash
npm ci
npm run dev
node --test tests/taxRates.test.js
npm run build
```

The calculator provides educational estimates, not tax advice. It does not cover every individual tax situation. Refer to the [Australian Taxation Office](https://www.ato.gov.au/) for official rules.
