import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";

// Static export: written once at build time as /sitemap.xml.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${DATA.url}/`, changeFrequency: "monthly", priority: 1 }];
}
