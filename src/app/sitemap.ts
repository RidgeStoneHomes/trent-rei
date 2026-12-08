import type { MetadataRoute } from "next";
import { listedProperties, propertyPath } from "@/config/site";
import { siteUrl } from "@/lib/url";
import { guides } from "@/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/stays", "/experiences", "/share", "/extended-stays", "/guides", ...guides.map((g) => `/guides/${g.slug}`), "/policies", ...listedProperties.map((p) => propertyPath(p.slug))];
  return pages.map((path) => ({ url: siteUrl(path), lastModified: new Date(), changeFrequency: "weekly", priority: path === "/" ? 1 : 0.7 }));
}
