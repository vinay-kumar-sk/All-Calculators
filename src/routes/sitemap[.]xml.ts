import { createFileRoute } from "@tanstack/react-router";
import { TOOLS, CATEGORIES } from "@/lib/tools";

const STATIC = ["/", "/tools", "/favorites", "/about", "/contact", "/privacy", "/terms", ...CATEGORIES.map((c) => c.path)];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const urls = [...STATIC, ...TOOLS.map((t) => t.route)];
        const body =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls
            .map(
              (path) =>
                `  <url><loc>${origin}${path}</loc><changefreq>weekly</changefreq></url>`,
            )
            .join("\n") +
          `\n</urlset>\n`;
        return new Response(body, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
