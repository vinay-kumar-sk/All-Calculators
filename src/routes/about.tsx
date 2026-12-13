
import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  component: Page,
  head: () =>
    seo({
      title: "About",
      description: "Calculators is a collection of simple online utilities designed to make everyday calculations and tasks easier.",
      path: "/about",
    }),
});

function Page() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-medium tracking-tight">
        About Calculators
      </h1>

      <p className="mt-5 text-muted-foreground">
        Calculators is a collection of simple online utilities designed to make everyday calculations and
        tasks easier. Open a tool, enter values, and get a result immediately — no account required.
      </p>

      <p className="mt-6">
        <strong className="text-foreground">Developer:</strong>{" "}
        <span className="text-muted-foreground">Vinphoenix</span>
      </p>

      <h2 className="mt-10 text-xl font-semibold">What we care about</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
        <li>
          <strong className="text-foreground">Simplicity.</strong> Clear inputs, an obvious calculate
          button, and a result you can copy.
        </li>
        <li>
          <strong className="text-foreground">Speed.</strong> Calculations run in your browser so
          results appear instantly.
        </li>
        <li>
          <strong className="text-foreground">Accessibility.</strong> Large fields, keyboard support,
          and readable contrast in light and dark mode.
        </li>
        <li>
          <strong className="text-foreground">Privacy.</strong> Favorites and recently used tools stay
          on your device. File and text tools are processed locally.
        </li>
        <li>
          <strong className="text-foreground">Practical usefulness.</strong> Everyday math for school,
          money, health estimates, travel and work — not gimmicks.
        </li>
      </ul>

      <p className="mt-8 text-muted-foreground">
        Calculators use standard formulas. They are informational estimates, not financial, medical or
        legal advice.
      </p>

      <p className="mt-6">
        <Link to="/tools" className="font-medium text-primary">
          Browse all tools
        </Link>
        {" · "}
        <Link to="/contact" className="font-medium text-primary">
          Contact
        </Link>
      </p>
    </article>
  );
}
