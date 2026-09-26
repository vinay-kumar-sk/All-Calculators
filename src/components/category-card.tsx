import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { CATEGORIES } from "@/lib/tools";

export function CategoryCard({
  category,
  count,
}: {
  category: (typeof CATEGORIES)[number];
  count: number;
}) {
  return (
    <Link
      to={category.path}
      className="group flex flex-col rounded-xl bg-card p-6 shadow-[var(--shadow-border)] transition-transform duration-150 active:scale-[0.99]"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {count} {count === 1 ? "tool" : "tools"}
      </p>
      <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{category.name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
        Browse
        <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
