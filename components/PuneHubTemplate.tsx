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
import type { PuneLandingData } from "@/lib/punePagesData";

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

export default function PuneHubTemplate({
  data,
  kicker,
  heroImg,
  siblingHref,
  siblingLabel,
  scope = "pune",
  secondaryHref,
  secondaryLabel
}: {
  data: PuneLandingData;
  kicker: string;
  heroImg: string;
  siblingHref: string;
  siblingLabel: string;
  scope?: "pune" | "india";
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  const isIndia = scope === "india";
  const canonical = `https://inranktech.com/${data.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${canonical}#localservice`,
        name: "Inrank Technologies Pvt Ltd",
        url: canonical,
        image: `https://inranktech.com${heroImg}`,
        telephone: "+91-87888-23182",
        email: "contact@inranktech.com",
        priceRange: "₹11,999 - ₹49,999",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner Gaon, Baner",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          postalCode: "411045",
          addressCountry: "IN"
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.559,
          longitude: 73.7868
        },
        openingHours: "Mo-Sa 09:30-19:30",
        areaServed: isIndia
          ? [
              "India",
              "Pune",
              "Mumbai",
              "Bengaluru",
              "Delhi NCR",
              "Hyderabad",
              "Chennai",
              "Ahmedabad",
              "Maharashtra"
            ]
          : [
              "Pune",
              "Baner",
              "Hinjewadi",
              "Aundh",
              "Wakad",
              "Kothrud",
              "PCMC",
              "Maharashtra",
              "India"
            ],
        founder: {
          "@type": "Person",
          name: "Prasad Mhaske"
        }
      },
      ...(data.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: data.faqs.map((item) => ({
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
          { "@type": "ListItem", position: 2, name: data.h1, item: canonical }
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
            SECTION 01/03: PUNE LOCAL HUB COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label={data.h1}>
          <SlugLine
            left={`INRANK: ${kicker}`}
            right={isIndia ? "SECTION 01/03: PAN-INDIA" : "SECTION 01/03: PUNE & INDIA"}
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">{kicker}</span>
                <span className="mr-mono-11">
                  {isIndia
                    ? "MUMBAI · BENGALURU · DELHI NCR · PUNE · HYDERABAD"
                    : "BANER, PUNE · MAHARASHTRA · PAN-INDIA"}
                </span>
              </div>

              <OverprintHeadline
                text={data.h1}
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
                    {data.desc}
                  </p>

                  <div className="mr-cover-actions">
                    <Link href="/contact" className="mr-btn mr-btn--primary">
                      <span>
                        {isIndia ? "Book Free India Strategy Call" : "Book Free Pune Strategy Call"}
                      </span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <Link href="/pricing" className="mr-btn mr-btn--secondary">
                      <span>View Fixed ₹ Pricing</span>
                    </Link>
                  </div>
                </div>

                <aside
                  className="mr-ticket"
                  aria-label={isIndia ? "India Delivery Spec" : "Baner HQ Spec"}
                  data-swb-kind="box"
                >
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">
                      {isIndia ? "INDIA HQ · SPEC" : "PUNE HQ · SPEC"}
                    </span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">OFFICE</span>
                    <span className="mr-mono-13">BANER, PUNE 411045</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">{isIndia ? "MARKETS" : "CORRIDORS"}</span>
                    <span className="mr-mono-13">
                      {isIndia ? "MUMBAI · BLR · DELHI · PUNE" : "BANER · HINJEWADI · PCMC"}
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">SPEED SLA</span>
                    <span className="mr-mono-13">SUB-1.2S + SCHEMA</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">STARTING SPRINT</span>
                    <span className="mr-mono-13">FROM ₹11,999</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">OWNERSHIP</span>
                    <span className="mr-mono-13">100% CLIENT-OWNED</span>
                  </div>
                </aside>
              </div>

              <div className="mr-work-plate-hero" data-swb-kind="box">
                <img src={heroImg} alt={data.h1} />
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: PUNE EXECUTION, COMPARISON & AEO FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Pune Capabilities and FAQ">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Local Authority" right="E-E-A-T & AEO Schema" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  {data.sections.map((sec, idx) => (
                    <div key={sec.heading} className="mr-article-prose" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        {String(idx + 1).padStart(2, "0")} / PUNE &amp; INDIA EXECUTION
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
                              <span style={{ color: "var(--mr-magenta)", fontWeight: 700 }}>✓</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {data.table && data.table.rows.length > 0 && (
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                      COMPARISON BENCHMARK
                    </span>
                    <div className="mr-table-scroll">
                      <table className="mr-compare-table">
                        {data.table.headers.length > 0 && (
                          <thead>
                            <tr>
                              {data.table.headers.map((h) => (
                                <th key={h}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {data.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={cIdx === 1 ? "mr-compare-win" : undefined}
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

                {data.faqs.length > 0 && (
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
                    <PreflightAccordion items={data.faqs} />
                  </div>
                )}

                <div className="mr-addons-bar" data-swb-kind="box">
                  <div className="mr-addons-copy">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      {isIndia ? "GLOBAL & LOCAL HUBS" : "EXPANDING ACROSS INDIA & GLOBAL?"}
                    </span>
                    <p className="mr-body" style={{ marginTop: 6 }}>
                      {isIndia
                        ? `Explore our companion hub (${siblingLabel}) or partner with our senior engineering pod from anywhere in India, USA, Australia & UK.`
                        : `Explore our companion hub (${siblingLabel}) or our Pan-India & Global Outsourcing programs for high-growth teams.`}
                    </p>
                  </div>
                  <div className="mr-addons-actions">
                    <Link href={siblingHref} className="mr-btn mr-btn--secondary">
                      <span>{siblingLabel} →</span>
                    </Link>
                    <Link
                      href={secondaryHref ?? "/global-outsourcing-partnerships"}
                      className="mr-btn mr-btn--primary"
                    >
                      <span>{secondaryLabel ?? "Global Partnerships"}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/03: CONSULTATION
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Book Pune Consultation">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: Next Step" right="Baner Office & Google Meet" />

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
                        Visit our Baner, Pune engineering lab or book a 30-minute strategy call
                        with Prasad Mhaske.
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
                        15-minute response SLA on WhatsApp with transparent fixed deliverables.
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
