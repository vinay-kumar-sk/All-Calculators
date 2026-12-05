import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  component: Page,
  head: () =>
    seo({
      title: "Terms of Use",
      description: "Terms for using calculators and utilities.",
      path: "/terms",
    }),
});

function Page() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-medium tracking-tight">Terms of use</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: 25 September 2026</p>
      <div className="mt-8 space-y-6 text-muted-foreground">
        <p>
          Vinphoenix provides free, informational calculators and utilities. By using the site you
          agree to these terms.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Informational estimates only</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Calculators provide informational estimates.</li>
          <li>Financial calculators are not financial advice and are not an offer of any product.</li>
          <li>Health calculators (including BMI) are not a medical diagnosis.</li>
          <li>Construction, area and unit conversions are estimates.</li>
          <li>Users should verify important calculations independently before acting on them.</li>
        </ul>
        <h2 className="text-lg font-semibold text-foreground">No professional relationship</h2>
        <p>
          Using Calculators does not create an advisor, accountant, lawyer or clinician relationship.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Acceptable use</h2>
        <p>
          Do not misuse the site, attempt to disrupt it, or use it to break the law. Calculators Tools must not
          be used as the sole basis for high-stakes decisions.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Availability</h2>
        <p>
          The site is provided as-is, without warranties of uninterrupted access or error-free
          results.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Contact</h2>
        <p>
          <a className="font-sans font-semibold tracking-wide text-primary" href="mailto:vinphoenixofficial@gmail.com">
            vinphoenixofficial@gmail.com
          </a>
        </p>
      </div>
    </article>
  );
}
