import type { HTMLAttributes } from "react";

export default function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-md border border-line bg-surface p-5 shadow-sm sm:p-6 ${className}`.trim()}
      {...props}
    />
  );
}
