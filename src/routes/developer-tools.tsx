import { createFileRoute } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { toolsByCategory } from "@/lib/tools";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/developer-tools")({
  component: Page,
  head: () =>
    seo({
      title: "Developer Tools",
      description: "Developer utilities including a full scientific calculator.",
      path: "/developer-tools",
    }),
});

function Page() {
  return (
    <ToolsGrid
      title="Developer tools"
      description="Precise math and developer utilities. No account required."
      tools={toolsByCategory("developer")}
    />
  );
}
