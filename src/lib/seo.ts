const SITE = "All Calculators";
const SITE_URL = "https://www.allcalculators.website";
const TAGLINE = "Useful Calculators. One Simple Place.";

export function seo({ title, description, path, structuredData }: { title: string; description: string; path: string; structuredData?: Record<string, unknown>; }) {
  const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`;
  const canonicalUrl = `${SITE_URL}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title: fullTitle }, { name: "description", content: description },
      { name: "application-name", content: SITE }, { name: "theme-color", content: "#1F6B57" },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: fullTitle }, { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl }, { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE }, { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    ...(structuredData ? { scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }] } : {}),
  };
}
export { SITE, SITE_URL, TAGLINE };
