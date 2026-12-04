import type { MetadataRoute } from "next";
import { abs, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /design-system is an internal style reference. /_next must stay crawlable: Google needs the CSS, JS and
      // optimised images under it to render pages and index images.
      disallow: ["/design-system"],
    },
    sitemap: abs("/sitemap.xml"),
    host: siteUrl,
  };
}
