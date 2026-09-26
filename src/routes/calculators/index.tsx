import { createFileRoute } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { toolsByCategory } from "@/lib/tools";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/")({
  component: Page,
  head: () =>
    seo({
      title: "Calculators",
      description: "Financial, educational, health, everyday and business calculators.",
      path: "/calculators",
    }),
});

function Page() {
  return (
    <ToolsGrid
      title="Calculators"
      description="Financial, educational, health, everyday and business calculators."
      tools={toolsByCategory("calculators")}
    />
  );
}
