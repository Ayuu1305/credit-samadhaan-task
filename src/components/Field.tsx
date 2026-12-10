import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  step?: string;
  /** Short text pinned inside the input's left edge, e.g. a currency symbol. */
  prefix?: string;
  /** Short text pinned inside the input's right edge, e.g. "%". */
  suffix?: string;
  /** Control rendered beside the input, e.g. a unit toggle. */
  trailing?: ReactNode;
}

export default function Field({
  id, label, value, onChange, hint, error, step = "any", prefix, suffix, trailing,
}: FieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          {prefix && (
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-ink-subtle">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min="0"
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={`h-11 w-full rounded-md border bg-app text-sm text-ink outline-none transition [appearance:textfield] hover:border-brand-mid focus:border-brand focus:ring-4 focus:ring-brand/10 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
              error ? "border-tone-red-fg" : "border-line-input"
            } ${prefix ? "pl-8" : "pl-3.5"} ${suffix ? "pr-9" : "pr-3.5"}`}
          />
          {suffix && (
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm text-ink-subtle">
              {suffix}
            </span>
          )}
        </div>
        {trailing}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-tone-red-fg">
          <AlertCircle size={13} className="shrink-0" /> {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
