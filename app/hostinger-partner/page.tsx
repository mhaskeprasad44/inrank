import type { Metadata } from "next";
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
import { HOSTINGER_PARTNER_DATA } from "@/lib/extraPagesData";

const CANONICAL = "https://inranktech.com/hostinger-partner";

export const metadata: Metadata = {
  title: HOSTINGER_PARTNER_DATA.title,
  description: HOSTINGER_PARTNER_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: HOSTINGER_PARTNER_DATA.title,
    description: HOSTINGER_PARTNER_DATA.desc,
    images: [{ url: "/images/service-website-development.jpg", alt: HOSTINGER_PARTNER_DATA.h1 }]
  },
  twitter: {
    card: "summary_large_image",
    title: HOSTINGER_PARTNER_DATA.title,
    description: HOSTINGER_PARTNER_DATA.desc,
    images: ["/images/service-website-development.jpg"]
  }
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

export default function HostingerPartnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: HOSTINGER_PARTNER_DATA.title,
        description: HOSTINGER_PARTNER_DATA.desc,
        about: {
          "@type": "Organization",
          name: "Hostinger"
        },
        publisher: {
          "@type": "Organization",
          name: "Inrank Technologies Pvt Ltd",
          url: "https://inranktech.com"
        }
      },
      ...(HOSTINGER_PARTNER_DATA.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: HOSTINGER_PARTNER_DATA.faqs.map((item) => ({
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
          { "@type": "ListItem", position: 2, name: "Hostinger Partner", item: CANONICAL }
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
            SECTION 01/03: HOSTINGER PARTNER COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label={HOSTINGER_PARTNER_DATA.h1}>
          <SlugLine
            left="INRANK × HOSTINGER AGENCY PARTNER"
            right="SECTION 01/03: INFRASTRUCTURE"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">VERIFIED INFRASTRUCTURE PARTNER</span>
                <span className="mr-mono-11">LITESPEED NVME CLOUD · PUNE &amp; GLOBAL</span>
              </div>

              <OverprintHeadline
                text={HOSTINGER_PARTNER_DATA.h1}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(32px, 4.9cqw, 68px)"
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
                    {HOSTINGER_PARTNER_DATA.desc}
                  </p>

                  <div className="mr-cover-actions">
                    <a
                      href="https://www.hostinger.com/in?REFERRALCODE=WGPTHEILLXDZ"
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Claim Hostinger Referral Bonus</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Launch With Inrank Team</span>
                    </Link>
                    <Link
                      href="/blog/hostinger-inrank-agency-partnership-pune-cloud-hosting"
                      className="mr-btn mr-btn--secondary"
                    >
                      <span>Read Architecture Playbook →</span>
                    </Link>
                  </div>

                  <div className="mr-cover-trust">
                    <img
                      src="/hostinger-partner-badge/svg/Badge_brand_dark.svg"
                      alt="Verified Hostinger Agency Partner"
                      width={136}
                      height={51}
                    />
                    <span className="mr-mono-11">
                      OFFICIAL VERIFIED HOSTINGER AGENCY PARTNER · 100% CLIENT OWNERSHIP
                    </span>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Hosting Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">PARTNER SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">SERVER STACK</span>
                    <span className="mr-mono-13">LITESPEED + NVME</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">TTFB TARGET</span>
                    <span className="mr-mono-13">&lt; 200 MS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">MOBILE LCP</span>
                    <span className="mr-mono-13">SUB-1.2S ENGINEERED</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">YEAR-1 HOSTING</span>
                    <span className="mr-mono-13">INCLUDED IN SPRINTS</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">OWNERSHIP</span>
                    <span className="mr-mono-13">100% CLIENT-OWNED</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/03: BENEFITS, ARCHITECTURE & FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Hostinger Partner Architecture">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Infrastructure" right="Benefits & FAQ" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  {HOSTINGER_PARTNER_DATA.sections.map((sec, idx) => (
                    <div key={sec.heading} className="mr-article-prose" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        {String(idx + 1).padStart(2, "0")} / INFRASTRUCTURE PILLAR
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

                {HOSTINGER_PARTNER_DATA.faqs.length > 0 && (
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
                    <PreflightAccordion items={HOSTINGER_PARTNER_DATA.faqs} />
                  </div>
                )}

                <div className="mr-addons-bar" data-swb-kind="box">
                  <div className="mr-addons-copy">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      PARTNER REFERRAL BONUS · EXTRA 20% OFF ON TOP OF SITE DISCOUNT · CODE: WGPTHEILLXDZ
                    </span>
                    <p className="mr-body" style={{ marginTop: 6 }}>
                      New Hostinger customers get an <strong>extra 20% off on top of Hostinger&apos;s displayed plan discount</strong>{" "}
                      on first-time purchases of eligible 12-month+ Web, WordPress, Cloud, VPS, or Agency Hosting plans while
                      retaining 100% account ownership. (Excludes standalone domains/renewals and
                      cannot be stacked with other referral coupons.)
                    </p>
                    <p className="mr-mono-11" style={{ marginTop: 8, color: "var(--mr-ink-muted)" }}>
                      Disclosure: Inrank Technologies is an independent Hostinger Agency Partner;
                      Hostinger does not endorse or guarantee Inrank&apos;s individual agency
                      services and Inrank may earn a referral commission at no extra cost to you.
                    </p>
                  </div>
                  <div className="mr-addons-actions">
                    <a
                      href="https://www.hostinger.com/in?REFERRALCODE=WGPTHEILLXDZ"
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Claim 20% Referral Discount</span>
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
            SECTION 03/03: CONSULTATION
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Migrate or Launch">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: Next Step" right="Verified Cloud Hosting" />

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
                        MIGRATE OR LAUNCH
                      </span>
                      <h3
                        className="mr-h3"
                        style={{ color: "var(--mr-paper)", fontSize: 34 }}
                        data-swb-kind="text"
                      >
                        Ready for sub-1.2s cloud hosting you actually own?
                      </h3>
                      <p
                        className="mr-body"
                        style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                        data-swb-kind="text"
                      >
                        Get a complimentary Core Web Vitals and hosting migration audit from our
                        Baner, Pune engineering team.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Request Free Speed Audit</span>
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
                        Zero downtime. 5–7 day sprint setup.
                      </h3>
                      <p className="mr-body" style={{ marginTop: 14 }} data-swb-kind="text">
                        Chat with Prasad Mhaske on WhatsApp for instant domain, cloud and
                        WordPress/Next.js guidance.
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
