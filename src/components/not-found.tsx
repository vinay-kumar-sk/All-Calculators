import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">404</p>
      <h1 className="mt-2 font-display text-4xl font-medium tracking-tight">Tool not found</h1>
      <p className="mt-3 text-muted-foreground">
        That page is not in ToolBox. Search from the home page or browse the full catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Back to ToolBox
        </Link>
        <Link
          to="/tools"
          className="inline-flex h-11 min-h-11 items-center rounded-md border border-border bg-card px-4 text-sm font-medium"
        >
          Browse all tools
        </Link>
      </div>
    </div>
  );
}
