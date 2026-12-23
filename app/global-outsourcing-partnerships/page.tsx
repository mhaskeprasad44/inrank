import type { Metadata } from "next";
import React from "react";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import PartnerIntakeForm from "@/components/PartnerIntakeForm";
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
    a: "We offer three transparent models: Fixed-Scope Sprints (from $499 USD), White-Label Agency Retainers for recurring web/SEO/GEO delivery and Dedicated Senior Pods for ongoing product and growth engineering."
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
  const proofStrip = [
    { value: "40–60%", label: "Agency Margin Lift vs. Onshore" },
    { value: "5–14 Days", label: "Fixed-Scope Build Sprints" },
    { value: "100% NDA", label: "White-Label & Zero Poaching" },
    { value: "200+ Builds", label: "4.9★ Verified Delivery Record" }
  ];

  const capabilities = [
    {
      code: "01",
      accent: "var(--mr-cyan)",
      title: "Next.js & React Engineering",
      desc: "High-velocity marketing sites, SaaS frontends and custom API portals engineered for 90+ mobile Lighthouse scores and sub-1.2s LCP.",
      tags: "Next.js · TypeScript · Tailwind · Edge Deploy"
    },
    {
      code: "02",
      accent: "var(--mr-magenta)",
      title: "WordPress & Shopify Sprints",
      desc: "Clean custom themes without bloated page builders, speed rescues, plugin pruning and conversion-focused e-commerce checkouts.",
      tags: "Custom Themes · WooCommerce · Shopify Liquid"
    },
    {
      code: "03",
      accent: "var(--mr-yellow)",
      title: "Technical SEO & Local 3-Pack",
      desc: "Core Web Vitals fixes, programmatic local service-area pages, Google Business Profile dominance and schema architecture for US/AUS/UK niches.",
      tags: "Technical Audits · Local SEO · Schema.org"
    },
    {
      code: "04",
      accent: "var(--mr-green)",
      title: "AI Search & GEO Citations",
      desc: "Entity knowledge graphs, /llms.txt manifests and structured answer blocks so ChatGPT, Perplexity and Google AI Overviews cite your clients.",
      tags: "GEO · AEO · JSON-LD · Citation Engineering"
    }
  ];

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
      price: "From $1,500 USD / Month",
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
      price: "Custom Monthly Retainer",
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

  const onboardingSteps = [
    {
      num: "01",
      title: "Mutual NDA & 20-Min Scoping",
      desc: "We sign your NDA, align on your client stack and review target margins."
    },
    {
      num: "02",
      title: "Fixed USD Quote in 24 Hours",
      desc: "Clear sprint breakdown, milestone schedule and wholesale partner pricing."
    },
    {
      num: "03",
      title: "Slack, GitHub & Figma Integration",
      desc: "We plug into your existing workflow using your brand email or white-label handle."
    },
    {
      num: "04",
      title: "Weekly Staging & Loom Demos",
      desc: "Clean PRs, Lighthouse 90+ QA checks and async Loom walkthroughs every sprint."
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
            SECTION 01/05: GLOBAL OUTSOURCING & PARTNERSHIPS COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Outsourcing and Partnerships">
          <SlugLine
            left="INRANK: GLOBAL OUTSOURCING & PARTNERSHIPS"
            right="SECTION 01/05: USA · AUS · UK · INDIA"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">WHITE-LABEL WEB &amp; SEO PARTNER · PUNE, INDIA</span>
                <span className="mr-mono-11">USA · AUSTRALIA · UK · UAE · PAN-INDIA</span>
              </div>

              <OverprintHeadline
                text={"India Web & SEO Partner\nfor Global Agencies."}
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
                    Scale your agency’s delivery margins without hiring onshore overhead. Inrank
                    provides senior Next.js, React, WordPress, Shopify, Technical SEO &amp; GEO
                    pods under strict NDA, built for teams in the USA, Australia, UK and UAE.
                  </p>

                  <div className="mr-cover-actions">
                    <a href="#partner-form" className="mr-btn mr-btn--primary">
                      <span>Get White-Label Rates &amp; Deck</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--secondary"
                    >
                      <span>WhatsApp Founder (+91 87888 23182)</span>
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
                    <span className="mr-mono-11">SPRINT RATE</span>
                    <span className="mr-mono-13">FROM $499 USD</span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11">PARTNERSHIPS</span>
                    <span className="mr-mono-13">ACCEPTING Q1 PODS</span>
                  </div>
                </aside>
              </div>

              {/* 4-Column Proof Strip */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 14,
                  marginTop: 28,
                  paddingTop: 22,
                  borderTop: "1px solid var(--mr-rule)"
                }}
              >
                {proofStrip.map((item) => (
                  <div
                    key={item.value}
                    style={{
                      padding: "14px 16px",
                      border: "1px solid var(--mr-rule)",
                      backgroundColor: "rgba(255,255,255,0.55)"
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-archivo), sans-serif",
                        fontSize: 26,
                        fontWeight: 700,
                        color: "var(--mr-ink)",
                        lineHeight: 1.1
                      }}
                    >
                      {item.value}
                    </div>
                    <div className="mr-mono-11" style={{ marginTop: 6, color: "var(--mr-ink-muted)" }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            SECTION 02/05: WHITE-LABEL CAPABILITIES MATRIX
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="White-Label Capabilities">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/05: Core Capabilities" right="Full-Stack Fulfillment" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      WHAT WE DELIVER UNDER YOUR BRAND
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Four Senior Capabilities Built for Agency Margins.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Stop turning away technical builds or losing retainers to slow contractors.
                      Plug our Pune engineering &amp; SEO pod straight into your agency pipeline.
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: 18
                  }}
                >
                  {capabilities.map((cap) => (
                    <div
                      key={cap.code}
                      style={{
                        border: "1px solid var(--mr-ink)",
                        padding: 24,
                        backgroundColor: "var(--mr-paper)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 14
                      }}
                      data-swb-kind="box"
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: 14
                          }}
                        >
                          <span
                            className="mr-mono-11"
                            style={{
                              padding: "4px 8px",
                              backgroundColor: cap.accent,
                              color:
                                cap.code === "02" || cap.code === "04"
                                  ? "var(--mr-paper)"
                                  : "var(--mr-ink)"
                            }}
                          >
                            CAPABILITY {cap.code}
                          </span>
                        </div>
                        <h3 className="mr-h3" style={{ fontSize: 22, marginBottom: 10 }}>
                          {cap.title}
                        </h3>
                        <p className="mr-body">{cap.desc}</p>
                      </div>
                      <div
                        className="mr-mono-11"
                        style={{
                          paddingTop: 12,
                          borderTop: "1px solid var(--mr-rule)",
                          color: "var(--mr-ink-muted)"
                        }}
                      >
                        {cap.tags}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Next.js · WordPress · Shopify · SEO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/05: ENGAGEMENT MODELS & COMPARISON
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Engagement Models">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/05: Engagement Models" right="Fixed Sprints & Retainers" />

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
                      Transparent USD pricing designed so your agency keeps healthy 40–60% gross
                      margins while shipping world-class work.
                    </p>
                  </div>
                </div>

                <div className="mr-plans-grid">
                  {models.map((m) => (
                    <div
                      key={m.title}
                      className={`mr-plan-card ${m.featured ? "mr-plan-card--featured" : ""}`}
                      style={{
                        boxShadow: m.featured ? "6px 6px 0 var(--mr-green)" : "4px 4px 0 var(--mr-ink)"
                      }}
                      data-swb-kind="box"
                    >
                      <div>
                        <div className="mr-plan-head">
                          <span
                            className="mr-mono-11"
                            style={{
                              color: m.featured ? "var(--mr-yellow)" : "var(--mr-magenta)"
                            }}
                          >
                            {m.kicker}
                          </span>
                          {m.featured && <span className="mr-plan-badge">MOST POPULAR</span>}
                        </div>
                        <h3
                          className="mr-h3"
                          style={{
                            fontSize: 28,
                            lineHeight: 1.15,
                            color: m.featured ? "var(--mr-paper)" : "var(--mr-ink)"
                          }}
                        >
                          {m.title}
                        </h3>
                        <p
                          className="mr-mono-13"
                          style={{
                            marginTop: 12,
                            fontSize: 16,
                            fontWeight: 700,
                            color: m.featured ? "var(--mr-cyan)" : "var(--mr-green)"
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

                        <ul className="mr-plan-features">
                          {m.bullets.map((b) => (
                            <li key={b} className="mr-plan-feat">
                              <span
                                aria-hidden="true"
                                style={{
                                  color: m.featured ? "var(--mr-yellow)" : "var(--mr-green)",
                                  fontWeight: 800,
                                  flexShrink: 0
                                }}
                              >
                                ✓
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href="#partner-form"
                        className={`mr-btn ${m.featured ? "mr-btn--light" : "mr-btn--primary"}`}
                        style={{ width: "100%", justifyContent: "center" }}
                      >
                        <span>Request Wholesale Rates</span>
                        <span aria-hidden="true">↓</span>
                      </a>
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
            SECTION 04/05: DARK SHEET GUARANTEES & 48H ONBOARDING
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Global Delivery Standards">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/05: Delivery & Onboarding" right="Zero Friction Collaboration" />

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

                {/* 48-Hour Onboarding Strip + High-Contrast CTA Banner */}
                <div
                  style={{
                    marginTop: 28,
                    paddingTop: 26,
                    borderTop: "1px solid rgba(255,255,255,0.16)"
                  }}
                >
                  <span
                    className="mr-mono-11"
                    style={{ color: "var(--mr-cyan)", display: "block", marginBottom: 14 }}
                  >
                    HOW PARTNER ONBOARDING WORKS · LAUNCH IN 48 HOURS
                  </span>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: 14
                    }}
                  >
                    {onboardingSteps.map((step) => (
                      <div
                        key={step.num}
                        style={{
                          padding: 18,
                          border: "1px solid rgba(255,255,255,0.18)",
                          backgroundColor: "rgba(255,255,255,0.03)"
                        }}
                      >
                        <span className="mr-mono-13" style={{ color: "var(--mr-yellow)" }}>
                          STEP {step.num}
                        </span>
                        <h4
                          className="mr-h3"
                          style={{ color: "var(--mr-paper)", fontSize: 18, marginTop: 8 }}
                        >
                          {step.title}
                        </h4>
                        <p className="mr-body" style={{ color: "var(--mr-dark-muted)", marginTop: 6 }}>
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Eye-Catching CTA Strip */}
                  <div
                    style={{
                      marginTop: 22,
                      padding: "22px 24px",
                      backgroundColor: "var(--mr-yellow)",
                      color: "var(--mr-ink)",
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16
                    }}
                  >
                    <div>
                      <span className="mr-mono-11" style={{ color: "var(--mr-ink)", display: "block" }}>
                        HAVE AN ACTIVE CLIENT PROJECT THIS WEEK?
                      </span>
                      <div
                        style={{
                          fontFamily: "var(--font-archivo), sans-serif",
                          fontSize: 22,
                          fontWeight: 700,
                          marginTop: 4
                        }}
                      >
                        Send your brief &amp; get a fixed USD estimate within 4 hours.
                      </div>
                    </div>
                    <a href="#partner-form" className="mr-btn mr-btn--primary">
                      <span>Submit Partner Brief Now</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 05/05: DEDICATED PARTNER FORM + FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Partner Intake Form and FAQ">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 05/05: Partner Intake & FAQ" right="Direct Founder Access" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 14 }}>
                      START A WHITE-LABEL OR OUTSOURCING CONVERSATION
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Lock In Your Senior India Delivery Pod.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Use the dedicated partner form below for USD sprint estimates, white-label
                      rate cards, or to schedule a 15-minute discovery call in your timezone.
                    </p>
                  </div>
                </div>

                {/* Left: Partner Channels & Timezones | Right: Dedicated Partner Intake Form */}
                <div className="mr-contact-grid">
                  <div className="mr-contact-left">
                    <div className="mr-contact-channels">
                      <div className="mr-channel-card" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                          FOUNDER WHATSAPP &amp; DIRECT LINE
                        </span>
                        <a href="tel:+918788823182" className="mr-channel-val">
                          +91 87888 23182
                        </a>
                        <p className="mr-body">
                          Direct access to Prasad Mhaske for urgent client RFPs, white-label rate
                          cards and sprint scoping.
                        </p>
                      </div>

                      <div className="mr-channel-card" data-swb-kind="box">
                        <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                          PARTNERSHIPS EMAIL
                        </span>
                        <a href="mailto:contact@inranktech.com" className="mr-channel-val">
                          contact@inranktech.com
                        </a>
                        <p className="mr-body">
                          Send NDAs, Figma links, technical specs or client audit requests directly.
                        </p>
                      </div>

                      <div className="mr-channel-card" data-swb-kind="box">
                        <span className="mr-mono-11">LIVE TIMEZONE OVERLAP WINDOWS</span>
                        <p className="mr-body" style={{ color: "var(--mr-ink)", fontWeight: 600 }}>
                          USA East (EST): 8:30 AM – 1:30 PM EST
                        </p>
                        <p className="mr-body" style={{ color: "var(--mr-ink)", fontWeight: 600 }}>
                          Australia (AEST): 1:00 PM – 6:00 PM AEST
                        </p>
                        <p className="mr-body" style={{ color: "var(--mr-ink)", fontWeight: 600 }}>
                          UK / Europe (GMT): 9:00 AM – 3:00 PM GMT
                        </p>
                      </div>
                    </div>

                    <div className="mr-coverage-box" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                        STRICT AGENCY PROTECTION GUARANTEE
                      </span>
                      <p className="mr-body">
                        We never contact your end clients directly, never add Inrank branding to
                        white-label repositories, and transfer 100% IP &amp; source code on launch.
                      </p>
                    </div>
                  </div>

                  <PartnerIntakeForm />
                </div>

                {/* FAQ Accordion */}
                <div style={{ marginTop: 42, paddingTop: 32, borderTop: "1px solid var(--mr-rule)" }}>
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
