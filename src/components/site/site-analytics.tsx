"use client";

// Vercel Web Analytics (page views; no cookies, so no consent banner), Speed Insights, plus enquiry-click counting.
// One document-level listener counts every WhatsApp / call / email link and every [data-track] element, so buttons
// don't need their own tracking code. Events go out as "WhatsApp click", "Call click", etc. with the page path and
// the button's text, which shows which button on which page brings enquiries.
// Note: custom events (the clicks) are recorded on Vercel's Pro/Enterprise plans; page views work on every plan.
// Turn on Web Analytics in the Vercel project dashboard for data to start arriving.
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { track } from "@vercel/analytics";

function eventFor(el: Element): string | null {
  const tagged = el.closest<HTMLElement>("[data-track]");
  if (tagged) return tagged.dataset.track ?? null;
  const href = el.closest("a")?.getAttribute("href") ?? "";
  if (href.startsWith("https://wa.me/")) return "WhatsApp click";
  if (href.startsWith("tel:")) return "Call click";
  if (href.startsWith("mailto:")) return "Email click";
  if (/google\.[a-z.]+\/(maps|search)|maps\.google/.test(href)) return "Map or reviews click";
  return null;
}

export function SiteAnalytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const name = eventFor(e.target);
      if (!name) return;
      const target = e.target.closest("a, button");
      const label = (target?.getAttribute("aria-label") || target?.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
      track(name, { page: location.pathname, button: label || null });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <>
      <Analytics />
      {/* Real-visitor Core Web Vitals (LCP, INP, CLS) per page — turn on Speed Insights in the Vercel dashboard */}
      <SpeedInsights />
    </>
  );
}

/** For form successes, which aren't clicks: e.g. trackLead("Brochure requested", { course }). */
export function trackLead(name: string, props: Record<string, string | null> = {}) {
  track(name, { page: location.pathname, ...props });
}
