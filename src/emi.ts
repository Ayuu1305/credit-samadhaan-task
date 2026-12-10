// Pure EMI math + validation. Tenure is in months, rate is annual %.
export interface LoanInput {
  amount: number;
  rate: number;
  months: number;
}

export function calcEmi(principal: number, annualRate: number, months: number) {
  const r = annualRate / 12 / 100;
  const emi = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  return { emi, totalInterest: emi * months - principal };
}

export function validate({ amount, rate, months }: LoanInput): Partial<Record<keyof LoanInput, string>> {
  const e: Partial<Record<keyof LoanInput, string>> = {};
  if (!(amount > 0 && amount <= 1e9)) e.amount = "Enter an amount between 1 and 1,000,000,000";
  if (!(rate >= 0 && rate <= 100)) e.rate = "Enter a rate between 0 and 100";
  if (!(Number.isInteger(months) && months >= 1 && months <= 600)) e.months = "Enter whole months, 1 to 600";
  return e;
}
