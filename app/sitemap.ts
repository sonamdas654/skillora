import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { serviceCategories } from "@/lib/services";
import { focusServices } from "@/lib/focusServices";
import { createPublicClient } from "@/lib/supabase/public";
import { solutions } from "@/lib/solutions";
import { policies } from "@/lib/policies";
import { portfolioItems } from "@/lib/portfolio";
import { caseStudies } from "@/lib/caseStudies";

/**
 * Refresh on the same cadence as the content it lists.
 *
 * Without this the sitemap is fully static: generated once at build time, with
 * its Supabase read served from .next/cache/fetch-cache on every later build.
 * Four articles were published and the sitemap kept listing 22 blog URLs while
 * /blog itself showed 26 — the same class of defect as the original bug here
 * (sitemap and pages disagreeing), just arriving through the cache instead of
 * through a different data source.
 *
 * 600 matches app/blog/page.tsx and app/blog/[slug]/page.tsx, so a published
 * post appears in the listing, on its own page and in the sitemap within the
 * same window.
 */
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  // Only canonical, directly-servable URLs belong here — /start-project is a
  // 307 to /get-started, so the redirect target is listed instead.
  const staticPages = [
    "",
    "/services",
    "/ai-solutions",
    "/solutions",
    "/pricing",
    "/portfolio",
    "/case-studies",
    "/references",
    "/how-it-works",
    "/about",
    "/contact",
    "/faq",
    "/blog",
    "/get-started",
    // The one location page. Search Console showed this site ranking for what
    // it sells and nothing for where it sells it, because no page targeted
    // the city. One page, not one per town — see the page itself for why.
    "/website-development-bhubaneswar",
  ].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const caseStudyPages = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const servicePages = serviceCategories.map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Focused service pages — same template, same importance, separate list so
  // they do not clutter the nine-category navigation.
  const focusServicePages = focusServices.map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Read the same source the pages read. This used to map the static
  // lib/blog.ts array while /blog and /blog/[slug] read Supabase, so the
  // sitemap advertised a different set of URLs than the site actually served
  // — four published posts were missing from it entirely.
  const supabase = createPublicClient();
  const { data: publishedPosts } = await supabase
    .from("blog_posts")
    .select("slug, date")
    .eq("status", "published");

  const blogPages = (publishedPosts ?? []).map((p: { slug: string; date: string }) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.date ? new Date(p.date) : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Industry solution pages. Four genuinely distinct pages targeting real
  // local intent, and none of them was in the sitemap.
  const solutionPages = solutions.map((s) => ({
    url: `${base}/solutions/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Live concept demos.
  //
  // Only the seven website concepts are listed. Each of those renders its own
  // bespoke component, so each is a genuinely different page. The remaining
  // 56 demo ids map by PREFIX onto nine shared components — so 56 URLs would
  // serve nine distinct bodies with different titles, which is duplicate
  // content and does not belong in a sitemap. Measured against production,
  // two demos sharing a prefix have 96-97% of their words in common.
  //
  // Keeping them out of here is necessary but was not sufficient, and the
  // note that used to sit on this line — that they "stay crawlable through
  // /references" — was not true: that page links 20 of the 63. A sitemap is
  // a hint about what to crawl, not a rule about what may be indexed, so
  // anything Google reached by any other route was free to index. The 56 now
  // carry robots noindex, follow from app/demo/[id]/page.tsx, which is the
  // mechanism that actually enforces this. They stay live and fully usable.
  const demoPages = [
    "web-saas",
    "web-ecommerce",
    "web-local",
    "web-portfolio",
    "web-realestate",
    "web-education",
    "web-clinic",
  ].map((id) => ({
    url: `${base}/demo/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const policyPages = policies.map((p) => ({
    url: `${base}/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  // Bespoke, content-rich concept pages (restaurant, gym, salon, etc.)
  const portfolioPages = portfolioItems
    .filter((p) => p.demoType)
    .map((p) => ({
      url: `${base}/portfolio/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [
    ...staticPages,
    ...servicePages,
    ...focusServicePages,
    ...solutionPages,
    ...blogPages,
    ...demoPages,
    ...policyPages,
    ...portfolioPages,
    ...caseStudyPages,
  ];
}
