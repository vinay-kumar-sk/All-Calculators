import { createFileRoute } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { TOOLS } from "@/lib/tools";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/tools/")({
  component: AllToolsPage,
  head: () =>
    seo({
      title: "All Tools",
      description: "Browse every Vinphoenix calculator and utility. Search by name, category or keyword.",
      path: "/tools",
    }),
});

function AllToolsPage() {
  return (
    <ToolsGrid
      title="All tools"
      description="Every calculator and utility in Vinphoenix, in one list. Search or filter by category."
      tools={TOOLS}
      showSearch
      showFilters
    />
  );
}
