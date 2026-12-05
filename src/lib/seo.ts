const SITE = "All Calculators";
const TAGLINE = "Useful Tools. One Simple Place.";

export function seo({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "application-name", content: SITE },
      { name: "theme-color", content: "#1F6B57" },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export { SITE, TAGLINE };
