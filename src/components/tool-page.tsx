import { useEffect, type ReactNode } from "react";
import { getCategory, getTool, relatedTools } from "@/lib/tools";
import { recordRecent } from "@/lib/storage";
import { Breadcrumb } from "@/components/breadcrumb";
import { FavoriteButton } from "@/components/favorite-button";
import { RelatedTools } from "@/components/related-tools";
import { useFavorites } from "@/hooks/use-favorites";

export function ToolPage({
  toolId,
  children,
}: {
  toolId: string;
  children: ReactNode;
}) {
  const tool = getTool(toolId);
  const { has, toggle } = useFavorites();

  useEffect(() => {
    if (tool) recordRecent(tool.id);
  }, [tool]);

  if (!tool) return null;
  const category = getCategory(tool.category);
  const related = relatedTools(tool, 4);
  const Icon = tool.icon;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: tool.description,
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: category?.name ?? "Tools", href: category?.path },
          { label: tool.name },
        ]}
      />
      <header className="mt-6 flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="flex size-12 items-center justify-center rounded-lg bg-result text-primary">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{tool.description}</p>
          </div>
        </div>
        <FavoriteButton active={has(tool.id)} onToggle={() => toggle(tool.id)} name={tool.name} />
      </header>

      <div className="mt-8 flex flex-col gap-6">{children}</div>

      <section className="mt-12 space-y-8">
        <div>
          <h2 className="text-lg font-semibold">How to use</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
            {tool.howTo.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Formula / calculation</h2>
          <p className="mt-3 text-muted-foreground">{tool.formula}</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Example</h2>
          <p className="mt-3 text-muted-foreground">{tool.example}</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Important information</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            {tool.important.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedTools tools={related} />
    </div>
  );
}
