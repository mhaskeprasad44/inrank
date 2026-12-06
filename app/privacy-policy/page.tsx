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
import { WHATSAPP_URL } from "@/lib/siteData";
import { PRIVACY_POLICY_DATA } from "@/lib/extraPagesData";

const CANONICAL = "https://inranktech.com/privacy-policy";

export const metadata: Metadata = {
  title: PRIVACY_POLICY_DATA.title,
  description: PRIVACY_POLICY_DATA.desc,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: PRIVACY_POLICY_DATA.title,
    description: PRIVACY_POLICY_DATA.desc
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

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${CANONICAL}#privacy`,
        url: CANONICAL,
        name: PRIVACY_POLICY_DATA.title,
        description: PRIVACY_POLICY_DATA.desc,
        publisher: {
          "@type": "Organization",
          name: "Inrank Technologies Pvt Ltd",
          url: "https://inranktech.com"
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://inranktech.com/" },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: CANONICAL }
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
            SECTION 01/02: PRIVACY POLICY COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label={PRIVACY_POLICY_DATA.h1}>
          <SlugLine
            left="INRANK: LEGAL & COMPLIANCE"
            right="SECTION 01/02: PRIVACY POLICY"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">LEGAL &amp; DATA PROTECTION</span>
                <span className="mr-mono-11">INRANK TECHNOLOGIES PVT LTD · PUNE, INDIA</span>
              </div>

              <OverprintHeadline
                text={PRIVACY_POLICY_DATA.h1 || "Privacy Policy."}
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
                leading={0.96}
              />

              <div className="mr-cover-bottom">
                <div className="mr-cover-intro">
                  <p className="mr-lead" data-swb-kind="text">
                    {PRIVACY_POLICY_DATA.desc}
                  </p>
                  <div className="mr-cover-actions">
                    <Link href="/contact" className="mr-btn mr-btn--primary">
                      <span>Data &amp; Privacy Inquiries</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <Link href="/" className="mr-btn mr-btn--secondary">
                      <span>← Back to Home</span>
                    </Link>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Legal Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">COMPLIANCE SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">CONTROLLER</span>
                    <span className="mr-mono-13">INRANK TECH PVT LTD</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">JURISDICTION</span>
                    <span className="mr-mono-13">PUNE, INDIA</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">PRIVACY EMAIL</span>
                    <span className="mr-mono-13">CONTACT@INRANKTECH.COM</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">DATA SALE</span>
                    <span className="mr-mono-13">ZERO THIRD-PARTY SALE</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/02: PRIVACY CLAUSES
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Privacy Policy Clauses">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/02: Policy Clauses" right="Full Disclosure" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  {PRIVACY_POLICY_DATA.sections.map((sec, idx) => (
                    <div key={sec.heading} className="mr-article-prose" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        SECTION {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="mr-h3" style={{ fontSize: 26, marginTop: 8 }}>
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
                              <span style={{ color: "var(--mr-magenta)", fontWeight: 700 }}>•</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
