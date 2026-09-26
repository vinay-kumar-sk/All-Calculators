import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-foreground" aria-label="ToolBox home">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="size-8 shrink-0"
      >
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path
          d="M10 18.2h12v6.3H10zm2.4-4.6h2.2V16h5.2v-2.4h2.2v4.2H12.4z"
          className="fill-primary-foreground"
        />
      </svg>
      {compact ? null : (
        <span className="font-display text-xl font-medium tracking-tight">ToolBox</span>
      )}
    </Link>
  );
}
