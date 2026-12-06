import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import WorkPortfolioGrid from "@/components/WorkPortfolioGrid";
import {
  CropMarks,
  MakereadyNav,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { WHATSAPP_URL, WORK_PORTFOLIO } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Our Work & Production Web Deployments | Inrank Technologies Pune",
  description:
    "Explore 10 verified live web deployments delivered by Inrank Technologies in Baner, Pune across Healthcare, Manufacturing, E-Commerce, Finance and Education.",
  alternates: {
    canonical: "https://inranktech.com/work"
  }
};

const workJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://inranktech.com/work#work",
      url: "https://inranktech.com/work",
      name: "Our Work & Production Web Deployments | Inrank Technologies Pune",
      description:
        "10 verified production web deployments engineered for sub-second Core Web Vitals, Google 3-Pack prominence and inbound leads.",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: WORK_PORTFOLIO.length,
        itemListElement: WORK_PORTFOLIO.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: item.liveUrl
        }))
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

export default function WorkPage() {
  const proofHighlights = [
    {
      code: "C",
      bg: "var(--mr-cyan)",
      fg: "var(--mr-ink)",
      title: "+340% Inquiries",
      desc: "Grey To The Green eco-luxury D2C storefront and B2B distributor portal."
    },
    {
      code: "M",
      bg: "var(--mr-magenta)",
      fg: "var(--mr-paper)",
      title: "+314% Industrial RFQs",
      desc: "CyTOS Machines sub-second React architecture and technical B2B SEO."
    },
    {
      code: "Y",
      bg: "var(--mr-yellow)",
      fg: "var(--mr-ink)",
      title: "99 Lighthouse Score",
      desc: "Fludio Water Solutions architectural fountain catalog & quotation builder."
    },
    {
      code: "K",
      bg: "var(--mr-ink)",
      fg: "var(--mr-paper)",
      title: "4.8x Lead Flow",
      desc: "HCPNest dual-sided clinical staffing portal with 4-day placement turnaround."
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
            SECTION 01/04: PRODUCTION WEB DEPLOYMENTS COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Production Web Deployments">
          <SlugLine
            left="INRANK: PRODUCTION WEB DEPLOYMENTS"
            right="SECTION 01/04: OUR WORK"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">PRODUCTION WEB DEPLOYMENTS</span>
                <span className="mr-mono-11">10 VERIFIED LIVE CASES · BANER, PUNE</span>
              </div>

              <OverprintHeadline
                text={"Real websites.\nBuilt for commercial dominance."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(36px, 5.2cqw, 74px)"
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
                    Explore 10 verified live web deployments delivered by our Baner office. Every
                    project is custom-coded for sub-second Core Web Vitals, Google 3-Pack
                    prominence and qualified inbound leads.
                  </p>

                  <div className="mr-cover-actions">
                    <a href="#deployments" className="mr-btn mr-btn--primary">
                      <span>Explore 10 Live Cases</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Book Similar Sprint</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Portfolio Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">PORTFOLIO SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">DEPLOYMENTS</span>
                    <span className="mr-mono-13">50+ PRODUCTION SITES</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">FOOTPRINT</span>
                    <span className="mr-mono-13">PUNE &amp; GLOBAL PORTALS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">ARCHITECTURE</span>
                    <span className="mr-mono-13">100% CUSTOM CODE</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">SPEED TARGET</span>
                    <span className="mr-mono-13">SUB-SECOND LOAD</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">FEATURED CASES</span>
                    <span className="mr-mono-13">10 LIVE DEPLOYMENTS</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/04: VERIFIED DEPLOYMENTS & SECTOR FILTER
            ============================================================ */}
        <section className="mr-sheet-block" id="deployments" aria-label="Verified Deployments">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/04: Verified Deployments" right="5 Industry Sectors" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      PROVEN REVENUE IMPACT
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Verified Deployments &amp; Production Web Work
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Inspect how Inrank approaches technical diagnosis, execution standards and
                      measurable commercial outcomes for industry leaders.
                    </p>
                  </div>
                </div>

                <WorkPortfolioGrid projects={WORK_PORTFOLIO} />
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/04: OUTCOME HIGHLIGHTS (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Commercial Outcomes">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/04: Outcomes" right="Commercial Impact" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-sheet-header">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                    >
                      MEASURABLE PERFORMANCE
                    </span>
                    <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }} data-swb-kind="text">
                      Engineered for speed, rankings and qualified pipeline.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }} data-swb-kind="text">
                      Every deployment is benchmarked on Google Core Web Vitals, schema integrity
                      and direct commercial lead attribution.
                    </p>
                  </div>
                </div>

                <div className="mr-standard-grid">
                  {proofHighlights.map((item) => (
                    <div key={item.title} className="mr-standard-card" data-swb-kind="box">
                      <span
                        className="mr-badge-sq"
                        style={{ backgroundColor: item.bg, color: item.fg }}
                      >
                        {item.code}
                      </span>
                      <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 24 }}>
                        {item.title}
                      </h3>
                      <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 04/04: TAKE THE NEXT STEP
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Start Similar Project">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/04: Take the next step" right="Custom growth sprint" />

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
                        Ready to engineer similar growth for your brand?
                      </h3>
                      <p
                        className="mr-body"
                        style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                        data-swb-kind="text"
                      >
                        Talk directly to our senior growth engineering pod about your business
                        goals, target keywords and market expansion.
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
