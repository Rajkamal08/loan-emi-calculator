# Loan EMI Calculator

A small, frontend-only loan EMI (Equated Monthly Instalment) calculator built with React and Vite. Built as a technical assignment for Credit Samadhaan.

## Overview

This calculator lets users enter a loan amount, annual interest rate, and tenure in years, then computes the monthly EMI, total interest payable, and total payment. It includes client-side validation, Indian currency formatting (₹), and a principal-vs-interest breakdown.

## Features

- Inputs for loan amount (₹), annual interest rate (%), and tenure (years)
- Client-side validation with field-specific error messages
- EMI calculation using the standard reducing-balance formula
- Zero-interest loan support
- Monthly EMI, total interest, and total payment output
- Principal vs Interest visual breakdown
- Indian currency formatting (₹ with Indian number grouping)
- Reset functionality to restore default values
- Responsive layout for mobile, tablet, and desktop
- Accessible form labels, error announcements, and keyboard navigation

## Technology Stack

- React 18 (functional components + hooks)
- Vite 5 (build tool and dev server)
- Plain CSS (no UI framework or component library)
- JavaScript (ES modules)
- Node.js built-in `assert` for lightweight testing (no testing dependency)

## Project Structure

```
loan-emi-calculator/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── global.css
    │   └── calculator.css
    ├── components/
    │   ├── ErrorBoundary.jsx
    │   ├── Header.jsx
    │   ├── LoanForm.jsx
    │   └── EmiSummary.jsx
    └── utils/
        ├── emiCalculator.js
        └── validation.js
```

### Key files

- `src/utils/emiCalculator.js` — Pure calculation logic (EMI formula, zero-interest handling)
- `src/utils/validation.js` — Field-specific validation rules
- `src/components/LoanForm.jsx` — Controlled form inputs with validation errors
- `src/components/EmiSummary.jsx` — Results display and principal/interest breakdown
- `src/components/ErrorBoundary.jsx` — React error boundary with friendly fallback UI
- `src/App.jsx` — State management and component wiring

## EMI Formula

The calculator uses the standard reducing-balance EMI formula:

```
EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
```

Where:

| Variable | Meaning |
|----------|---------|
| P | Principal loan amount |
| R | Monthly interest rate (annual rate ÷ 12 ÷ 100) |
| N | Total number of monthly instalments (tenure in years × 12) |

For zero-interest loans, EMI is calculated as `P / N` to avoid division by zero.

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd loan-emi-calculator

# Install dependencies
npm install
```

## How to Run

### Development server

```bash
npm run dev
```

The app will start on `http://localhost:5173` (or the next available port).

### Production build

```bash
npm run build
```

The production-ready output will be in the `dist/` folder.

### Preview production build

```bash
npm run preview
```

### Testing

```bash
npm test
```

Runs 15 automated tests using Node.js built-in `assert` (no testing dependency added). Tests cover normal EMI calculation, zero-interest loans, invalid inputs (negative rate, rate > 100%, zero/negative principal, zero/negative/fractional tenure, tenure > 30 years), extremely small interest rates, non-finite inputs, result structure consistency, maximum allowed values, and consistency between the UI validation and calculation engine.

## Input Validation & Edge-Case Handling

| Field | Rules |
|-------|-------|
| Loan amount | Required, positive number, max ₹10 crore |
| Interest rate | Required, 0–100%, zero allowed |
| Tenure | Required, positive whole number of years, max 30 years |

Edge cases handled:

- Empty fields → field-specific error messages
- Zero or negative loan amount → validation error
- Zero interest rate → calculated as simple division
- 100% interest rate → handled without errors
- Decimal interest rates → supported
- Zero or negative tenure → validation error
- Maximum loan amount (₹10 crore) → accepted
- Maximum tenure (30 years) → accepted
- Very small valid loan amounts → calculated correctly

No `eval()`, `dangerouslySetInnerHTML`, or dynamic code execution is used. No user input is inserted directly into HTML. No sensitive data is stored.

## Screenshot

_Placeholder — add a screenshot of the calculator here._

## License

No license specified.