import type { NextConfig } from "next";
import { courses } from "./src/lib/brand";

const legacyPageRedirects = [
  { source: "/index.html", destination: "/" },
  { source: "/about.html", destination: "/about" },
  { source: "/contact.html", destination: "/contact" },
  { source: "/courses.html", destination: "/courses" },
  // Retired course linked on the old homepage; send visitors to the course catalogue.
  { source: "/course-digital-marketing.html", destination: "/courses" },
];

const nextConfig: NextConfig = {
  // Handled in src/proxy.ts after redirects() so legacy trailing-slash URLs (e.g. /tally-course/)
  // redirect in a single 301 hop instead of 308 (/tally-course) -> 308 (/courses/tally-gst-payroll).
  skipTrailingSlashRedirect: true,
  // Permanent (301) redirects from every earlier course URL so search rankings carry over.
  // Next compiles each source to match both with and without a trailing slash ((?:/)?$).
  async redirects() {
    return [
      ...courses.flatMap((c) =>
        c.legacyPaths.map((path) => ({
          source: path.replace(/\/+$/, ""),
          destination: `/courses/${c.slug}`,
          statusCode: 301,
        })),
      ),
      ...legacyPageRedirects.map((r) => ({ ...r, statusCode: 301 })),
    ];
  },
  // Prevent staging/preview deployments (*.vercel.app) from being indexed by search engines
  // while keeping indexing active once the production domain is attached.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Brochure PDFs sit outside /public and are only ever emailed (attached by the brochure server action,
  // which runs from any page), so bundle them with every server route.
  outputFileTracingIncludes: {
    "/*": ["./private/brochures/*.pdf"],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
