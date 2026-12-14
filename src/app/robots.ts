import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";

// Static export: written once at build time as /robots.txt.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${DATA.url}/sitemap.xml`,
  };
}
