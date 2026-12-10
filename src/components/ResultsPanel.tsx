import { Info } from "lucide-react";
import Card from "./Card";

export interface EmiResult {
  principal: number;
  emi: number;
  totalInterest: number;
  months: number;
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-app p-4">
      <dt className="text-xs font-medium text-ink-muted">{label}</dt>
      <dd className="mt-1 text-lg font-semibold tabular-nums text-ink">{value}</dd>
    </div>
  );
}

export default function ResultsPanel({ result }: { result: EmiResult | null }) {
  if (!result) {
    return (
      <Card id="results" className="flex min-h-64 items-center justify-center text-center">
        <p className="max-w-xs text-sm text-ink-muted">
          Enter valid loan details and press <strong className="text-ink">Calculate</strong> to see your EMI.
        </p>
      </Card>
    );
  }

  const total = result.principal + result.totalInterest;
  const interestPct = (result.totalInterest / total) * 100;
  const principalPct = 100 - interestPct;

  return (
    <Card id="results" aria-live="polite">
      <div className="rounded-md bg-brand-tint p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-text">Monthly EMI</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-ink">{inr.format(result.emi)}</p>
        <p className="mt-1 text-xs text-ink-muted">for {result.months} months</p>
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <Stat label="Total interest payable" value={inr.format(result.totalInterest)} />
        <Stat label="Total payment" value={inr.format(total)} />
      </dl>

      <div className="mt-6">
        <h3 className="text-sm font-semibold text-ink">Principal vs interest</h3>
        <div
          role="img"
          aria-label={`Principal ${principalPct.toFixed(1)} percent, interest ${interestPct.toFixed(1)} percent`}
          className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-hover"
        >
          <div className="bg-brand" style={{ width: `${principalPct}%` }} />
          <div className="bg-brand-mid" style={{ width: `${interestPct}%` }} />
        </div>
        <ul className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
          <li className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-ink-muted">
              <span className="size-2 rounded-full bg-brand" /> Principal
            </span>
            <span className="font-medium tabular-nums text-ink">
              {inr.format(result.principal)} · {principalPct.toFixed(1)}%
            </span>
          </li>
          <li className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-ink-muted">
              <span className="size-2 rounded-full bg-brand-mid" /> Interest
            </span>
            <span className="font-medium tabular-nums text-ink">
              {inr.format(result.totalInterest)} · {interestPct.toFixed(1)}%
            </span>
          </li>
        </ul>
      </div>

      <p id="disclaimer" className="mt-6 flex gap-2 border-t border-line pt-4 text-xs text-ink-muted">
        <Info size={14} className="mt-px shrink-0" />
        Estimates only, using a fixed rate and equal monthly instalments. Actual EMI may vary with
        lender fees, processing charges and rounding.
      </p>
    </Card>
  );
}
