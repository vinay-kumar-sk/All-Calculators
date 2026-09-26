import { createFileRoute, Link } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { getTool } from "@/lib/tools";
import { useFavorites } from "@/hooks/use-favorites";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/favorites")({
  component: Page,
  head: () =>
    seo({
      title: "Favorites",
      description: "The ToolBox utilities you have saved on this device.",
      path: "/favorites",
    }),
});

function Page() {
  const { ids } = useFavorites();
  const tools = ids.map((id) => getTool(id)).filter((t) => Boolean(t));

  if (tools.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-4xl font-medium tracking-tight">Favorites</h1>
        <p className="mt-3 text-muted-foreground">
          You have not saved any tools yet. Open a tool and tap the heart, or browse the catalogue.
        </p>
        <Link
          to="/tools"
          className="mt-8 inline-flex h-11 min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Browse all tools
        </Link>
      </div>
    );
  }

  return (
    <ToolsGrid
      title="Favorites"
      description="Saved on this device. Clearing site data will remove this list."
      tools={tools as NonNullable<(typeof tools)[number]>[]}
      showSearch={false}
    />
  );
}
