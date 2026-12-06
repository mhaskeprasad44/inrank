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
import { SERVICE_PILLARS_FULL, WHATSAPP_URL } from "@/lib/siteData";
import { FULL_SERVICE_PAGES } from "@/lib/servicesData";

export function generateStaticParams() {
  return FULL_SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const srv = FULL_SERVICE_PAGES.find((s) => s.slug === slug);
  if (!srv) {
    return { title: "Service | Inrank Technologies Pune" };
  }

  const canonical = `https://inranktech.com/services/${srv.slug}`;
  return {
    title: `${srv.h1} | Inrank Technologies Pune`,
    description: srv.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: `${srv.h1} | Inrank Technologies Pune`,
      description: srv.description,
      images: [{ url: srv.heroImg, alt: srv.h1 }]
    },
    twitter: {
      card: "summary_large_image",
      title: `${srv.h1} | Inrank Technologies Pune`,
      description: srv.description,
      images: [srv.heroImg]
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

export default async function IndividualServicePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const srv = FULL_SERVICE_PAGES.find((s) => s.slug === slug);
  if (!srv) notFound();

  const pillar = SERVICE_PILLARS_FULL.find((p) =>
    p.services.some((item) => item.href === `/services/${srv.slug}`)
  );
  const relatedServices = (pillar?.services || SERVICE_PILLARS_FULL[0].services)
    .filter((item) => item.href !== `/services/${srv.slug}`)
    .slice(0, 3);

  const canonical = `https://inranktech.com/services/${srv.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: srv.h1,
        serviceType: srv.h1,
        description: srv.description,
        url: canonical,
        provider: {
          "@type": "ProfessionalService",
          name: "Inrank Technologies Pvt Ltd",
          url: "https://inranktech.com",
          telephone: "+91-87888-23182",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner Gaon, Baner",
            addressLocality: "Pune",
            addressRegion: "Maharashtra",
            postalCode: "411045",
            addressCountry: "IN"
          }
        },
        areaServed: ["Pune", "Mumbai", "Maharashtra", "India", "Global"]
      },
      ...(srv.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: srv.faqs.map((item) => ({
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
          { "@type": "ListItem", position: 2, name: "Services", item: "https://inranktech.com/services" },
          { "@type": "ListItem", position: 3, name: srv.h1, item: canonical }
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
            SECTION 01/03: SERVICE SPEC COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label={srv.h1}>
          <SlugLine
            left={`INRANK: ${pillar ? pillar.title.toUpperCase() : "GROWTH CAPABILITY"}`}
            right="SECTION 01/03: SERVICE SPEC"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <Link href="/services" className="mr-mono-13" style={{ textDecoration: "none" }}>
                  ← BACK TO ALL 27 SERVICES
                </Link>
                <span className="mr-mono-11">
                  {pillar ? pillar.kicker : "BANER, PUNE"} · FIXED SPRINT DELIVERY
                </span>
              </div>

              <OverprintHeadline
                text={srv.h1}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(32px, 4.8cqw, 68px)"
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
                    {srv.description}
                  </p>

                  <div className="mr-cover-actions">
                    <Link href="/contact" className="mr-btn mr-btn--primary">
                      <span>Request Custom Proposal</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <Link href="/pricing" className="mr-btn mr-btn--secondary">
                      <span>View Transparent Pricing</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Service Delivery Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">SERVICE SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">DELIVERY POD</span>
                    <span className="mr-mono-13">SENIOR ENGINEERS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">TURNAROUND</span>
                    <span className="mr-mono-13">5–14 DAY SPRINT</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">SPEED SLA</span>
                    <span className="mr-mono-13">SUB-1.2S LCP + SCHEMA</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AI MANIFEST</span>
                    <a href="/llms.txt" className="mr-mono-13" style={{ textDecoration: "underline" }}>
                      /LLMS.TXT VERIFIED
                    </a>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">OWNERSHIP</span>
                    <span className="mr-mono-13">100% CLIENT-OWNED</span>
                  </div>
                </aside>
              </div>

              <div className="mr-work-plate-hero" data-swb-kind="box">
                <img src={srv.heroImg} alt={srv.h1} />
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: EXECUTION SCOPE, DELIVERABLES & AEO FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Service Execution Scope">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Execution Scope" right="Deliverables & FAQ" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                {/* Direct Answer / Executive Summary */}
                <div className="mr-brief-grid">
                  <div className="mr-brief-col" data-swb-kind="box">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      DIRECT ANSWER / EXECUTIVE SUMMARY
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 26, marginTop: 8 }}>
                      How Inrank Delivers {srv.h1}
                    </h2>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      {srv.executiveSummary}
                    </p>
                  </div>

                  <div
                    className="mr-brief-col"
                    style={{ backgroundColor: "var(--mr-paper)", borderColor: "var(--mr-ink)" }}
                    data-swb-kind="box"
                  >
                    <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                      THE INRANK STANDARD
                    </span>
                    <h3 className="mr-h3" style={{ fontSize: 24, marginTop: 8 }}>
                      Zero Lock-In. Direct Senior Access.
                    </h3>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      Every engagement in Baner, Pune includes 100% code and asset ownership,
                      structured JSON-LD schema for Google &amp; AI citations and direct WhatsApp
                      access to Prasad Mhaske.
                    </p>
                  </div>
                </div>

                {/* Extracted Sections */}
                {srv.sections.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                    {srv.sections.map((sec, idx) => (
                      <div key={sec.heading} className="mr-article-prose" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                          {String(idx + 1).padStart(2, "0")} / CAPABILITY BREAKDOWN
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

                {/* AEO FAQ Section */}
                {srv.faqs.length > 0 && (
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
                    <PreflightAccordion items={srv.faqs} />
                  </div>
                )}
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/03: RELATED CAPABILITIES & CONSULTATION
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Related Capabilities and Consultation">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: Next Step" right="Related Services" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div>
                  <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                    RELATED CAPABILITIES
                  </span>
                  <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                    Explore More Services in This Pillar
                  </h2>
                  <div className="mr-service-cards-3">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.title}
                        href={rel.href}
                        className="mr-service-detail-card"
                        style={{ textDecoration: "none" }}
                        data-swb-kind="box"
                      >
                        <div className="mr-service-detail-top">
                          <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                            {rel.idx}
                          </span>
                          <span className="mr-mono-13">→</span>
                        </div>
                        <h3 className="mr-h3" style={{ fontSize: 22 }}>
                          {rel.title}
                        </h3>
                        <p className="mr-body" style={{ fontSize: 14 }}>
                          {rel.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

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
                        Ready to deploy {srv.h1}?
                      </h3>
                      <p
                        className="mr-body"
                        style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                        data-swb-kind="text"
                      >
                        Talk directly to our senior growth engineering pod in Baner, Pune about
                        scope, timeline and fixed-price deliverables.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Book a Free Strategy Consultation</span>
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
                        Schedule a 30-minute direct technical consultation with Prasad Mhaske at our
                        Baner office or over Google Meet.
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
