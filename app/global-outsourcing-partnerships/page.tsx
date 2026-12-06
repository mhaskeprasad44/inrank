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

const CANONICAL = "https://inranktech.com/global-outsourcing-partnerships";

export const metadata: Metadata = {
  title:
    "Global Web Development, SEO & White-Label Outsourcing Partner in India | Inrank Technologies",
  description:
    "Partner with Inrank Technologies (Pune, India) for Next.js, React, WordPress, Shopify, Technical SEO and GEO outsourcing across USA, Australia, UK, UAE and Pan-India.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title:
      "Global Web Development, SEO & White-Label Outsourcing Partner in India | Inrank Technologies",
    description:
      "Dedicated senior engineering & SEO/GEO pods for USA, Australia, UK, UAE and Indian businesses and agencies. Strict NDA, timezone overlap and 100% IP ownership.",
    images: [{ url: "/images/pune-tech-hub.jpg", alt: "Inrank Global Outsourcing & Partnerships" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Web & SEO Outsourcing Partner in India | Inrank Technologies",
    description:
      "Next.js, WordPress, Shopify, Technical SEO & GEO outsourcing for USA, Australia, UK & India.",
    images: ["/images/pune-tech-hub.jpg"]
  }
};

const GLOBAL_FAQS = [
  {
    q: "Why do USA, Australian and UK agencies outsource web development and SEO to Inrank Technologies in India?",
    a: "Inrank provides direct access to senior Next.js, React, WordPress, Shopify and Technical SEO/GEO engineers in Pune, India: eliminating junior agency bloat while delivering sub-1.2s Core Web Vitals, 40–60% cost savings compared to onshore hires and strict NDA white-label execution."
  },
  {
    q: "How do you handle timezone overlap for USA (EST/PST) and Australia (AEST/AEDT)?",
    a: "Our senior pod schedules dedicated daily overlap windows: morning IST aligns seamlessly with Australian business hours (Sydney/Melbourne/Brisbane), while evening IST overlaps US East Coast mornings and UK/European afternoons, backed by async Slack, Loom and GitHub PR workflows."
  },
  {
    q: "Do we retain 100% intellectual property, source code and white-label confidentiality?",
    a: "Yes. Every outsourcing and agency partnership operates under mutual NDA. Clients and partner agencies retain 100% ownership of Git repositories, Figma assets, hosting, ad accounts and client relationships from Day 1."
  },
  {
    q: "What engagement models are available for outsourcing and business partnerships?",
    a: "We offer three transparent models: Fixed-Scope Sprints (from $499 / ₹11,999+), White-Label Agency Retainers for recurring web/SEO/GEO delivery and Dedicated Senior Pods for ongoing product and growth engineering."
  },
  {
    q: "Can Inrank help international businesses rank in ChatGPT, Perplexity and Google AI Overviews?",
    a: "Yes. We implement full JSON-LD entity graphs (Organization, Service, FAQPage, Article), machine-readable /llms.txt manifests and AEO answer blocks so generative AI search engines accurately cite and recommend your brand across US, Australian, UK and Indian queries."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${CANONICAL}#globalpartner`,
      name: "Inrank Technologies Pvt Ltd: Global Outsourcing & Agency Partnerships",
      url: CANONICAL,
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
      areaServed: [
        "United States",
        "Australia",
        "United Kingdom",
        "United Arab Emirates",
        "India",
        "Pune",
        "Mumbai",
        "Bengaluru"
      ],
      knowsAbout: [
        "Next.js Development Outsourcing",
        "White-Label SEO & GEO Agency",
        "WordPress & Shopify Engineering",
        "Answer Engine Optimization",
        "Generative Engine Optimization"
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: GLOBAL_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a
        }
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://inranktech.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Global Outsourcing & Partnerships",
          item: CANONICAL
        }
      ]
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

export default function GlobalOutsourcingPage() {
  const models = [
    {
      kicker: "01 / FIXED-SCOPE SPRINT",
      title: "Dedicated Build Sprint",
      price: "From $499 USD / Sprint",
      desc: "Ideal for US, Australian, UK and Indian businesses needing a conversion-engineered Next.js, WordPress, or Shopify website in 5–14 days.",
      bullets: [
        "Sub-1.2s Core Web Vitals & 90+ Mobile Speed",
        "Full SEO, AEO & GEO Schema + /llms.txt",
        "100% Git repo, domain & IP ownership",
        "30-day post-launch engineering warranty"
      ]
    },
    {
      kicker: "02 / AGENCY WHITE-LABEL",
      title: "White-Label Partner Pod",
      price: "Custom Partner Retainer",
      featured: true,
      desc: "Built for digital marketing, branding and PR agencies in USA, Australia & UK looking to scale fulfillment margins under strict NDA.",
      bullets: [
        "Invisible white-label Slack, GitHub & Figma delivery",
        "Next.js, React, WordPress, Shopify & Technical SEO",
        "Dedicated senior architect assigned to your agency",
        "Predictable per-sprint or monthly wholesale rates"
      ]
    },
    {
      kicker: "03 / LONG-TERM POD",
      title: "Dedicated Growth & Tech Pod",
      price: "Monthly Rolling Pod",
      desc: "Continuous engineering, CRO, AI Search (GEO) and paid acquisition management for high-growth SaaS, D2C and B2B brands.",
      bullets: [
        "Full-stack web + SEO + Google & Meta Ads pod",
        "EST / PST / AEST / IST daily overlap windows",
        "Server-side GA4, Meta CAPI & CRM attribution",
        "Zero long-term lock-in contracts"
      ]
    }
  ];

  const comparison = [
    {
      metric: "Engineering Seniority",
      us: "High cost ($120–$200/hr)",
      freelance: "Hit-or-miss vetting, ghosting risk",
      inrank: "Direct Senior India Pod (40–60% savings)"
    },
    {
      metric: "Delivery Speed",
      us: "6–12 weeks",
      freelance: "Unpredictable timelines",
      inrank: "5–14 Day Fixed Sprints"
    },
    {
      metric: "SEO, AEO & AI Search (GEO)",
      us: "Billed as separate agency retainer",
      freelance: "Rarely included in dev scope",
      inrank: "Baked into every build (Schema + llms.txt)"
    },
    {
      metric: "Confidentiality & IP",
      us: "Standard",
      freelance: "Weak legal recourse",
      inrank: "Mutual NDA + 100% Client/Partner IP"
    }
  ];

  const guarantees = [
    {
      code: "C",
      bg: "var(--mr-cyan)",
      fg: "var(--mr-ink)",
      title: "USA · AUS · UK Overlap",
      desc: "Dedicated standups overlapping Sydney (AEST), London (GMT) and New York (EST)."
    },
    {
      code: "M",
      bg: "var(--mr-magenta)",
      fg: "var(--mr-paper)",
      title: "Strict NDA & White-Label",
      desc: "Seamless white-label fulfillment under your agency brand with zero client poaching."
    },
    {
      code: "Y",
      bg: "var(--mr-yellow)",
      fg: "var(--mr-ink)",
      title: "AI Search (GEO) Native",
      desc: "Every site ships with JSON-LD knowledge graphs and /llms.txt for ChatGPT & Perplexity."
    },
    {
      code: "K",
      bg: "var(--mr-ink)",
      fg: "var(--mr-paper)",
      title: "Direct Architect Access",
      desc: "Work directly with Prasad Mhaske and senior engineers, never junior coordinators."
    }
  ];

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
            SECTION 01/04: GLOBAL OUTSOURCING & PARTNERSHIPS COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Outsourcing and Partnerships">
          <SlugLine
            left="INRANK: GLOBAL OUTSOURCING & PARTNERSHIPS"
            right="SECTION 01/04: USA · AUS · UK · INDIA"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">GLOBAL DELIVERY &amp; WHITE-LABEL PARTNER</span>
                <span className="mr-mono-11">USA · AUSTRALIA · UK · UAE · PAN-INDIA</span>
              </div>

              <OverprintHeadline
                text={"India Web & SEO Partner\nfor Global Teams."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(34px, 5.1cqw, 72px)"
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
                    Senior Next.js, React, WordPress, Shopify, Technical SEO &amp; GEO engineering
                    pod headquartered in Pune, India, helping businesses and partner agencies in
                    the USA, Australia, UK, UAE and across India scale faster at 40–60% lower cost.
                  </p>

                  <div className="mr-cover-actions">
                    <Link href="/contact" className="mr-btn mr-btn--primary">
                      <span>Discuss Outsourcing / Partnership</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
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

                <aside className="mr-ticket" aria-label="Global Partnership Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">GLOBAL POD SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">MARKETS</span>
                    <span className="mr-mono-13">USA · AUS · UK · UAE · IN</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">TIMEZONES</span>
                    <span className="mr-mono-13">EST · PST · AEST · GMT</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">IP &amp; NDA</span>
                    <span className="mr-mono-13">100% PARTNER-OWNED</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">AI MANIFEST</span>
                    <a href="/llms.txt" className="mr-mono-13" style={{ textDecoration: "underline" }}>
                      /LLMS.TXT VERIFIED
                    </a>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">PARTNERSHIPS</span>
                    <span className="mr-mono-13">WHITE-LABEL &amp; PODS</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/04: ENGAGEMENT MODELS & COMPARISON
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Engagement Models">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/04: Engagement Models" right="Fixed Sprints & Retainers" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      OUTSOURCING &amp; AGENCY PARTNERSHIPS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Three Ways Global Teams Partner With Inrank.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Whether you need a high-speed Next.js build, ongoing white-label fulfillment,
                      or AI Search (GEO) visibility across US and Australian markets.
                    </p>
                  </div>
                </div>

                <div className="mr-plans-grid">
                  {models.map((m) => (
                    <div
                      key={m.title}
                      className={`mr-plan-card ${m.featured ? "mr-plan-card--featured" : ""}`}
                      data-swb-kind="box"
                    >
                      <div>
                        <span
                          className="mr-mono-11"
                          style={{
                            color: m.featured ? "var(--mr-yellow)" : "var(--mr-magenta)",
                            display: "block",
                            marginBottom: 10
                          }}
                        >
                          {m.kicker}
                        </span>
                        <h3
                          className="mr-h3"
                          style={{
                            fontSize: 28,
                            color: m.featured ? "var(--mr-paper)" : "var(--mr-ink)"
                          }}
                        >
                          {m.title}
                        </h3>
                        <p
                          className="mr-mono-13"
                          style={{
                            marginTop: 10,
                            color: m.featured ? "var(--mr-cyan)" : "var(--mr-ink)"
                          }}
                        >
                          {m.price}
                        </p>
                        <p
                          className="mr-body"
                          style={{
                            marginTop: 12,
                            color: m.featured ? "var(--mr-dark-muted)" : "var(--mr-ink-muted)"
                          }}
                        >
                          {m.desc}
                        </p>
                      </div>

                      <ul className="mr-plan-features">
                        {m.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>

                      <Link
                        href="/contact"
                        className={`mr-btn ${m.featured ? "mr-btn--light" : "mr-btn--primary"}`}
                      >
                        <span>Request Partnership Deck</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 12 }}>
                  <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                    GLOBAL OUTSOURCING COMPARISON
                  </span>
                  <div className="mr-table-scroll">
                    <table className="mr-compare-table">
                      <thead>
                        <tr>
                          <th>Dimension</th>
                          <th>Onshore US / AUS Agency</th>
                          <th>Freelance Marketplaces</th>
                          <th>Inrank Senior India Pod</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparison.map((row) => (
                          <tr key={row.metric}>
                            <td>
                              <strong>{row.metric}</strong>
                            </td>
                            <td>{row.us}</td>
                            <td>{row.freelance}</td>
                            <td className="mr-compare-win">{row.inrank}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/04: DARK SHEET GUARANTEES
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Delivery Standards">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/04: Delivery Standards" right="Zero Friction Collaboration" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-sheet-header">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                    >
                      BUILT FOR INTERNATIONAL PARTNERS
                    </span>
                    <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }} data-swb-kind="text">
                      Why Agencies in USA, Australia &amp; UK Stay With Us.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }} data-swb-kind="text">
                      Clean Git commits, async Loom walkthroughs, strict NDA confidentiality and
                      reliable sprint deadlines.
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
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 22 }}>
                          {item.title}
                        </h3>
                        <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 04/04: AEO FAQ & CLOSING CTA
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Outsourcing FAQ">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/04: FAQ & Next Step" right="Partner With Inrank" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div>
                  <span
                    className="mr-mono-11"
                    style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 8 }}
                  >
                    ANSWER ENGINE OPTIMIZATION · FAQPAGE SCHEMA
                  </span>
                  <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                    Questions from International Founders &amp; Partner Agencies
                  </h2>
                  <PreflightAccordion items={GLOBAL_FAQS} />
                </div>

                <div className="mr-closing-grid">
                  <div className="mr-close-card mr-close-card--dark" data-swb-kind="box">
                    <div>
                      <span
                        className="mr-mono-11"
                        style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                      >
                        EXPLORE A PARTNERSHIP
                      </span>
                      <h3
                        className="mr-h3"
                        style={{ color: "var(--mr-paper)", fontSize: 34 }}
                        data-swb-kind="text"
                      >
                        Looking for a reliable technical &amp; SEO partner in India?
                      </h3>
                      <p
                        className="mr-body"
                        style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                        data-swb-kind="text"
                      >
                        Book a 20-minute discovery call with Prasad Mhaske to review sample builds,
                        white-label rates and sprint capacity.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Schedule Partner Discovery Call</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>

                  <div className="mr-close-card mr-close-card--light" data-swb-kind="box">
                    <div>
                      <span
                        className="mr-mono-11"
                        style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 14 }}
                      >
                        DIRECT FOUNDER LINE
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 34 }} data-swb-kind="text">
                        Fast response across EST, PST, AEST &amp; IST.
                      </h3>
                      <p className="mr-body" style={{ marginTop: 14 }} data-swb-kind="text">
                        Send your project brief or agency partnership inquiry directly on WhatsApp
                        or email contact@inranktech.com.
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
                      <a href="mailto:contact@inranktech.com" className="mr-mono-13">
                        Email: contact@inranktech.com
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
