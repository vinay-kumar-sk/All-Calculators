import type { ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

export function ResultCard({
  title = "Your result",
  primary,
  details,
  copyText,
  children,
}: {
  title?: string;
  primary: string;
  details?: { label: string; value: string }[];
  copyText?: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-live="polite"
      className="rounded-xl bg-result p-6 text-result-fg shadow-[var(--shadow-border)] sm:p-8"
    >
      <p className="text-sm font-medium text-result-muted">{title}</p>
      <p className="mt-2 font-display text-3xl font-medium tracking-tight tabular-nums sm:text-4xl">
        {primary}
      </p>
      {details && details.length > 0 ? (
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.label} className="rounded-lg bg-card/40 px-4 py-3">
              <dt className="text-sm text-result-muted">{d.label}</dt>
              <dd className="mt-1 text-base font-medium tabular-nums">{d.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {children}
      {copyText ? (
        <div className="mt-6">
          <CopyButton text={copyText} />
        </div>
      ) : null}
    </section>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-lg border border-destructive/30 bg-card px-4 py-3 text-sm text-destructive",
      )}
    >
      {message}
    </div>
  );
}
