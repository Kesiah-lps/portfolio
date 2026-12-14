import type { MetadataRoute } from "next";
import { site } from "@/content/profile";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

// Plan du site pour les moteurs de recherche
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "brief/", ...projects.map((p) => `projects/${p.slug}/`)];
  return ["en", "fr"].flatMap((lang) =>
    pages.map((p) => ({ url: `${site.url}/${lang}/${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }))
  );
}
