import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  component: Page,
  head: () =>
    seo({
      title: "Privacy Policy",
      description: "How Calculators handles local storage, files, text and contact messages.",
      path: "/privacy",
    }),
});

function Page() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-medium tracking-tight">Privacy policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: 25 September 2026</p>
      <div className="mt-8 space-y-6 text-muted-foreground">
        <p>
          Calculators is designed to do as much as possible on your device. This page describes what is
          stored locally, what is not collected, and where that can change if the hosting platform
          adds its own services.
        </p>
        <h2 className="text-lg font-semibold text-foreground">What this site stores on your device</h2>
        <p>
          Calculators uses browser localStorage for: theme preference (light or dark), the list of
          favorite calculator tool IDs, and recently opened calculator IDs. These values never include passwords,
          uploaded files, or the numbers you type into calculators.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Calculators</h2>
        <p>
          Calculator inputs are processed in your browser. Calculators does not send those values to a
          Calculators server as part of the calculation.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Text tools</h2>
        <p>
          Text you paste into the word counter is processed locally and is not uploaded by Calculators.
        </p>
        <h2 className="text-lg font-semibold text-foreground">File tools</h2>
        <p>
          Files you select are read in the browser to display name, type and size. File contents are
          not uploaded by Calculators. Clearing the list or leaving the page drops the in-memory file
          list.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Contact form</h2>
        <p>
  The contact form opens your own email application (mailto). If you send a message, it
  travels through your email provider to{" "}
  <span className="font-mono tracking-wide text-foreground">
    vinphoenixofficial@gmail.com
  </span>
  . All Calculators does not operate a message database.
</p>
        <h2 className="text-lg font-semibold text-foreground">Cookies, analytics and hosting</h2>
        <p>
          Calculators itself does not set analytics cookies. The site may be served by a hosting
          platform that logs technical request data (such as IP address, browser type and pages
          requested) for security and operations. We do not claim that no data is ever collected by
          infrastructure outside this application.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Third-party services</h2>
        <p>
          Fonts may be loaded from Google Fonts. Your browser may contact Google’s servers to
          download those files. No other third-party advertising or tracking scripts are added by
          Calculators.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Contact</h2>
        <p>
          Questions:{" "}
          <a className="font-sans font-semibold tracking-wide text-primary" href="mailto:vinphoenixofficial@gmail.com">
            vinphoenixofficial@gmail.com
          </a>
        </p>
      </div>
    </article>
  );
}
