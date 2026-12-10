import { useState, type FormEvent } from "react";
import { RotateCcw } from "lucide-react";
import Card from "./components/Card";
import Field from "./components/Field";
import Header from "./components/Header";
import ResultsPanel, { type EmiResult } from "./components/ResultsPanel";
import SegmentedControl from "./components/SegmentedControl";
import { calcEmi, validate, type LoanInput } from "./emi.ts";

type TenureUnit = "months" | "years";

const UNITS = [
  { value: "months", label: "Months" },
  { value: "years", label: "Years" },
] as const;

const DEFAULTS = { amount: "500000", rate: "8.5", tenure: "5" };

function toLoan(v: typeof DEFAULTS, unit: TenureUnit): LoanInput {
  const tenure = Number(v.tenure);
  return {
    amount: parseFloat(v.amount),
    rate: parseFloat(v.rate),
    months: unit === "years" ? Math.round(tenure * 12 * 1e6) / 1e6 : tenure,
  };
}

function compute(loan: LoanInput): EmiResult {
  return { principal: loan.amount, months: loan.months, ...calcEmi(loan.amount, loan.rate, loan.months) };
}

export default function EmiCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const [unit, setUnit] = useState<TenureUnit>("years");
  const loan = toLoan(v, unit);
  const errors = validate(loan);
  const isValid = Object.keys(errors).length === 0;
  const [result, setResult] = useState<EmiResult | null>(() => compute(toLoan(DEFAULTS, "years")));

  const tenureError =
    errors.months && (unit === "years" ? "Enter 1 to 50 years, in whole months (e.g. 2.5)" : errors.months);

  const set = (key: keyof typeof DEFAULTS) => (value: string) => setV({ ...v, [key]: value });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isValid) setResult(compute(loan));
  };

  const onReset = () => {
    setV(DEFAULTS);
    setUnit("years");
    setResult(compute(toLoan(DEFAULTS, "years")));
  };

  return (
    <div className="min-h-screen bg-app">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
        <section className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Calculate Your Loan EMI</h1>
          <p className="mt-2 text-sm text-ink-muted md:text-base">
            Plan your repayments with confidence. Enter the loan amount, interest rate and tenure to see your
            monthly instalment and the total cost of the loan.
          </p>
        </section>

        <div className="mt-8 grid items-start gap-6 xl:grid-cols-[2fr_3fr]">
          <Card id="calculator">
            <h2 className="text-base font-bold text-ink">Loan details</h2>
            <form onSubmit={onSubmit} noValidate className="mt-5 space-y-5">
              <Field
                id="amount" label="Loan amount" prefix="₹" value={v.amount} onChange={set("amount")}
                hint="Principal you plan to borrow" error={errors.amount}
              />
              <Field
                id="rate" label="Annual interest rate" suffix="%" value={v.rate} onChange={set("rate")}
                hint="Fixed rate per year, e.g. 8.5" error={errors.rate}
              />
              <Field
                id="tenure" label="Loan tenure" value={v.tenure} onChange={set("tenure")}
                step={unit === "years" ? "any" : "1"}
                hint={unit === "years" ? "Up to 50 years" : "Up to 600 months"}
                error={tenureError}
                trailing={<SegmentedControl label="Tenure unit" value={unit} options={UNITS} onChange={setUnit} />}
              />
              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  disabled={!isValid}
                  className="h-11 flex-1 rounded-md bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-hover active:bg-brand-active disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Calculate EMI
                </button>
                <button
                  type="button"
                  onClick={onReset}
                  className="flex h-11 items-center gap-2 rounded-md border border-line-input bg-surface px-4 text-sm font-semibold text-ink-nav transition hover:bg-hover"
                >
                  <RotateCcw size={14} /> Reset
                </button>
              </div>
            </form>
          </Card>

          <ResultsPanel result={result} />
        </div>
      </main>
    </div>
  );
}
