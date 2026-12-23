import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import {
  CropMarks,
  MakereadyNav,
  PreflightAccordion,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { WHATSAPP_URL } from "@/lib/siteData";
import { BLOG_ARTICLES } from "@/lib/blogData";

const CANONICAL_URL =
  "https://inranktech.com/blog/digital-marketing-trends-2027-seo-aeo-geo-playbook";

export const metadata: Metadata = {
  title:
    "Digital Marketing Trends 2027: Mastering SEO, AEO, GEO & AI Search for Maximum ROI",
  description:
    "The 2027 roadmap covering Google AI Overviews, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), llms.txt manifests and first-party conversion funnels.",
  alternates: {
    canonical: CANONICAL_URL
  },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    title:
      "Digital Marketing Trends 2027: Mastering SEO, AEO, GEO & AI Search for Maximum ROI",
    description:
      "Win Google AI Overviews, Perplexity, ChatGPT Search and paid funnels with sub-1.2s Core Web Vitals, FAQPage AEO blocks and GEO llms.txt manifests.",
    publishedTime: "2026-12-02T09:00:00+05:30",
    modifiedTime: "2026-12-05T12:00:00+05:30",
    authors: ["Prasad Mhaske"],
    images: [{ url: "/images/blog-covers/digital-marketing-trends-2027-seo-aeo-geo-playbook.webp", alt: "Digital Marketing Trends 2027" }]
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Digital Marketing Trends 2027: Mastering SEO, AEO, GEO & AI Search for Maximum ROI",
    description:
      "The 2027 playbook for SEO, AEO, GEO, sub-1.2s Core Web Vitals and first-party attribution.",
    images: ["/images/blog-covers/digital-marketing-trends-2027-seo-aeo-geo-playbook.webp"]
  }
};

const TRENDS_FAQS = [
  {
    q: "What is the difference between SEO, AEO and GEO in 2027?",
    a: "SEO ranks your pages in traditional Google search results via fast hosting, semantic HTML and backlinks. AEO (Answer Engine Optimization) structures 40–60 word answers and FAQPage JSON-LD for featured snippets and voice search. GEO (Generative Engine Optimization) uses entity graphs, verified metric tables and llms.txt manifests so ChatGPT, Perplexity and Google AI Overviews cite your brand."
  },
  {
    q: "How do I get my business cited in ChatGPT, Perplexity and Google AI Overviews?",
    a: "Publish machine-readable /llms.txt files, embed complete Organization/Article/FAQPage JSON-LD graphs, include transparent pricing and before/after benchmark tables and maintain sub-1.2s Core Web Vitals so crawlers index clear, verifiable facts rather than vague marketing fluff."
  },
  {
    q: "Why does sub-1.2s Core Web Vitals speed matter for SEO and Google Ads?",
    a: "Slow pages (3s–5s LCP) cause up to 53% mobile bounce rates, wasting Google & Meta Ads spend and suppressing Quality Scores. Engineering sub-1.2s LCP on NVMe LiteSpeed hosting lowers cost-per-click, lifts conversion rates and satisfies Google ranking thresholds."
  },
  {
    q: "Should my website have an llms.txt file in 2027?",
    a: "Yes. An llms.txt manifest at your domain root gives AI search crawlers and research agents a clean Markdown index of your services, pricing, location, case studies and canonical URLs, reducing hallucinated pricing and improving brand citation accuracy."
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${CANONICAL_URL}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": CANONICAL_URL
      },
      headline:
        "Digital Marketing Trends 2027: Mastering SEO, AEO, GEO & AI Search for Maximum ROI",
      description:
        "2027 Search & Acquisition Playbook covering GEO & AI SEO, AEO structured Q&A blocks, Sub-1.2s Core Web Vitals and 1-tap conversational WhatsApp & CRM funnels.",
      image: ["https://inranktech.com/images/blog-covers/digital-marketing-trends-2027-seo-aeo-geo-playbook.webp"],
      datePublished: "2026-12-02T09:00:00+05:30",
      dateModified: "2026-12-05T12:00:00+05:30",
      keywords: [
        "Digital Marketing Trends 2027",
        "SEO",
        "AEO",
        "GEO",
        "Generative Engine Optimization",
        "Answer Engine Optimization",
        "AI Search",
        "llms.txt",
        "Core Web Vitals"
      ],
      about: [
        { "@type": "Thing", name: "Search Engine Optimization" },
        { "@type": "Thing", name: "Answer Engine Optimization" },
        { "@type": "Thing", name: "Generative Engine Optimization" },
        { "@type": "Thing", name: "Artificial Intelligence Search" }
      ],
      author: {
        "@type": "Person",
        name: "Prasad Mhaske",
        jobTitle: "Founder & Lead Growth Architect",
        worksFor: {
          "@type": "Organization",
          name: "Inrank Technologies Pvt Ltd"
        }
      },
      publisher: {
        "@type": "Organization",
        name: "Inrank Technologies Pvt Ltd",
        url: "https://inranktech.com"
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: TRENDS_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a
        }
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://inranktech.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://inranktech.com/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Digital Marketing Trends 2027",
          item: CANONICAL_URL
        }
      ]
    }
  ]
};

