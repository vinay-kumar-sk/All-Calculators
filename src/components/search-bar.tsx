import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { searchTools, type Tool } from "@/lib/tools";
import { cn } from "@/lib/utils";

export function SearchBar({
  size = "md",
  autoFocus = false,
  onPick,
}: {
  size?: "md" | "lg";
  autoFocus?: boolean;
  onPick?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => (query.trim() ? searchTools(query).slice(0, 8) : []), [query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function go(tool: Tool) {
    setOpen(false);
    setQuery("");
    onPick?.();
    void navigate({ to: tool.route });
  }

  return (
    <div ref={wrapRef} className="relative w-full">
      <label htmlFor={`${listId}-search`} className="sr-only">
        Search for a tool
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id={`${listId}-search`}
        value={query}
        autoFocus={autoFocus}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (!open) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (e.key === "Enter" && results[active]) {
            e.preventDefault();
            go(results[active]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        placeholder="Search calculators, converters, text tools, file tools..."
        autoComplete="off"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls={listId}
        className={cn(
          "w-full rounded-xl border border-border bg-card pl-12 pr-4 text-foreground shadow-[var(--shadow-border)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          size === "lg" ? "h-14 text-base sm:h-16 sm:text-lg" : "h-12 text-base",
        )}
      />
      {open && query.trim() ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-2 max-h-80 w-full overflow-auto rounded-xl bg-card p-2 shadow-[var(--shadow-border)]"
        >
          {results.length === 0 ? (
            <li className="px-3 py-3 text-sm text-muted-foreground">No tools match that search.</li>
          ) : (
            results.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <li key={tool.id} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(tool)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left",
                      i === active ? "bg-muted" : "hover:bg-muted",
                    )}
                  >
                    <Icon className="size-4 text-primary" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block font-medium">{tool.name}</span>
                      <span className="block text-sm text-muted-foreground line-clamp-1">
                        {tool.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
}
