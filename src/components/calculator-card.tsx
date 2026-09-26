import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function CalculatorCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
