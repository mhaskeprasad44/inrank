import type { Metadata } from "next";
import React from "react";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";
import {
  CropMarks,
  MakereadyNav,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import { WHATSAPP_URL } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Contact Inrank Technologies | Baner, Pune Engineering Lab",
  description:
    "Connect directly with Prasad Mhaske and our senior growth engineering pod in Baner, Pune. 15-minute response SLA, 48-hour technical audit, fixed-price sprints from ₹11,999.",
  alternates: {
    canonical: "https://inranktech.com/contact"
  }
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://inranktech.com/contact#contactpage",
      url: "https://inranktech.com/contact",
      name: "Contact Inrank Technologies | Baner, Pune",
      description:
        "Direct senior architect access for websites, SEO, GEO and performance marketing in Pune.",
      mainEntity: {
        "@type": "ProfessionalService",
        name: "Inrank Technologies Pvt Ltd",
        telephone: "+91-87888-23182",
        email: "contact@inranktech.com",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner Gaon, Baner",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          postalCode: "411045",
          addressCountry: "IN"
        },
        openingHours: "Mo-Sa 09:30-19:30"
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

export default function ContactPage() {
  const inquirySteps = [
    {
      num: "01",
      title: "15-Min Scoping or WhatsApp Review",
      desc: "We review your business goals, target Pune/national search terms and current website architecture."
    },
    {
      num: "02",
      title: "48-Hour Technical & SEO Audit",
      desc: "You receive a complimentary deep-dive audit analyzing speed, indexation, ranking gaps and competitors."
    },
    {
      num: "03",
      title: "Fixed-Price Sprint Proposal",
      desc: "Transparent fixed pricing (from ₹11,999), 5-7 day sprint milestones and zero hidden retainer fees."
    }
  ];

  const slaCards = [
    {
      code: "C",
      bg: "var(--mr-cyan)",
      fg: "var(--mr-ink)",
      title: "15-Minute Response SLA",
      desc: "Direct WhatsApp and phone response during studio hours (Mon–Sat, 9:30 AM – 7:30 PM IST)."
    },
    {
      code: "M",
      bg: "var(--mr-magenta)",
      fg: "var(--mr-paper)",
      title: "48-Hour Technical Audit",
      desc: "Complimentary Core Web Vitals, schema and search-gap review before you spend a rupee."
    },
    {
      code: "Y",
      bg: "var(--mr-yellow)",
      fg: "var(--mr-ink)",
      title: "Fixed-Price Sprints",
      desc: "Transparent scope starting at ₹11,999 with 100% code, asset and domain ownership."
    },
    {
      code: "K",
      bg: "var(--mr-ink)",
      fg: "var(--mr-paper)",
      title: "Direct Senior Access",
      desc: "Work directly with Prasad Mhaske and our Baner engineering pod, never junior interns."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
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
            SECTION 01/03: CONTACT COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Contact Inrank Technologies">
          <SlugLine left="INRANK: DIRECT SENIOR ARCHITECT ACCESS" right="SECTION 01/03: CONTACT" showCenterTarget />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">DIRECT SENIOR ARCHITECT ACCESS</span>
                <span className="mr-mono-11">BANER HQ, PUNE · MON–SAT 9:30 AM – 7:30 PM IST</span>
              </div>

              <OverprintHeadline
                text={"Let's Talk\nGrowth."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(44px, 6.4cqw, 92px)"
                blend="Print"
                plateA="#00AEEF"
                plateB="#EC008C"
                plateC="#FFED00"
                rest={12}
                drift={26}
                intro
                leading={0.94}
              />

              <div className="mr-cover-bottom">
                <div className="mr-cover-intro">
                  <p className="mr-lead" data-swb-kind="text">
                    Connect directly with Prasad Mhaske and our senior growth engineering pod in
                    Baner, Pune. Receive an objective technical audit of your existing site and an
                    actionable 90-day search roadmap with zero sales pitch.
                  </p>

                  <div className="mr-cover-actions">
                    <a href="#consult-form" className="mr-btn mr-btn--primary">
                      <span>Request Free Audit</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--secondary"
                    >
                      <span>WhatsApp +91 87888 23182</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Studio Contact Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">STUDIO DISPATCH</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">RESPONSE SLA</span>
                    <span className="mr-mono-13">15 MINUTES</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">PHONE / WA</span>
                    <span className="mr-mono-13">+91 87888 23182</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">EMAIL</span>
                    <span className="mr-mono-13">CONTACT@INRANKTECH.COM</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">LAB HOURS</span>
                    <span className="mr-mono-13">MON–SAT 9:30–19:30</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">ACCESS</span>
                    <span className="mr-mono-13">DIRECT SENIOR POD</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: DIRECT CHANNELS & CONSULTATION FORM
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Direct Channels and Consultation Form">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Direct Channels" right="Baner, Pune Lab" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      DIRECT SENIOR CHANNELS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Speak directly with an engineer, not a salesperson.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      No junior account managers, outsourced support, or generic slide decks. When
                      you contact Inrank, you interface directly with senior practitioners who build
                      high-performance web systems and drive organic search dominance.
                    </p>
                  </div>
                </div>

                <div className="mr-contact-grid">
                  {/* Left: Channels + Process + Local Coverage */}
                  <div className="mr-contact-left">
                    <div className="mr-contact-channels">
                      <div className="mr-channel-card" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                          PHONE &amp; WHATSAPP · FASTEST CHANNEL
                        </span>
                        <a href="tel:+918788823182" className="mr-channel-val">
                          +91 87888 23182
                        </a>
                        <p className="mr-body">
                          Direct access to Prasad Mhaske. Instant project briefing &amp; quick
                          quotation.
                        </p>
                      </div>

                      <div className="mr-channel-card" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                          DIRECT INQUIRIES EMAIL
                        </span>
                        <a href="mailto:contact@inranktech.com" className="mr-channel-val">
                          contact@inranktech.com
                        </a>
                        <p className="mr-body">
                          Formal RFPs, technical specifications and complimentary audit requests.
                        </p>
                      </div>

                      <div className="mr-channel-card" data-swb-kind="box">
                        <span className="mr-mono-11">BANER OFFICE · PUNE HQ</span>
                        <p className="mr-body" style={{ color: "var(--mr-ink)", fontWeight: 500 }}>
                          Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner
                          Gaon, Baner, Pune, Maharashtra 411045
                        </p>
                        <p className="mr-body">
                          In-person strategy reviews by appointment. Open Mon–Sat, 9:30 AM – 7:30
                          PM IST.
                        </p>
                        <a
                          href="https://maps.google.com/?q=Inrank+Technologies+Baner+Pune"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mr-mono-13"
                          style={{ marginTop: 4, display: "inline-block" }}
                        >
                          Open in Google Maps ↗
                        </a>
                      </div>
                    </div>

                    <div className="mr-inquiry-steps" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                        WHAT HAPPENS AFTER YOU INQUIRE
                      </span>
                      <div className="mr-inquiry-list">
                        {inquirySteps.map((step) => (
                          <div key={step.num} className="mr-inquiry-row">
                            <span className="mr-mono-13" style={{ color: "var(--mr-magenta)" }}>
                              {step.num}
                            </span>
                            <div>
                              <strong
                                style={{
                                  display: "block",
                                  fontFamily: "var(--font-archivo), sans-serif",
                                  fontSize: 16,
                                  color: "var(--mr-ink)"
                                }}
                              >
                                {step.title}
                              </strong>
                              <p className="mr-body" style={{ marginTop: 4 }}>
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mr-coverage-box" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                        PUNE LOCAL SERVICE COVERAGE
                      </span>
                      <p className="mr-body">
                        Baner · Balewadi High Street · Hinjewadi Phase 1-3 · Aundh · Wakad ·
                        Kothrud · Shivaji Nagar · Viman Nagar · Kharadi · Magarpatta · Bhosari &amp;
                        PCMC Industrial Belt.
                      </p>
                    </div>
                  </div>

                  {/* Right: Consultation Form */}
                  <ContactForm />
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/03: SLA & LAB GUARANTEES (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Service Level Guarantees">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: SLA & Standards" right="Zero sales fluff" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-sheet-header">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                    >
                      THE INRANK PROMISE
                    </span>
                    <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }} data-swb-kind="text">
                      Direct engineering accountability from day one.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }} data-swb-kind="text">
                      Every consultation ends with concrete technical recommendations, transparent
                      pricing and clear delivery milestones.
                    </p>
                  </div>
                </div>

                <div className="mr-standard-grid">
                  {slaCards.map((item) => (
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
      </main>

      <SiteFooter />
    </>
  );
}