function CmykStrip() {
  return (
    <div className="mr-cmyk-bar" aria-hidden="true">
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-cyan)" }} />
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-magenta)" }} />
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-yellow)" }} />
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-ink)" }} />
    </div>
  );
}

function SlugLine({
  left,
  right,
  showCenterTarget = false
}: {
  left: string;
  right: string;
  showCenterTarget?: boolean;
}) {
  return (
    <div className="mr-slug-line">
      <div className="mr-slug-left">
        {!showCenterTarget && <RegTarget />}
        <span>{left}</span>
      </div>
      {showCenterTarget && <RegTarget />}
      <span>{right}</span>
    </div>
  );
}

function ColourBarLine({ label }: { label: string }) {
  return (
    <div className="mr-slug-line">
      <CmykStrip />
      <span>{label}</span>
    </div>
  );
}

export default function Trends2027BlogPage() {
  const channelComparison = [
    {
      discipline: "Search & AI",
      outdated: "Generic 500-word blogs",
      winning: "AEO Answer Blocks + GEO + Schema Graphs"
    },
    {
      discipline: "Paid Ads",
      outdated: "Sending clicks to slow homepages",
      winning: "Dedicated sub-1.2s Landing Pages + CAPI"
    },
    {
      discipline: "Lead Capture",
      outdated: "Long 8-field contact forms",
      winning: "2-field Quick Quotes + Pre-filled WhatsApp"
    }
  ];

  const related = BLOG_ARTICLES.filter(
    (a) => a.slug !== "digital-marketing-trends-2027-seo-aeo-geo-playbook"
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <SwarmBuild
        cursors={5}
        maxCursors={10}
        names="Agent 01, Ops, Research, Design, QA, Data, Writer, Dev"
        colors={["#00aeef", "#ec008c", "#ffed00", "#ed1c24", "#00a651"]}
        labelText="#0c0c0c"
        handleColor="#fcfcfa"
        buttonFill="rgb(69, 69, 63)"
        speed={1}
        guides={false}
        followMouse={false}
        skipLabel="Skip build"
        replayLabel="Replay build"
      />

      <MakereadyNav whatsappUrl={WHATSAPP_URL} />

      <main className="mr-board" id="top">
        {/* ============================================================
            SECTION 01/03: ARTICLE COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Digital Marketing Trends 2027">
          <SlugLine
            left="INRANK: 2027 GROWTH STRATEGY"
            right="SECTION 01/03: ARTICLE"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <Link href="/blog" className="mr-mono-13" style={{ textDecoration: "none" }}>
                  ← BACK TO ALL PLAYBOOKS
                </Link>
                <span className="mr-mono-11">2027 GROWTH STRATEGY · 9 MIN READ · DEC 02, 2026</span>
              </div>

              <OverprintHeadline
                text={"Digital Marketing Trends 2027:\nSEO, AEO, GEO & AI Search."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(34px, 5cqw, 70px)"
                blend="Print"
                plateA="#00AEEF"
                plateB="#EC008C"
                plateC="#FFED00"
                rest={12}
                drift={26}
                intro
                leading={0.96}
              />

              <div className="mr-cover-bottom">
                <div className="mr-cover-intro">
                  <p className="mr-lead" data-swb-kind="text">
                    Mastering SEO, AEO, GEO &amp; AI Search for Maximum ROI: Winning Google AI
                    Overviews, Perplexity, ChatGPT &amp; Paid Funnels.
                  </p>

                  <div className="mr-cover-actions">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Book Free 2027 Audit on WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Request GEO &amp; SEO Teardown</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="2027 Playbook Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">2027 PLAYBOOK SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">DISCIPLINES</span>
                    <span className="mr-mono-13">SEO · AEO · GEO · CRO</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AI ENGINES</span>
                    <span className="mr-mono-13">CHATGPT · PERPLEXITY · AIO</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">SPEED SLA</span>
                    <span className="mr-mono-13">SUB-1.2S CORE WEB VITALS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AI MANIFEST</span>
                    <a href="/llms.txt" className="mr-mono-13" style={{ textDecoration: "underline" }}>
                      /LLMS.TXT VERIFIED
                    </a>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">CONVERSION</span>
                    <span className="mr-mono-13">1-TAP WHATSAPP + CRM</span>
                  </div>
                </aside>
              </div>

              <div className="mr-work-plate-hero" data-swb-kind="box">
                <img
                  src="/images/blog-covers/digital-marketing-trends-2027-seo-aeo-geo-playbook.webp"
                  alt="Digital Marketing Trends 2027: SEO, AEO, GEO & AI Search"
                />
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: PLAYBOOK BODY, COMPARISON & AEO FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="2027 Strategy Breakdown">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Text" right="4 Pillars of 2027 Growth" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                {/* Direct Answer / 2027 Executive Summary */}
                <div className="mr-brief-grid">
                  <div className="mr-brief-col" data-swb-kind="box">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      DIRECT ANSWER / 2027 EXECUTIVE SUMMARY
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 28, marginTop: 8 }}>
                      Digital marketing in 2027 is governed by four pillars.
                    </h2>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      (1) <strong>GEO &amp; AI SEO</strong> so ChatGPT, Perplexity and Google AI
                      Overviews cite your brand; (2) <strong>AEO</strong> with structured Q&amp;A
                      blocks and JSON-LD Schema; (3) <strong>Sub-1.2s Core Web Vitals</strong> to
                      lower bounce rates and ad CPCs; and (4) <strong>Conversational 1-tap WhatsApp
                      &amp; first-party CRM funnels</strong> replacing bloated 8-field forms.
                    </p>
                  </div>

                  <div
                    className="mr-brief-col"
                    style={{ backgroundColor: "var(--mr-paper)", borderColor: "var(--mr-ink)" }}
                    data-swb-kind="box"
                  >
                    <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                      3. FIRST-PARTY ATTRIBUTION &amp; CRO
                    </span>
                    <h3 className="mr-h3" style={{ fontSize: 26, marginTop: 8 }}>
                      Double leads without increasing ad spend.
                    </h3>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      Third-party cookies are unreliable and ad costs continue to rise. Businesses
                      winning in 2027 focus on <strong>Conversion Rate Optimization (CRO)</strong>{" "}
                      and server-side tracking, doubling leads from the exact same traffic without
                      increasing ad spend.
                    </p>
                  </div>
                </div>

                {/* 1. From Keyword Stuffing to Entity-Based SEO, AEO & GEO */}
                <div className="mr-article-prose" data-swb-kind="box">
                  <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                    01 / ENTITY SEARCH ARCHITECTURE
                  </span>
                  <h2 className="mr-h2" style={{ fontSize: 40, marginTop: 8 }}>
                    1. From Keyword Stuffing to Entity-Based SEO, AEO &amp; GEO
                  </h2>
                  <p className="mr-lead" style={{ marginTop: 16 }}>
                    In 2027, buyers no longer click 10 blue links before making a decision. They ask
                    Google AI Overviews, ChatGPT Search, or Perplexity: &ldquo;Who is the best web
                    development or digital marketing partner near me?&rdquo;
                  </p>

                  <div className="mr-type-grid" style={{ marginTop: 26 }}>
                    <div className="mr-type-card">
                      <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                        SEO · FOUNDATION
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 20 }}>
                        SEO (Search Engine Optimization)
                      </h3>
                      <p className="mr-body" style={{ fontSize: 14 }}>
                        Fast NVMe cloud hosting, clean semantic HTML, local city/corridor
                        relevance and authoritative backlinks.
                      </p>
                    </div>

                    <div className="mr-type-card">
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        AEO · ANSWER ENGINE
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 20 }}>
                        AEO (Answer Engine Optimization)
                      </h3>
                      <p className="mr-body" style={{ fontSize: 14 }}>
                        Direct, scannable 40–60 word answer boxes and <code>FAQPage</code> JSON-LD
                        markup for featured snippets and voice search.
                      </p>
                    </div>

                    <div className="mr-type-card">
                      <span className="mr-mono-11" style={{ color: "var(--mr-ink)" }}>
                        GEO · GENERATIVE CITATIONS
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 20 }}>
                        GEO (Generative Engine Optimization)
                      </h3>
                      <p className="mr-body" style={{ fontSize: 14 }}>
                        Machine-readable <a href="/llms.txt"><code>llms.txt</code></a> manifests,
                        verified pricing/metric tables and clear entity relationships so LLMs cite
                        your brand accurately.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. 2027 Channel Comparison */}
                <div>
                  <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                    02 / WHERE SMART BUDGETS GO
                  </span>
                  <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                    2. 2027 Channel Comparison: Where Smart Budgets Go
                  </h2>

                  <div className="mr-table-scroll">
                    <table className="mr-compare-table">
                      <thead>
                        <tr>
                          <th>Discipline</th>
                          <th>Outdated 2023–2024 Tactic</th>
                          <th>Winning 2027 Strategy</th>
                        </tr>
                      </thead>
                      <tbody>
                        {channelComparison.map((row) => (
                          <tr key={row.discipline}>
                            <td>
                              <strong>{row.discipline}</strong>
                            </td>
                            <td>{row.outdated}</td>
                            <td className="mr-compare-win">{row.winning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 3. AEO Structured FAQ Section */}
                <div>
                  <span
                    className="mr-mono-11"
                    style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 8 }}
                  >
                    03 / ANSWER ENGINE OPTIMIZATION (FAQPAGE SCHEMA)
                  </span>
                  <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                    Quick Answers on 2027 SEO, AEO &amp; GEO
                  </h2>
                  <PreflightAccordion items={TRENDS_FAQS} />
                </div>

                {/* Future-Proof CTA Bar */}
                <div className="mr-addons-bar" data-swb-kind="box">
                  <div className="mr-addons-copy">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      FUTURE-PROOF YOUR 2027 MARKETING STACK
                    </span>
                    <p className="mr-body" style={{ marginTop: 6 }}>
                      Get a complimentary 2027 SEO, AEO and GEO readiness audit from Inrank
                      Technologies in Baner, Pune.
                    </p>
                  </div>
                  <div className="mr-addons-actions">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Book Free 2027 Audit on WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Request Audit</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/03: KEEP READING
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Keep Reading">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: Keep reading" right="More Engineering Playbooks" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 12 }}>
                      KEEP READING
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Related Engineering Playbooks
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <Link href="/blog" className="mr-btn mr-btn--secondary">
                      <span>View All 35 Playbooks →</span>
                    </Link>
                  </div>
                </div>

                <div className="mr-blog-grid">
                  {related.map((item) => {
                    const cardInner = (
                      <>
                        <div className="mr-blog-thumb">
                          <img src={item.img} alt={item.title} loading="lazy" />
                        </div>
                        <div className="mr-blog-card-body">
                          <div className="mr-work-meta">
                            <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                              {item.category}
                            </span>
                            <span className="mr-mono-11">{item.readTime}</span>
                          </div>
                          <h3 className="mr-h3" style={{ fontSize: 20 }}>
                            {item.title}
                          </h3>
                          <span className="mr-mono-13" style={{ marginTop: "auto", paddingTop: 8 }}>
                            {item.href.startsWith("/") ? "Read Playbook →" : "Read Playbook ↗"}
                          </span>
                        </div>
                      </>
                    );

                    return item.href.startsWith("/") ? (
                      <Link
                        key={item.slug}
                        href={item.href}
                        className="mr-blog-card"
                        data-swb-kind="box"
                      >
                        {cardInner}
                      </Link>
                    ) : (
                      <a
                        key={item.slug}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mr-blog-card"
                        data-swb-kind="box"
                      >
                        {cardInner}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
