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
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { WHATSAPP_URL, WORK_PORTFOLIO } from "@/lib/siteData";
import { CASE_STUDY_REPORTS } from "@/lib/caseStudyData";

export function generateStaticParams() {
  return WORK_PORTFOLIO.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PORTFOLIO.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Work | Inrank Technologies" };
  }
  return {
    title: `${project.brandName}: Work & Results | Inrank Technologies`,
    description: project.roiSummary,
    alternates: {
      canonical: `https://inranktech.com/work/${project.slug}`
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

export default async function IndividualWorkPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = WORK_PORTFOLIO.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = WORK_PORTFOLIO[index];
  const nextProject = WORK_PORTFOLIO[(index + 1) % WORK_PORTFOLIO.length];
  const report = CASE_STUDY_REPORTS[project.slug];

  const workJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `https://inranktech.com/work/${project.slug}#work`,
        url: `https://inranktech.com/work/${project.slug}`,
        name: `${project.brandName}: ${project.sector}`,
        description: project.roiSummary,
        creator: {
          "@type": "Organization",
          name: "Inrank Technologies Pvt Ltd",
          url: "https://inranktech.com"
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://inranktech.com/" },
          { "@type": "ListItem", position: 2, name: "Work", item: "https://inranktech.com/work" },
          {
            "@type": "ListItem",
            position: 3,
            name: project.brandName,
            item: `https://inranktech.com/work/${project.slug}`
          }
        ]
      }
    ]
  };

  const plates = [
    {
      code: "C",
      bg: "var(--mr-cyan)",
      fg: "var(--mr-ink)",
      title: "Semantic HTML5 & CSS Grid",
      desc: "Accessible document outlines, semantic heading hierarchies (H1–H3) and CSS Grid responsive layouts."
    },
    {
      code: "M",
      bg: "var(--mr-magenta)",
      fg: "var(--mr-paper)",
      title: "Zero-Bloat JS Architecture",
      desc: "Instant drawer menus, filter tabs and modal wizards powered by lightweight native browser APIs."
    },
    {
      code: "Y",
      bg: "var(--mr-yellow)",
      fg: "var(--mr-ink)",
      title: "Sub-Second Asset Pipeline",
      desc: "Next-gen WebP/AVIF imagery, pre-connected Google fonts and inline critical CSS for instantaneous paint."
    },
    {
      code: "K",
      bg: "var(--mr-ink)",
      fg: "var(--mr-paper)",
      title: "Responsive Ergonomics",
      desc: "Thumb-friendly tap targets (>48px), sticky action bars and zero horizontal overflow on all screen sizes."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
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
            SECTION 01/04: JOB SHEET (UNIFIED WORK + CASE STUDY)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label={project.brandName}>
          <SlugLine
            left={`INRANK: CASE STUDY ${project.jobNo}`}
            right="SECTION 01/04: JOB SHEET"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <Link href="/work" className="mr-mono-13" style={{ textDecoration: "none" }}>
                  ← BACK TO ALL WORK
                </Link>
                <span className="mr-mono-11">
                  {project.sector} · {project.jobNo}
                </span>
              </div>

              <OverprintHeadline
                text={project.brandName}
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
                    {project.subtitle}
                  </p>

                  <div className="mr-cover-actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Visit Live Website</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Book Similar Sprint</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Production Job Sheet" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">JOB SHEET · {project.jobNo}</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">VERTICAL</span>
                    <span className="mr-mono-13">{project.sector}</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">DELIVERABLES</span>
                    <span className="mr-mono-13">UI/UX · SYSTEM · SEO</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">PRIMARY FONT</span>
                    <span className="mr-mono-13">{project.fontFamily}</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">ENGINEERED BY</span>
                    <span className="mr-mono-13">INRANK 2.0 POD</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">OUTCOME</span>
                    <span className="mr-mono-13">{project.metric}</span>
                  </div>
                </aside>
              </div>

              <div className="mr-work-plate-hero" data-swb-kind="box">
                <img src={project.img} alt={`${project.brandName} Visual Showcase`} />
              </div>

              {report && (
                <div className="mr-work-kpis" aria-label="Verified Production Benchmarks">
                  {report.benchmarks.map((b) => (
                    <div key={b.label} className="mr-hero-metric" data-swb-kind="box">
                      <span className="mr-hero-metric-num">{b.after}</span>
                      <span className="mr-hero-metric-label">
                        {b.label} · {b.delta}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/04: BRIEF, CASE STUDY & DESIGN SYSTEM
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Brief, Results and Design System">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/04: Brief, ROI & System" right={project.jobNo} />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                {/* Commercial Bottleneck & Bottom-Line ROI */}
                <div className="mr-brief-grid">
                  <div className="mr-brief-col" data-swb-kind="box">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      01 / WHERE IT STARTED · THE COMMERCIAL BOTTLENECK
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 28, marginTop: 8 }}>
                      {project.vertical}
                    </h2>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      {report ? report.bottleneck : project.desc}
                    </p>
                    {report && (
                      <ul className="mr-scope-list">
                        {report.scope.map((item) => (
                          <li key={item}>
                            <span style={{ color: "var(--mr-magenta)", fontWeight: 700 }}>✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mr-brief-col" data-swb-kind="box">
                    <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                      02 / WHAT WE CHANGED · COMMERCIAL ROI IMPACT
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 28, marginTop: 8 }}>
                      Verified Pipeline &amp; Revenue Outcome
                    </h2>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      {report ? report.bottomLine : project.roiSummary}
                    </p>
                    <div className="mr-outcome-stats">
                      <div className="mr-outcome-stat">
                        <span className="mr-outcome-num">{project.metric}</span>
                        <span className="mr-mono-11">PRIMARY IMPACT</span>
                      </div>
                      <div className="mr-outcome-stat">
                        <span className="mr-outcome-num">{project.secondaryMetric}</span>
                        <span className="mr-mono-11">VERIFIED BENCHMARK</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4-Tier Growth Architecture */}
                {report && (
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                      ENGINEERED TRANSFORMATION
                    </span>
                    <h3 className="mr-h3" style={{ fontSize: 28, marginBottom: 18 }}>
                      The 4-Tier Inrank Growth Architecture
                    </h3>

                    <div className="mr-swatch-grid">
                      {report.tiers.map((t) => (
                        <div key={t.tier} className="mr-type-card" data-swb-kind="box">
                          <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                            {t.tier}
                          </span>
                          <strong
                            style={{
                              fontFamily: "var(--font-archivo), sans-serif",
                              fontSize: 17,
                              color: "var(--mr-ink)"
                            }}
                          >
                            {t.title}
                          </strong>
                          <p className="mr-body" style={{ fontSize: 13 }}>
                            {t.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Science Tokens */}
                <div>
                  <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                    VISUAL IDENTITY ARCHITECTURE
                  </span>
                  <h3 className="mr-h3" style={{ fontSize: 28, marginBottom: 18 }}>
                    Design System &amp; Color Science Tokens
                  </h3>

                  <div className="mr-swatch-grid">
                    {project.colors.map((swatch) => (
                      <div key={swatch.hex} className="mr-swatch-card" data-swb-kind="box">
                        <div
                          className="mr-swatch-chip"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <div className="mr-swatch-meta">
                          <span className="mr-mono-13">{swatch.name}</span>
                          <span className="mr-mono-11">{swatch.hex.toUpperCase()}</span>
                          <p className="mr-body" style={{ fontSize: 13, marginTop: 4 }}>
                            {swatch.usage}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography Architecture */}
                <div>
                  <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                    PRODUCTION TYPOGRAPHY ARCHITECTURE
                  </span>
                  <h3 className="mr-h3" style={{ fontSize: 28, marginBottom: 18 }}>
                    Native Website Font: {project.fontFamily}
                  </h3>

                  <div className="mr-type-grid">
                    {project.typography.map((t) => (
                      <div key={t.role} className="mr-type-card" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                          {t.role}
                        </span>
                        <strong
                          style={{
                            fontFamily: "var(--font-archivo), sans-serif",
                            fontSize: 17,
                            color: "var(--mr-ink)"
                          }}
                        >
                          {t.spec}
                        </strong>
                        <p className="mr-mono-11" style={{ color: "var(--mr-ink)" }}>
                          {t.sample}
                        </p>
                        <p className="mr-body" style={{ fontSize: 13 }}>
                          {t.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Proofed, not presented Quote */}
                <div className="mr-case-quote" data-swb-kind="box">
                  <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                    PROOFED, NOT PRESENTED · ★★★★★
                  </span>
                  <blockquote className="mr-quote-text">&ldquo;{project.quote}&rdquo;</blockquote>
                  <span className="mr-mono-13">
                    {project.quoteAuthor}: {project.quoteOrg}
                  </span>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/04: EMPIRICAL PROOF & PLATES (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Before and After Benchmarks">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/04: Empirical Proof & Plates" right="Verified CrUX & GA4" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-sheet-header">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                    >
                      EMPIRICAL PROOF · BEFORE VS. AFTER
                    </span>
                    <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }} data-swb-kind="text">
                      Production Benchmarks &amp; Engineering Plates
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }} data-swb-kind="text">
                      Hard data verified via Google Search Console, Google Analytics 4 telemetry
                      and Chrome User Experience (CrUX) field reports.
                    </p>
                  </div>
                </div>

                {report && (
                  <div className="mr-bench-grid">
                    {report.benchmarks.map((b) => (
                      <div key={b.label} className="mr-bench-card" data-swb-kind="box">
                        <div className="mr-bench-head">
                          <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 22 }}>
                            {b.label}
                          </h3>
                          <span className="mr-bench-delta">{b.delta}</span>
                        </div>
                        <div className="mr-bench-pair">
                          <div>
                            <span className="mr-mono-11" style={{ color: "var(--mr-dark-muted)" }}>
                              PRE-ENGAGEMENT
                            </span>
                            <div className="mr-bench-val mr-bench-val--before">{b.before}</div>
                          </div>
                          <div>
                            <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                              PRODUCTION
                            </span>
                            <div className="mr-bench-val mr-bench-val--after">{b.after}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-cyan)", display: "block", marginBottom: 8 }}
                    >
                      PRODUCTION SPECIFICATION
                    </span>
                    <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 28 }}>
                      Frontend Engineering &amp; Core Web Vitals Plates
                    </h3>
                  </div>

                  <div className="mr-standard-grid">
                    {plates.map((plate) => (
                      <div key={plate.title} className="mr-standard-card" data-swb-kind="box">
                        <span
                          className="mr-badge-sq"
                          style={{ backgroundColor: plate.bg, color: plate.fg }}
                        >
                          {plate.code}
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 20 }}>
                            {plate.title}
                          </h3>
                          <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }}>
                            {plate.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 04/04: NEXT WORK & LET'S GO TO PRESS
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Next Work and Consultation">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/04: Next work" right={nextProject.jobNo} />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-next-job-card" data-swb-kind="box">
                  <div className="mr-next-job-info">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      NEXT WORK IN QUEUE · {nextProject.jobNo}
                    </span>
                    <h2 className="mr-h2" style={{ fontSize: 44 }} data-swb-kind="text">
                      {nextProject.brandName}
                    </h2>
                    <p className="mr-body">{nextProject.subtitle}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
                      <Link href={`/work/${nextProject.slug}`} className="mr-btn mr-btn--primary">
                        <span>View Work</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                      <Link href="/work" className="mr-btn mr-btn--secondary">
                        <span>All 10 Deployments</span>
                      </Link>
                    </div>
                  </div>

                  <Link href={`/work/${nextProject.slug}`} className="mr-next-job-thumb">
                    <img src={nextProject.img} alt={nextProject.brandName} />
                  </Link>
                </div>

                <div className="mr-closing-grid">
                  <div className="mr-close-card mr-close-card--dark" data-swb-kind="box">
                    <div>
                      <span
                        className="mr-mono-11"
                        style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                      >
                        LET&apos;S GO TO PRESS
                      </span>
                      <h3
                        className="mr-h3"
                        style={{ color: "var(--mr-paper)", fontSize: 34 }}
                        data-swb-kind="text"
                      >
                        Ready to build an authoritative digital presence?
                      </h3>
                      <p
                        className="mr-body"
                        style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                        data-swb-kind="text"
                      >
                        Schedule an executive design &amp; frontend architecture review with Prasad
                        Mhaske at our Baner office.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Book Free Design Consultation</span>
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
                        We will audit your current UX, evaluate mobile speed and design a custom
                        high-conversion UI framework.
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
