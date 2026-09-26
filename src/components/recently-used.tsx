import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getRecent } from "@/lib/storage";
import { getTool } from "@/lib/tools";

export function RecentlyUsed() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(getRecent());
  }, []);

  const tools = ids.map((id) => getTool(id)).filter((t) => Boolean(t));
  if (tools.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="font-display text-2xl font-medium tracking-tight">Recently used</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => {
          const Icon = t!.icon;
          return (
            <li key={t!.id}>
              <Link
                to={t!.route}
                className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-border)]"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-result text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="font-medium">{t!.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
