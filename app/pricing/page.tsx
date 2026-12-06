import type { Metadata } from "next";
import React from "react";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import {
  CropMarks,
  MakereadyNav,
  PreflightAccordion,
  PricingRateTabs,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { PRICING_FAQS, PRICING_TAB_GROUPS, WHATSAPP_URL } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Transparent Pricing Packages | Inrank Technologies Pune",
  description:
    "Fixed-price website sprints from ₹11,999 and zero lock-in SEO & social media retainers in Pune. 100% code & domain ownership, free 1st-year NVMe cloud hosting & SSL.",
  alternates: {
    canonical: "https://inranktech.com/pricing"
  }
};

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://inranktech.com/pricing#pricing",
      url: "https://inranktech.com/pricing",
      name: "Transparent Pricing Packages | Inrank Technologies Pune",
      description:
        "Fixed-deliverable website sprints, SEO retainers and social media growth packages with zero lock-in contracts."
    },
    {
      "@type": "FAQPage",
      mainEntity: PRICING_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a
        }
      }))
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

export default function PricingPage() {
  const guarantees = [
    {
      code: "C",
      bg: "var(--mr-cyan)",
      fg: "var(--mr-ink)",
      title: "From ₹11,999 / Sprint",
      desc: "Fixed-scope website builds launched in 5 to 15 days with zero surprise billing."
    },
    {
      code: "M",
      bg: "var(--mr-magenta)",
      fg: "var(--mr-paper)",
      title: "Zero Lock-In Retainers",
      desc: "Simple 30-day rolling SEO and Social Media retainers earned through measurable growth."
    },
    {
      code: "Y",
      bg: "var(--mr-yellow)",
      fg: "var(--mr-ink)",
      title: "100% Code & Domain",
      desc: "Full intellectual property ownership of every HTML, CSS, JS file and domain from Day 1."
    },
    {
      code: "K",
      bg: "var(--mr-ink)",
      fg: "var(--mr-paper)",
      title: "Free Year-1 Hosting",
      desc: "Every website includes NVMe Cloud Hosting & SSL for year one, then flat ₹3,999/year."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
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
            SECTION 01/05: PRICING COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Transparent Sprint Pricing">
          <SlugLine left="INRANK: SPRINT RATE CARD" right="SECTION 01/05: PRICING" showCenterTarget />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">TRANSPARENT SPRINT PRICING</span>
                <span className="mr-mono-11">BANER, PUNE · ZERO LOCK-IN RETAINERS</span>
              </div>

              <OverprintHeadline
                text={"Fixed deliverables.\nZero lock-in retainers."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(36px, 5.5cqw, 78px)"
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
                    Enterprise growth engineering shouldn&apos;t require opaque retainer contracts. We
                    deliver rapid, measurable 7-to-14 day sprints with 100% code and asset ownership
                    from Day 1.
                  </p>

                  <div className="mr-cover-actions">
                    <a href="#packages" className="mr-btn mr-btn--primary">
                      <span>View 3 Core Packages</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                    <a
                      href="https://inranktech.com/contact"
                      className="mr-btn mr-btn--secondary"
                    >
                      <span>Request Custom Scope</span>
                    </a>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Rate Card Summary" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">RATE CARD SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">STARTING SPRINT</span>
                    <span className="mr-mono-13">FROM ₹11,999</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">DELIVERY SLA</span>
                    <span className="mr-mono-13">5–15 BUSINESS DAYS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">OWNERSHIP</span>
                    <span className="mr-mono-13">100% CODE &amp; DOMAIN</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">YEAR-1 HOSTING</span>
                    <span className="mr-mono-13">FREE NVME + SSL</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">CONTRACTS</span>
                    <span className="mr-mono-13">ZERO LOCK-IN</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/05: PACKAGES & RATE TABS
            ============================================================ */}
        <section className="mr-sheet-block" id="packages" aria-label="Packages and Pricing">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/05: Rate Card" right="Web · SEO · Social" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      TRANSPARENT PACKAGES &amp; PRICING
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Fixed-Price Websites &amp; Growth Retainers. No Surprises.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Every website includes free cloud hosting, SSL, domain, business emails and
                      365 days of post-launch support. SEO and social media plans are simple monthly
                      retainers with zero lock-in contracts.
                    </p>
                  </div>
                </div>

                <PricingRateTabs groups={PRICING_TAB_GROUPS} />

                <div className="mr-addons-bar" data-swb-kind="box">
                  <div className="mr-addons-copy">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      TRANSPARENT ADD-ONS &amp; RENEWALS
                    </span>
                    <p className="mr-body" style={{ marginTop: 6 }}>
                      Extra pages: <strong>₹999/page</strong> · Hosting &amp; SSL renewal after
                      year 1: <strong>₹3,999/year</strong> · 100% Client Code &amp; Domain
                      Ownership.
                    </p>
                  </div>
                  <div className="mr-addons-actions">
                    <a href="tel:+918788823182" className="mr-btn mr-btn--secondary">
                      <span>+91 87888 23182</span>
                    </a>
                    <a
                      href="https://inranktech.com/contact"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Request Custom Proposal</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/05: SPRINT GUARANTEES (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Sprint Guarantees">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/05: Guarantees" right="Zero hidden fees" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-sheet-header">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                    >
                      THE INRANK STANDARD
                    </span>
                    <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }} data-swb-kind="text">
                      What every sprint includes by default.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }} data-swb-kind="text">
                      No bloated discovery retainers, no outsourced interns and no platform
                      lock-in. Direct senior engineering from Baner, Pune.
                    </p>
                  </div>
                </div>

                <div className="mr-standard-grid">
                  {guarantees.map((item) => (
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
            SECTION 04/05: FREQUENTLY ASKED QUESTIONS
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Pricing FAQs">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/05: Pricing FAQ" right="6 Key Answers" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      FREQUENTLY ASKED QUESTIONS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Quick answers before the call.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Everything you need to know about our fixed pricing, delivery timelines, code
                      ownership and technical retainer models.
                    </p>
                  </div>
                </div>

                <PreflightAccordion items={PRICING_FAQS} />
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 05/05: TAKE THE NEXT STEP
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Book Consultation">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 05/05: Take the next step" right="Custom growth sprint" />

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
                    <a
                      href="https://inranktech.com/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Book a Free Strategy Consultation</span>
                      <span aria-hidden="true">↗</span>
                    </a>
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
