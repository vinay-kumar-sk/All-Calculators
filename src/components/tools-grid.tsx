import { useMemo, useState, type ReactNode } from "react";
import { ToolCard } from "@/components/tool-card";
import { CATEGORIES, searchTools, type CategoryId, type Tool } from "@/lib/tools";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export function ToolsGrid({
  title,
  description,
  tools,
  showSearch = true,
  showFilters = false,
}: {
  title: string;
  description: string;
  tools: Tool[];
  showSearch?: boolean;
  showFilters?: boolean;
}) {
  const { has, toggle } = useFavorites();
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");

  const visible = useMemo(() => {
    let list = tools;
    if (filter !== "all") list = list.filter((t) => t.category === filter);
    if (q.trim()) {
      const found = new Set(searchTools(q).map((t) => t.id));
      list = list.filter((t) => found.has(t.id));
    }
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [tools, filter, q]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-4xl font-medium tracking-tight">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
      {showSearch ? (
        <div className="mt-8 max-w-xl">
          <label className="sr-only" htmlFor="tools-filter-search">
            Filter tools
          </label>
          <input
            id="tools-filter-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search this list..."
            className="h-12 w-full rounded-xl border border-border bg-card px-4 text-base shadow-[var(--shadow-border)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      ) : null}
      {showFilters ? (
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Category filters">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            All
          </FilterChip>
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.id}
              active={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.name}
            </FilterChip>
          ))}
        </div>
      ) : null}
      {visible.length === 0 ? (
        <p className="mt-10 text-muted-foreground">No tools match those filters.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              favorited={has(tool.id)}
              onToggleFavorite={toggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-11 min-h-11 items-center rounded-full px-4 text-sm font-medium",
        active ? "bg-primary text-primary-foreground" : "bg-card text-foreground shadow-[var(--shadow-border)]",
      )}
    >
      {children}
    </button>
  );
}
