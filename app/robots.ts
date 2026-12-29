import type { MetadataRoute } from "next";
import { site } from "@/lib/sections";

// /view is not disallowed: crawlers must load it to see its noindex.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site}/sitemap.xml` };
}
