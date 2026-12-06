import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import {
  CropMarks,
  MakereadyNav,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { GROWTH_PILLARS, SERVICE_PILLARS_FULL, WHATSAPP_URL } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "All 27 Services & 4 Growth Pillars | Inrank Technologies Pune",
  description:
    "Explore all 27 specialized growth engineering services across our 4 foundational pillars: Search Engine Discovery, High-Performance Web, Paid Ads and Brand & CRO.",
  alternates: {
    canonical: "https://inranktech.com/services"
  },
  openGraph: {
    type: "website",
    url: "https://inranktech.com/services",
    title: "All 27 Services & 4 Growth Pillars | Inrank Technologies Pune",
    description:
      "27 specialized digital marketing, SEO, GEO, web engineering and CRO services delivered by Inrank Technologies in Baner, Pune."
  }
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://inranktech.com/services#services",
      url: "https://inranktech.com/services",
      name: "All 27 Services & 4 Growth Pillars | Inrank Technologies Pune",
      description:
        "27 specialized digital marketing, SEO, GEO, web engineering and CRO services delivered by Inrank Technologies in Baner, Pune.",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 27,
        itemListElement: SERVICE_PILLARS_FULL.flatMap((pillar) => pillar.services).map(
          (srv, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: srv.title,
            url: `https://inranktech.com${srv.href}`
          })
        )
      }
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

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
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
            SECTION 01/07: SERVICES ARSENAL COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Full-Stack Growth Arsenal">
          <SlugLine left="INRANK: FULL ARSENAL" right="SECTION 01/07: 27 SERVICES" showCenterTarget />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">FULL-STACK GROWTH ARSENAL</span>
                <span className="mr-mono-11">4 Accountable Pillars · 27 Capabilities</span>
              </div>

              <OverprintHeadline
                text={"27 specialized services.\n4 accountable growth pillars."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(34px, 5.1cqw, 70px)"
                blend="Print"
                plateA="#00AEEF"
                plateB="#EC008C"
                plateC="#FFED00"
                rest={12}
                drift={26}
                intro
                leading={0.95}
              />

              <div className="mr-cover-bottom">
                <div className="mr-cover-intro">
                  <p className="mr-lead" data-swb-kind="text">
                    We replaced sluggish, fragmented agencies with an accountable technical team. Every
                    service is delivered with direct senior engineering, transparent fixed pricing and
                    verified revenue targets.
                  </p>

                  <div className="mr-cover-actions">
                    <Link href="/contact" className="mr-btn mr-btn--primary">
                      <span>Request Custom Proposal</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <a href="#pillars-overview" className="mr-btn mr-btn--secondary">
                      <span>Browse Pillars Below</span>
                    </a>
                  </div>
                </div>

                <aside className="mr-ticket" data-swb-kind="box" aria-label="Arsenal Spec Ticket">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Service spec
                    </span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Total Scope
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      27 Specialized Services
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Plates
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Search, Web, Ads &amp; CRO
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Architecture
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      4 Growth Pillars
                    </span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11" style={{ color: "var(--mr-ink)" }} data-swb-kind="text">
                      Delivery
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Direct Senior Engineers
                    </span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/07: 4 ACCOUNTABLE GROWTH PILLARS OVERVIEW
            ============================================================ */}
        <section className="mr-sheet-block" id="pillars-overview" aria-label="4 Growth Pillars">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/07: Accountable growth pillars" right="Jump to discipline" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      4 INTEGRATED PLATES
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Accountable Growth Pillars.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Select any pillar below to inspect all individual engineering services and deliverables.
                    </p>
                  </div>
                </div>

                <div className="mr-pillars-grid">
                  {GROWTH_PILLARS.map((pl, idx) => {
                    const isFeat = !!pl.featured;
                    return (
                      <a
                        key={pl.kicker}
                        href={`#pillar-${idx + 1}`}
                        className={`mr-pillar-card ${isFeat ? "mr-pillar-card--featured" : ""}`}
                        data-swb-kind="box"
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span
                            className="mr-mono-11"
                            style={{ color: isFeat ? "var(--mr-yellow)" : "var(--mr-ink-muted)" }}
                          >
                            {pl.kicker}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-anton)",
                              fontSize: 30,
                              lineHeight: 1,
                              color: isFeat ? "var(--mr-yellow)" : "var(--mr-ink)"
                            }}
                          >
                            {pl.stat}
                          </span>
                        </div>
                        <h3 className="mr-h4" style={isFeat ? { color: "var(--mr-paper)" } : undefined}>
                          {pl.title}
                        </h3>
                        <p
                          className="mr-mono-11"
                          style={{ color: isFeat ? "var(--mr-dark-muted)" : "var(--mr-ink-muted)" }}
                        >
                          {pl.sub} ↓
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SHEETS 03/07 TO 06/07: ALL 4 PILLARS & ALL 27 SERVICES
            ============================================================ */}
        {SERVICE_PILLARS_FULL.map((pillar, idx) => {
          const isDark = !!pillar.darkSheet;
          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className="mr-sheet-block"
              aria-label={pillar.title}
            >
              <SheetMotion className="mr-sheet-block">
                <SlugLine
                  left={`Sheet 0${idx + 3}/07: ${pillar.kicker} (${pillar.code})`}
                  right={pillar.countLabel}
                />

                <div className="mr-paper-wrap">
                  <CropMarks />
                  <div className={`mr-sheet ${isDark ? "mr-sheet--dark" : ""}`}>
                    <div className="mr-sheet-header">
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                          <span
                            className="mr-plate-swatch"
                            style={{ backgroundColor: pillar.accentBg, color: pillar.accentFg }}
                          >
                            {pillar.code}
                          </span>
                          <span
                            className="mr-mono-11"
                            style={{ color: isDark ? "var(--mr-yellow)" : "var(--mr-magenta)" }}
                          >
                            {pillar.kicker} · {pillar.statBadge}
                          </span>
                        </div>
                        <h2
                          className="mr-h2"
                          style={{
                            color: isDark ? "var(--mr-paper)" : "var(--mr-ink)",
                            fontSize: "clamp(38px, 4.8vw, 66px)"
                          }}
                          data-swb-kind="text"
                        >
                          {pillar.title}
                        </h2>
                      </div>
                      <div className="mr-sheet-aside">
                        <p
                          className="mr-body"
                          style={{ color: isDark ? "var(--mr-dark-muted)" : "var(--mr-ink-body)" }}
                          data-swb-kind="text"
                        >
                          {pillar.desc}
                        </p>
                      </div>
                    </div>

                    <div className="mr-service-cards-3">
                      {pillar.services.map((srv) => (
                        <article key={srv.href} className="mr-service-box" data-swb-kind="box">
                          <div>
                            <div className="mr-service-head">
                              <span
                                className="mr-service-badge"
                                style={{
                                  backgroundColor: pillar.accentBg,
                                  color: pillar.accentFg
                                }}
                              >
                                {srv.idx}
                              </span>
                              <span
                                className="mr-mono-11"
                                style={isDark ? { color: "var(--mr-dark-muted)" } : undefined}
                              >
                                PLATE {pillar.code}
                              </span>
                            </div>

                            <h3
                              className="mr-h4"
                              style={{
                                marginTop: 14,
                                marginBottom: 10,
                                color: isDark ? "var(--mr-paper)" : "var(--mr-ink)"
                              }}
                              data-swb-kind="text"
                            >
                              {srv.title}
                            </h3>

                            <p
                              className="mr-body"
                              style={{
                                fontSize: 15,
                                color: isDark ? "var(--mr-dark-muted)" : "var(--mr-ink-body)"
                              }}
                              data-swb-kind="text"
                            >
                              {srv.desc}
                            </p>
                          </div>

                          <div>
                            <div className="mr-service-tag-row">
                              {srv.tags.map((tag) => (
                                <span key={tag} className="mr-service-tag-chip">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <Link
                              href={srv.href}
                              className="mr-mono-11"
                              style={{
                                color: isDark ? "var(--mr-yellow)" : "var(--mr-ink)",
                                borderBottom: `1px solid ${isDark ? "var(--mr-yellow)" : "var(--mr-ink)"}`
                              }}
                            >
                              Explore Service →
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>

                <ColourBarLine label={isDark ? "Inrank: Engineering Standard" : "Inrank: SEO · WEB · ADS · CRO"} />
              </SheetMotion>
            </section>
          );
        })}

        {/* ============================================================
            SECTION 07/07: TAKE THE NEXT STEP
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Request Custom Proposal">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 07/07: Take the next step" right="Custom growth sprint" />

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
                      <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 34 }} data-swb-kind="text">
                        Ready to engineer similar growth for your brand?
                      </h3>
                      <p className="mr-body" style={{ color: "var(--mr-dark-muted)", marginTop: 14 }} data-swb-kind="text">
                        Talk directly to our senior growth engineering pod about your business goals,
                        target keywords and market expansion.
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
