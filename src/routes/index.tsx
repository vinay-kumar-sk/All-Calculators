import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { ToolCard } from "@/components/tool-card";
import { CategoryCard } from "@/components/category-card";
import { RecentlyUsed } from "@/components/recently-used";
import { CATEGORIES, popularTools, toolsByCategory } from "@/lib/tools";
import { useFavorites } from "@/hooks/use-favorites";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: Home,
  head: () =>
    seo({
      title: "All Calculators — Useful Calculators. One Simple Place.",
      description:
        "Free online calculators for percentages, age, unit conversion, EMI, GST, BMI, discounts, education, finance and everyday calculations. Fast, simple and useful tools in one place.",
      path: "/",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "All Calculators",
        url: "https://www.allcalculators.website/",
        description: "Free online calculators and useful everyday tools in one simple place.",
      },
    }),
});

function Home() {
  const popular = popularTools();
  const { has, toggle } = useFavorites();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">Calculators</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-6xl">
          Useful Calculators. One Simple Place.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Simple, fast and useful online Calculators for everyday life, education, money, business,
          travel and more.
        </p>
        <div className="mt-8">
          <SearchBar size="lg" />
        </div>
      </section>

      <RecentlyUsed />

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-medium tracking-tight">Popular calculators</h2>
          <Link to="/tools" className="hidden items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
            All Calculators
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              favorited={has(tool.id)}
              onToggleFavorite={toggle}
            />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-medium tracking-tight">Categories</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <CategoryCard
              key={c.id}
              category={c}
              count={toolsByCategory(c.id).length}
            />
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-xl bg-card px-6 py-8 shadow-[var(--shadow-border)] sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Keep your go-to Calculators close</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tap the heart on any calculator. Favorites stay on this device — no account needed.
            </p>
          </div>
          <Link
            to="/favorites"
            className="inline-flex h-11 min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            <Heart className="size-4" />
            Open favorites
          </Link>
        </div>
      </section>
    </div>
  );
}
