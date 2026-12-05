import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 text-foreground"
      aria-label="All Calculators home"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="size-8 shrink-0"
      >
        <rect width="32" height="32" rx="8" className="fill-primary" />

        {/* Calculator body */}
        <rect
          x="9"
          y="6.5"
          width="14"
          height="19"
          rx="2.5"
          className="fill-primary-foreground"
        />

        {/* Calculator screen */}
        <rect
          x="11.5"
          y="9"
          width="9"
          height="4"
          rx="1"
          className="fill-primary"
        />

        {/* Calculator buttons */}
        <circle cx="12.5" cy="16.5" r="1.2" className="fill-primary" />
        <circle cx="16" cy="16.5" r="1.2" className="fill-primary" />
        <circle cx="19.5" cy="16.5" r="1.2" className="fill-primary" />

        <circle cx="12.5" cy="20.5" r="1.2" className="fill-primary" />
        <circle cx="16" cy="20.5" r="1.2" className="fill-primary" />

        <rect
          x="18.3"
          y="19.3"
          width="2.4"
          height="2.4"
          rx="0.6"
          className="fill-primary"
        />
      </svg>

      {compact ? null : (
        <span className="font-display text-xl font-medium tracking-tight">
          All Calculators
        </span>
      )}
    </Link>
  );
}