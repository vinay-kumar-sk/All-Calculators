import { Link } from "@tanstack/react-router";
import type { Tool } from "@/lib/tools";

export function RelatedTools({ tools }: { tools: Tool[] }) {
  if (tools.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-medium tracking-tight">Related tools</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => {
          const Icon = t.icon;
          return (
            <li key={t.id}>
              <Link
                to={t.route}
                className="flex items-center gap-3 rounded-lg bg-card px-4 py-3 shadow-[var(--shadow-border)]"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-result text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-muted-foreground line-clamp-1">
                    {t.description}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
