import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Tool } from "@/lib/tools";
import { getCategory } from "@/lib/tools";
import { FavoriteButton } from "@/components/favorite-button";
import { cn } from "@/lib/utils";

export function ToolCard({
  tool,
  favorited,
  onToggleFavorite,
}: {
  tool: Tool;
  favorited: boolean;
  onToggleFavorite: (id: string) => void;
}) {
  const Icon = tool.icon;
  const category = getCategory(tool.category);
  return (
    <article className="flex h-full flex-col rounded-xl bg-card p-5 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover,var(--shadow-border))]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-11 items-center justify-center rounded-lg bg-result text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <FavoriteButton
          active={favorited}
          onToggle={() => onToggleFavorite(tool.id)}
          name={tool.name}
        />
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{tool.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tool.description}</p>
      <div className="mt-auto flex items-center justify-between pt-5">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {category?.name}
        </span>
        <Link
          to={tool.route}
          className={cn(
            "inline-flex h-11 min-h-11 items-center gap-1 rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.96]",
          )}
        >
          Open tool
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
