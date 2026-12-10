# Loan EMI Calculator

React + TypeScript + Vite + Tailwind CSS + Lucide icons. Enter loan amount, annual interest rate and tenure (months) to get the monthly EMI, total interest and total payable.

```
npm install
npm run dev     # open the printed URL
npm run check   # asserts on the EMI math + validation
npm run build   # type-check + production build
```

- Formula: `EMI = P·r·(1+r)^n / ((1+r)^n − 1)`, `r = rate / 12 / 100`; 0% rate falls back to `P / n`.
- Validation (shown inline, results hidden until valid): amount 1–1e9, rate 0–100, tenure whole months 1–600.
- Math lives in `src/emi.ts`; UI in `src/EmiCalculator.tsx` (drop-in default export).
