import type { MetadataRoute } from "next";
import { catalog } from "@/lib/catalog";
import { screens, site } from "@/lib/sections";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/docs",
    "/illustrations",
    "/icons",
    "/components",
    ...catalog.map(({ slug }) => `/components/${slug}`),
    "/screens",
    ...screens.map(({ name }) => `/screens/${name}`),
  ];
  return paths.map((path) => ({ url: `${site}${path}` }));
}
