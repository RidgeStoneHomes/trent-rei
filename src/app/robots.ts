import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";

// Private guest, booking and admin pages stay out of search. Everything public is open to
// search engines and to AI assistants (named explicitly so no default ever blocks them).
const privatePaths = ["/admin", "/trip", "/reservation", "/book", "/verify", "/go", "/r/", "/insider", "/api", "/status"];
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: aiCrawlers, allow: "/", disallow: privatePaths },
    ],
    sitemap: siteUrl("/sitemap.xml"),
  };
}
