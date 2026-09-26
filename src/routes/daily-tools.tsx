import { createFileRoute } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { toolsByCategory } from "@/lib/tools";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/daily-tools")({
  component: Page,
  head: () =>
    seo({
      title: "Daily Tools",
      description: "Date, time and general utility tools.",
      path: "/daily-tools",
    }),
});

function Page() {
  return (
    <ToolsGrid
      title="Daily tools"
      description="Date, time and general utility tools for planning and everyday life."
      tools={toolsByCategory("daily")}
    />
  );
}
