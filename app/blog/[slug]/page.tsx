import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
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
import { FULL_BLOG_ARTICLES } from "@/lib/blogArticlesData";

export function generateStaticParams() {
  return FULL_BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = FULL_BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Engineering Playbook | Inrank Technologies" };
  }

  const canonical = `https://inranktech.com/blog/${article.slug}`;
  return {
    title: `${article.title} | Inrank Technologies`,
    description: article.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
      modifiedTime: "2026-12-05T12:00:00+05:30",
      authors: ["Prasad Mhaske"],
      images: [{ url: article.img, alt: article.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.img]
    }
  };
}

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

export default async function DynamicBlogPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = FULL_BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const canonical = `https://inranktech.com/blog/${article.slug}`;
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical
        },
        headline: article.title,
        description: article.description,
        image: [`https://inranktech.com${article.img}`],
        datePublished: article.datePublished,
        dateModified: "2026-12-05T12:00:00+05:30",
        articleSection: article.category,
        about: [
          { "@type": "Thing", name: article.category },
          { "@type": "Thing", name: "Search Engine Optimization" },
          { "@type": "Thing", name: "Answer Engine Optimization" },
          { "@type": "Thing", name: "Generative Engine Optimization" }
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
      ...(article.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a
                }
              }))
            }
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://inranktech.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://inranktech.com/blog" },
          { "@type": "ListItem", position: 3, name: article.title, item: canonical }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
        <section className="mr-sheet-block" aria-label={article.title}>
          <SlugLine
            left={`INRANK: ${article.category.toUpperCase()}`}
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
                <span className="mr-mono-11">
                  {article.category} · {article.readTime}
                </span>
              </div>

              <OverprintHeadline
                text={article.title}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(30px, 4.4cqw, 62px)"
                blend="Print"
                plateA="#00AEEF"
                plateB="#EC008C"
                plateC="#FFED00"
                rest={12}
                drift={26}
                intro
                leading={0.98}
              />

              <div className="mr-cover-bottom">
                <div className="mr-cover-intro">
                  <p className="mr-lead" data-swb-kind="text">
                    {article.description}
                  </p>

                  <div className="mr-cover-actions">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Discuss This Playbook on WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Request Free Audit</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Playbook Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">PLAYBOOK SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">DISCIPLINE</span>
                    <span className="mr-mono-13">{article.category}</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">READ TIME</span>
                    <span className="mr-mono-13">{article.readTime}</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AUTHOR</span>
                    <span className="mr-mono-13">PRASAD MHASKE</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AI MANIFEST</span>
                    <a href="/llms.txt" className="mr-mono-13" style={{ textDecoration: "underline" }}>
                      /LLMS.TXT VERIFIED
                    </a>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">SCHEMA</span>
                    <span className="mr-mono-13">SEO · AEO · GEO</span>
                  </div>
                </aside>
              </div>

              <div className="mr-work-plate-hero" data-swb-kind="box">
                <img src={article.img} alt={article.title} />
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: DIRECT ANSWER, SECTIONS, TABLE & AEO FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Playbook Content">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Text" right="Executive Summary & Playbook" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                {/* Direct Answer / AEO Summary */}
                <div className="mr-brief-grid">
                  <div className="mr-brief-col" data-swb-kind="box">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      DIRECT ANSWER / EXECUTIVE SUMMARY
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 26, marginTop: 8 }}>
                      Key Engineering Takeaway
                    </h2>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      {article.executiveSummary}
                    </p>
                  </div>

                  <div
                    className="mr-brief-col"
                    style={{ backgroundColor: "var(--mr-paper)", borderColor: "var(--mr-ink)" }}
                    data-swb-kind="box"
                  >
                    <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                      INRANK 2.0 BENCHMARK
                    </span>
                    <h3 className="mr-h3" style={{ fontSize: 24, marginTop: 8 }}>
                      Built for Google, AI Overviews &amp; Conversions
                    </h3>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      Every strategy in this playbook is tested across 50+ production deployments in
                      Baner, Pune, combining sub-1.2s Core Web Vitals, structured JSON-LD entities
                      and 1-tap WhatsApp conversion funnels.
                    </p>
                  </div>
                </div>

                {/* Article Sections */}
                {article.sections.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                    {article.sections.map((sec, idx) => (
                      <div key={sec.heading} className="mr-article-prose" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                          {String(idx + 1).padStart(2, "0")} / PLAYBOOK SECTION
                        </span>
                        <h2 className="mr-h3" style={{ fontSize: 28, marginTop: 8 }}>
                          {sec.heading}
                        </h2>
                        {sec.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="mr-body" style={{ marginTop: 12 }}>
                            {p}
                          </p>
                        ))}
                        {sec.bullets.length > 0 && (
                          <ul className="mr-scope-list">
                            {sec.bullets.map((b, bIdx) => (
                              <li key={bIdx}>
                                <span style={{ color: "var(--mr-magenta)", fontWeight: 700 }}>
                                  ✓
                                </span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Structured Table (GEO) if present */}
                {article.table && article.table.rows.length > 0 && (
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                      BENCHMARK COMPARISON
                    </span>
                    <div className="mr-table-scroll">
                      <table className="mr-compare-table">
                        {article.table.headers.length > 0 && (
                          <thead>
                            <tr>
                              {article.table.headers.map((h) => (
                                <th key={h}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {article.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={
                                    cIdx === row.length - 1 ? "mr-compare-win" : undefined
                                  }
                                >
                                  {cIdx === 0 ? <strong>{cell}</strong> : cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* AEO FAQ Section */}
                {article.faqs.length > 0 && (
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 8 }}
                    >
                      ANSWER ENGINE OPTIMIZATION · FAQPAGE SCHEMA
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                      Frequently Asked Questions
                    </h2>
                    <PreflightAccordion items={article.faqs} />
                  </div>
                )}

                {/* CTA Bar */}
                <div className="mr-addons-bar" data-swb-kind="box">
                  <div className="mr-addons-copy">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      PUT THIS PLAYBOOK INTO PRODUCTION
                    </span>
                    <p className="mr-body" style={{ marginTop: 6 }}>
                      Get a complimentary 48-hour technical SEO, AEO, GEO and Core Web Vitals
                      audit from Inrank Technologies in Baner, Pune.
                    </p>
                  </div>
                  <div className="mr-addons-actions">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Audit My Website on WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Book Consultation</span>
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
                      <span>View All {BLOG_ARTICLES.length} Playbooks →</span>
                    </Link>
                  </div>
                </div>

                <div className="mr-blog-grid">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="mr-blog-card"
                      data-swb-kind="box"
                    >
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
                          Read Playbook →
                        </span>
                      </div>
                    </Link>
                  ))}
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
