import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { machinery } from "@/content/machinery";
import { plans } from "@/content/plans";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const fixed = ["", "/about", "/services", "/house-plans", "/machinery-hire", "/3d-designs", "/projects", "/resources", "/contact", "/get-a-quote", "/legal/privacy", "/legal/terms", "/legal/refunds"];
  const dyn = [
    ...services.map((s) => `/services/${s.slug}`),
    ...plans.map((p) => `/house-plans/${p.slug}`),
    ...machinery.map((m) => `/machinery-hire/${m.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...articles.map((a) => `/resources/${a.slug}`),
  ];
  return [...fixed, ...dyn].map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 }));
}
