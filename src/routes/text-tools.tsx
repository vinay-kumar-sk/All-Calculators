import { createFileRoute } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { toolsByCategory } from "@/lib/tools";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/text-tools")({
  component: Page,
  head: () =>
    seo({
      title: "Text Calculator Tools",
      description: "Word counting and text analysis tools that run in your browser.",
      path: "/text- Calculator tools",
    }),
});

function Page() {
  return (
    <ToolsGrid
      title="Text tools"
      description="Word counting and text analysis. Everything stays on your device."
      tools={toolsByCategory("text")}
    />
  );
}
