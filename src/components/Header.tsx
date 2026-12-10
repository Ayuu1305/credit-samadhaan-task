import { Landmark } from "lucide-react";

const LINKS = [
  { label: "Calculator", href: "#calculator" },
  { label: "Breakdown", href: "#results" },
];

export default function Header() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-brand text-white">
            <Landmark size={15} />
          </span>
          <span className="text-sm font-bold text-ink">
            EMI<span className="text-brand-text">Calc</span>
          </span>
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden h-8 items-center rounded-sm px-3 text-xs font-medium text-ink-nav transition hover:bg-hover hover:text-ink md:flex"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
