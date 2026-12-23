import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import BlogIndexGrid from "@/components/BlogIndexGrid";
import {
  CropMarks,
  MakereadyNav,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { WHATSAPP_URL } from "@/lib/siteData";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/lib/blogData";

export const metadata: Metadata = {
  title: "Engineering & Growth Playbooks | Inrank Technologies Blog",
  description:
    "Data-driven strategies, enterprise web architecture, SEO, AEO, GEO and Google & Meta Ads playbooks engineered by Inrank Technologies in Baner, Pune.",
  alternates: {
    canonical: "https://inranktech.com/blog"
  },
  openGraph: {
    type: "website",
    url: "https://inranktech.com/blog",
    title: "Engineering & Growth Playbooks | Inrank Technologies Blog",
    description:
      "35 technical playbooks on Next.js, Core Web Vitals, Technical SEO, AEO, GEO and Performance Advertising.",
    images: [{ url: "/images/blog-covers/digital-marketing-trends-2027-seo-aeo-geo-playbook.webp", alt: "Inrank Engineering Playbooks" }]
  }
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://inranktech.com/blog#blog",
      url: "https://inranktech.com/blog",
      name: "Engineering & Growth Intelligence | Inrank Technologies",
      description:
        "35 technical playbooks on Next.js, Core Web Vitals, Technical SEO, AEO, GEO and Performance Advertising.",
      publisher: {
        "@type": "Organization",
        name: "Inrank Technologies Pvt Ltd",
        url: "https://inranktech.com"
      },
      blogPost: BLOG_ARTICLES.slice(0, 10).map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        description: a.excerpt,
        url: a.href.startsWith("/") ? `https://inranktech.com${a.href}` : a.href
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://inranktech.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://inranktech.com/blog" }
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

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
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
            SECTION 01/03: JOURNAL & PLAYBOOKS COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Engineering and Growth Intelligence">
          <SlugLine
            left="INRANK: PERSPECTIVE & BENCHMARKS"
            right="SECTION 01/03: JOURNAL"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">PERSPECTIVE &amp; BENCHMARKS</span>
                <span className="mr-mono-11">35 TECHNICAL PLAYBOOKS · BANER, PUNE</span>
              </div>

              <OverprintHeadline
                text={"Engineering & Growth\nIntelligence."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(36px, 5.4cqw, 76px)"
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
                    Data-driven strategies, enterprise web architecture, conversion mechanics and
                    performance playbooks for ambitious brands.
                  </p>

                  <div className="mr-cover-actions">
                    <a href="#playbooks" className="mr-btn mr-btn--primary">
                      <span>Browse 35 Playbooks</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Request Technical Audit</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Publication Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">PUBLICATION SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">ARCHIVE</span>
                    <span className="mr-mono-13">35 FIELD PLAYBOOKS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">TOPICS</span>
                    <span className="mr-mono-13">SEO · GEO · WEB · ADS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">FORMAT</span>
                    <span className="mr-mono-13">6–12 MIN DEEP DIVES</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AUTHORS</span>
                    <span className="mr-mono-13">SENIOR ENGINEERING POD</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">ACCESS</span>
                    <span className="mr-mono-13">OPEN ENGINEERING LOG</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: PLAYBOOK ARCHIVE & FILTERS
            ============================================================ */}
        <section className="mr-sheet-block" id="playbooks" aria-label="Playbook Archive">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Archive" right="8 Growth Disciplines" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      TECHNICAL PUBLICATIONS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Field-Tested Frameworks &amp; Benchmarks
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Every guide is written from live client production data across Pune and
                      global markets: zero generic AI filler.
                    </p>
                  </div>
                </div>

                <BlogIndexGrid articles={BLOG_ARTICLES} categories={BLOG_CATEGORIES} />
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/03: TAKE THE NEXT STEP
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Apply These Benchmarks">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: Next Step" right="Free Technical Audit" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-closing-grid">
                  <div className="mr-close-card mr-close-card--dark" data-swb-kind="box">
                    <div>
                      <span
                        className="mr-mono-11"
                        style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                      >
                        TAKE THE NEXT STEP
                      </span>
                      <h3
                        className="mr-h3"
                        style={{ color: "var(--mr-paper)", fontSize: 34 }}
                        data-swb-kind="text"
                      >
                        Want these benchmarks applied to your brand?
                      </h3>
                      <p
                        className="mr-body"
                        style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                        data-swb-kind="text"
                      >
                        Book a free 30-minute technical audit with Prasad Mhaske at our Baner
                        office or over Google Meet.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Book Free Strategy Consultation</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>

                  <div className="mr-close-card mr-close-card--light" data-swb-kind="box">
                    <div>
                      <span
                        className="mr-mono-11"
                        style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 14 }}
                      >
                        DIRECT ENGINEERING ACCESS
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 34 }} data-swb-kind="text">
                        Speak directly with an engineer, not a salesperson.
                      </h3>
                      <p className="mr-body" style={{ marginTop: 14 }} data-swb-kind="text">
                        Get an honest Core Web Vitals, SEO and paid funnel teardown within 48
                        hours.
                      </p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mr-btn mr-btn--primary"
                        style={{ width: "fit-content" }}
                      >
                        <span>Message on WhatsApp (+91 87888 23182)</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a href="tel:+918788823182" className="mr-mono-13">
                        Or call directly: +91 87888 23182
                      </a>
                    </div>
                  </div>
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
