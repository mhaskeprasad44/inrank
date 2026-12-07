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
import { CLIENT_LOGOS, WHATSAPP_URL } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "About Inrank Technologies | Baner, Pune Engineering Lab",
  description:
    "Meet Prasad Mhaske and the senior engineering team at Inrank Technologies in Baner, Pune. 5-7 day sprints, transparent pricing, zero junior account managers.",
  alternates: {
    canonical: "https://inranktech.com/about"
  }
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://inranktech.com/about#aboutpage",
      url: "https://inranktech.com/about",
      name: "About Inrank Technologies | Baner, Pune Engineering Lab",
      description:
        "Founded by Prasad Mhaske in Baner, Pune, Inrank Technologies replaces sluggish legacy agencies with direct senior engineering accountability.",
      mainEntity: {
        "@type": "Person",
        name: "Prasad Mhaske",
        jobTitle: "Founder & Lead Growth Architect",
        worksFor: {
          "@type": "ProfessionalService",
          name: "Inrank Technologies Pvt Ltd",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner Gaon, Baner",
            addressLocality: "Pune",
            addressRegion: "Maharashtra",
            postalCode: "411045",
            addressCountry: "IN"
          }
        }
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

export default function AboutPage() {
  const standards = [
    {
      code: "01",
      bg: "var(--mr-cyan)",
      fg: "var(--mr-ink)",
      title: "Direct Senior Access",
      desc: "Call or WhatsApp Prasad Mhaske directly at +91 87888 23182."
    },
    {
      code: "02",
      bg: "var(--mr-magenta)",
      fg: "var(--mr-paper)",
      title: "5-7 Day Sprint Delivery",
      desc: "Fast production turnarounds with zero bureaucratic delays."
    },
    {
      code: "03",
      bg: "var(--mr-yellow)",
      fg: "var(--mr-ink)",
      title: "100% Code Ownership",
      desc: "You own all source files, domains and advertising accounts."
    },
    {
      code: "04",
      bg: "var(--mr-ink)",
      fg: "var(--mr-paper)",
      title: "Baner Office",
      desc: "In-person consultations on Baner Road near Balewadi High Street."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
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
            SECTION 01/04: ABOUT COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="About Inrank Technologies">
          <SlugLine left="INRANK: ABOUT LAB" right="SECTION 01/04: STUDIO" showCenterTarget />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">ABOUT INRANK TECHNOLOGIES</span>
                <span className="mr-mono-11">Baner, Pune · Est. 2018</span>
              </div>

              <OverprintHeadline
                text={"Senior growth architects.\nZero junior interns."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(36px, 5.4cqw, 74px)"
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
                    Founded by Prasad Mhaske in Baner, Pune, Inrank Technologies replaces sluggish
                    legacy agencies with direct senior engineering accountability, sub-second web
                    performance and commercial revenue growth.
                  </p>

                  <div className="mr-cover-actions">
                    <a href="https://inranktech.com/contact" className="mr-btn mr-btn--primary">
                      <span>Book Lab Consultation</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/#work" className="mr-btn mr-btn--secondary">
                      <span>View Production Work</span>
                    </Link>
                  </div>

                  <div className="mr-cover-trust">
                    <Link
                      href="/hostinger-partner"
                      aria-label="Verified Hostinger Agency Partner"
                      style={{ display: "inline-flex", padding: "2px" }}
                    >
                      <img
                        src="/hostinger-partner-badge/svg/Badge_brand_dark.svg"
                        alt="Hostinger Agency Partner Badge"
                        width={120}
                        height={45}
                      />
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" data-swb-kind="box" aria-label="Lab Dossier">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Lab dossier
                    </span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Office
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Baner Office · Pune Hub
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Lead Architect
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Prasad Mhaske
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Accountability
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Direct Technical Pod
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Sprint Cadence
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      5–7 Day Delivery
                    </span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11" style={{ color: "var(--mr-ink)" }} data-swb-kind="text">
                      Outsourced
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      0% In-House Engineering
                    </span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/04: FOUNDER & ENGINEERING LAB (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" id="leadership" aria-label="Founder and Baner Office">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/04: Founder & lead architect" right="Baner Road, Pune" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-about-split">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 12 }}
                    >
                      FOUNDER &amp; LEAD ARCHITECT
                    </span>
                    <h2
                      className="mr-h2"
                      style={{ color: "var(--mr-paper)", fontSize: "clamp(38px, 5vw, 68px)" }}
                      data-swb-kind="text"
                    >
                      Prasad Mhaske &amp; The Baner Office
                    </h2>
                    <p
                      className="mr-lead"
                      style={{ color: "var(--mr-paper)", fontSize: 20, marginTop: 22 }}
                      data-swb-kind="text"
                    >
                      Traditional agencies in Pune are built around sales reps and junior interns. You
                      talk to a smooth salesperson during the pitch, but your campaign is handed off to
                      fresh graduates with zero skin in the game.
                    </p>
                    <p
                      className="mr-body"
                      style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                      data-swb-kind="text"
                    >
                      At Inrank, you interface directly with Prasad Mhaske and seasoned engineers who
                      write the code, configure the servers and optimize the ad algorithms. We deploy
                      in 5–7 day sprints, provide transparent fixed pricing and remain actively
                      accountable for client P&amp;L growth.
                    </p>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mr-btn mr-btn--light"
                      >
                        <span>Message Prasad Mhaske ↗</span>
                      </a>
                      <Link href="/services" className="mr-btn mr-btn--light-outline">
                        <span>Explore All 27 Services →</span>
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <img
                      src="/images/lead-growth-engineer.jpg"
                      alt="Prasad Mhaske: Founder & Lead Growth Architect at Inrank Technologies"
                      width={520}
                      height={390}
                      className="mr-about-photo"
                    />
                    <img
                      src="/img/photography/vinove-team-collaboration-hd.webp"
                      alt="Inrank Technologies Senior Engineering Collaboration"
                      width={520}
                      height={320}
                      className="mr-about-photo"
                    />
                  </div>
                </div>

                <div className="mr-stats-grid" data-swb-kind="box">
                  <div className="mr-stat-cell">
                    <div className="mr-stat-num" data-swb-kind="text">
                      50+
                    </div>
                    <div className="mr-stat-label" data-swb-kind="text">
                      Pune Deployments
                    </div>
                  </div>
                  <div className="mr-stat-cell">
                    <div className="mr-stat-num" data-swb-kind="text">
                      4.9★
                    </div>
                    <div className="mr-stat-label" data-swb-kind="text">
                      Client Rating
                    </div>
                  </div>
                  <div className="mr-stat-cell">
                    <div className="mr-stat-num" data-swb-kind="text">
                      0%
                    </div>
                    <div className="mr-stat-label" data-swb-kind="text">
                      Outsourced Work
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/04: THE INRANK STANDARD + CLIENT MARQUEE
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="The Inrank Standard">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/04: The Inrank standard" right="Engineering commitments" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      OPERATING GUARANTEES
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      The Inrank Standard.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Every sprint and growth retainer operates on four non-negotiable standards.
                    </p>
                  </div>
                </div>

                <div className="mr-standard-grid">
                  {standards.map((st) => (
                    <div key={st.code} className="mr-standard-card" data-swb-kind="box">
                      <div
                        className="mr-plate-swatch"
                        style={{ backgroundColor: st.bg, color: st.fg }}
                      >
                        {st.code}
                      </div>
                      <div>
                        <h3 className="mr-h4" style={{ marginBottom: 6 }} data-swb-kind="text">
                          {st.title}
                        </h3>
                        <p className="mr-body" style={{ fontSize: 15 }} data-swb-kind="text">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Trusted Client Logo Strip */}
                <div className="mr-marquee-mask" style={{ marginTop: 12 }}>
                  <div className="mr-marquee-track mr-marquee-track--single">
                    {CLIENT_LOGOS.map((logo, i) => (
                      <div key={`${logo.alt}-${i}`} className="mr-client-logo">
                        <img src={logo.src} alt={logo.alt} loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 04/04: TAKE THE NEXT STEP
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Contact Inrank Lab">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/04: Take the next step" right="Direct consultation" />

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
                        BANER ROAD · PUNE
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
