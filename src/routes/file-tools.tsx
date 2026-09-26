import { createFileRoute } from "@tanstack/react-router";
import { ToolsGrid } from "@/components/tools-grid";
import { toolsByCategory } from "@/lib/tools";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/file-tools")({
  component: Page,
  head: () =>
    seo({
      title: "File Tools",
      description: "File size utilities processed locally in your browser.",
      path: "/file-tools",
    }),
});

function Page() {
  return (
    <ToolsGrid
      title="File tools"
      description="Inspect files on your device. Nothing is uploaded to ToolBox."
      tools={toolsByCategory("file")}
    />
  );
}
