import type { MetadataRoute } from "next";
import { FULL_SERVICE_PAGES } from "@/lib/servicesData";
import { WORK_PORTFOLIO } from "@/lib/siteData";
import { FULL_BLOG_ARTICLES } from "@/lib/blogArticlesData";

const BASE_URL = "https://inranktech.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/website-design-company-in-pune", priority: 0.95, changeFrequency: "weekly" },
    { path: "/digital-marketing-agency-in-pune", priority: 0.95, changeFrequency: "weekly" },
    { path: "/seo-company-in-pune", priority: 0.95, changeFrequency: "weekly" },
    { path: "/seo-services-pune", priority: 0.9, changeFrequency: "weekly" },
    { path: "/seo-agency-in-india", priority: 0.95, changeFrequency: "weekly" },
    { path: "/website-development-company-in-india", priority: 0.95, changeFrequency: "weekly" },
    { path: "/digital-marketing-agency-in-india", priority: 0.95, changeFrequency: "weekly" },
    { path: "/global-outsourcing-partnerships", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "weekly" },
    { path: "/hostinger-partner", priority: 0.85, changeFrequency: "monthly" },
    { path: "/work", priority: 0.85, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" }
  ];

  const standaloneBlogSlugs = [
    "digital-marketing-trends-2027-seo-aeo-geo-playbook",
    "hostinger-inrank-agency-partnership-pune-cloud-hosting",
    "hostinger-referral-code-20-percent-discount-guide"
  ];

  const blogSlugSet = new Set<string>([
    ...standaloneBlogSlugs,
    ...FULL_BLOG_ARTICLES.map((article) => article.slug)
  ]);

  const entries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((route) => ({
      url: route.path === "/" ? `${BASE_URL}/` : `${BASE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority
    })),
    ...FULL_SERVICE_PAGES.map((service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...WORK_PORTFOLIO.map((project) => ({
      url: `${BASE_URL}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...Array.from(blogSlugSet).map((slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75
    }))
  ];

  return entries;
}
