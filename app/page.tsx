import React from "react";
import Link from "next/link";
import SwarmBuild from "@/components/SwarmBuild";
import OverprintHeadline from "@/components/OverprintHeadline";
import SiteFooter from "@/components/SiteFooter";
import {
  CropMarks,
  MakereadyNav,
  PreflightAccordion,
  PressArticleRow,
  PricingRateTabs,
  RegTarget,
  SheetMotion
} from "@/components/MotionPrimitives";
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  COMPARISON_ROWS,
  CORE_SERVICES_8,
  FAQS,
  FOUR_PLATES,
  GROWTH_PILLARS,
  INDUSTRY_NICHES,
  PRICING_TAB_GROUPS,
  PROCESS_STAGES,
  PROOF_FACTS,
  TECH_STACK_TOOLS,
  TESTIMONIALS,
  WHATSAPP_URL
} from "@/lib/siteData";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://inranktech.com/#organization",
      name: "Inrank Technologies Pvt Ltd",
      alternateName: "Inrank Technologies",
      url: "https://inranktech.com/",
      telephone: "+918788823182",
      email: "contact@inranktech.com",
      logo: "https://inranktech.com/img/inrank-dark-logo.svg",
      image: "https://inranktech.com/img/logo.png",
      priceRange: "₹11,999 - ₹49,999+",
      foundingDate: "2018",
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
        latitude: "18.5590",
        longitude: "73.7868"
      },
      founder: {
        "@type": "Person",
        name: "Prasad Mhaske",
        jobTitle: "Founder & Lead Growth Architect"
      },
      areaServed: ["Pune", "Mumbai", "Maharashtra", "India", "Global"]
    },
    {
      "@type": "WebSite",
      "@id": "https://inranktech.com/#website",
      url: "https://inranktech.com/",
      name: "Inrank Technologies",
      publisher: { "@id": "https://inranktech.com/#organization" }
    },
    {
      "@type": "FAQPage",
      "@id": "https://inranktech.com/#faq",
      mainEntity: FAQS.map((item) => ({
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Exact Makeready Multiplayer Swarm Build Engine */}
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

      {/* Sticky Makeready Header Bar */}
      <MakereadyNav whatsappUrl={WHATSAPP_URL} />

      <main className="mr-board" id="top">
        {/* ============================================================
            SHEET 01: COVER (REACT HERO + CMY OVERPRINT + JOB TICKET)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Cover">
          <SlugLine left="INRANK: DIGITAL GROWTH AGENCY" right="SECTION 01/12: OVERVIEW" showCenterTarget />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <span className="mr-mono-13">
                  PUNE&apos;S PREMIER DIGITAL GROWTH &amp; PERFORMANCE WEB PARTNER
                </span>
                <span className="mr-mono-11">Baner, Pune · 18.5590° N, 73.7868° E</span>
              </div>

              {/* 12 Platform Stickers Bar (from React Homepage Hero) */}
              <div className="mr-stickers-row" aria-label="Platforms and technologies">
                <div className="mr-sticker" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                  <svg className="mr-sticker-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M3.784 16.924L8.71 8.391a2.846 2.846 0 013.889-1.042 2.846 2.846 0 011.042 3.889l-4.927 8.533a2.846 2.846 0 01-3.889 1.042 2.846 2.846 0 01-1.041-3.889z"
                      fill="#FBBC04"
                    />
                    <path
                      d="M20.216 16.924a2.846 2.846 0 01-1.042 3.889 2.846 2.846 0 01-3.889-1.042L10.358 11.24a2.846 2.846 0 011.042-3.889 2.846 2.846 0 013.889 1.042l4.927 8.532z"
                      fill="#4285F4"
                    />
                    <circle cx="5.32" cy="18.68" r="2.846" fill="#34A853" />
                  </svg>
                  <span>Google Ads</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "2deg" } as React.CSSProperties}>
                  <img src="/tech-stack/meta.png" alt="Meta Ads" className="mr-sticker-icon" />
                  <span>Meta &amp; Instagram</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "-1.5deg" } as React.CSSProperties}>
                  <svg className="mr-sticker-icon" viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>YouTube</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "2.5deg" } as React.CSSProperties}>
                  <svg className="mr-sticker-icon" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn B2B</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                  <img src="/tech-stack/google-maps.svg" alt="Google Maps" className="mr-sticker-icon" />
                  <span>Google Maps 3-Pack</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "2deg" } as React.CSSProperties}>
                  <img
                    src="/tech-stack/google-analytics.svg"
                    alt="Google Analytics"
                    className="mr-sticker-icon"
                  />
                  <span>Google Analytics</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "-1.5deg" } as React.CSSProperties}>
                  <img src="/tech-stack/chatgpt.svg" alt="ChatGPT" className="mr-sticker-icon" />
                  <span>ChatGPT</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "2deg" } as React.CSSProperties}>
                  <img src="/tech-stack/claude.svg" alt="Claude AI" className="mr-sticker-icon" />
                  <span>Claude</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                  <img src="/tech-stack/perplexity.png" alt="Perplexity AI" className="mr-sticker-icon" />
                  <span>Perplexity</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "2.5deg" } as React.CSSProperties}>
                  <img src="/tech-stack/wordpress.svg" alt="WordPress" className="mr-sticker-icon" />
                  <span>WordPress</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "-2.5deg" } as React.CSSProperties}>
                  <img src="/tech-stack/react.svg" alt="React" className="mr-sticker-icon" />
                  <span>React</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "1.5deg" } as React.CSSProperties}>
                  <img src="/tech-stack/shopify.webp" alt="Shopify" className="mr-sticker-icon" />
                  <span>Shopify Plus</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "-2deg" } as React.CSSProperties}>
                  <svg className="mr-sticker-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#0c0c0c" />
                    <path
                      d="M8.5 16.5V7.5L17.2 18.8M15.5 7.5V13.5"
                      stroke="#fcfcfa"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Next.js</span>
                </div>
                <div className="mr-sticker" style={{ "--tilt": "2deg" } as React.CSSProperties}>
                  <svg className="mr-sticker-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 2L4.6 20.1L12 22.2L19.4 20.1L21 2H3Z" fill="#E34F26" />
                    <path d="M12 3.5V20.6L18 18.9L19.3 3.5H12Z" fill="#EF652A" />
                    <path
                      d="M12 10.2H8.9L8.7 7.8H12V5.5H6.3L6.9 12.5H12V10.2ZM12 16.3L9.4 15.6L9.2 13.7H7L7.3 17.4L12 18.7V16.3Z"
                      fill="#EBEBEB"
                    />
                    <path
                      d="M12 10.2V12.5H14.8L14.5 15.6L12 16.3V18.7L16.7 17.4L17.3 10.2H12ZM12 5.5V7.8H17.5L17.7 5.5H12Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                  <span>HTML5</span>
                </div>
              </div>

              {/* Balanced 3-plate CMY Overprint H1 Headline */}
              <OverprintHeadline
                text={"Websites, SEO & Ads that\nturn traffic into revenue."}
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
                    Inrank Technologies is a performance-first digital growth partner. We build
                    conversion-engineered websites, run profitable Google &amp; Meta Ads and rank
                    you on Google: all under one roof.
                  </p>

                  <div className="mr-cover-actions">
                    <a
                      href="https://inranktech.com/contact"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Book Free Consultation</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/services" className="mr-btn mr-btn--secondary">
                      <span>Explore All 27 Services</span>
                    </Link>
                  </div>

                  <div className="mr-cover-trust">
                    <a
                      href="https://www.google.com/preferences/source?q=inranktech.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-google-pref"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          fill="#EA4335"
                        />
                      </svg>
                      <span>Add Inrank to Google Preferred Sources ★</span>
                    </a>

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

                {/* Exact Makeready CMYK Job Ticket */}
                <aside className="mr-ticket" data-swb-kind="box" aria-label="Production Job Ticket">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Job ticket
                    </span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Job no.
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      INR-2612
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Client
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Your brand here
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Scope
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      Next.js, SEO, GEO, Ads
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Speed SLA
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      &lt; 1.2s LCP + Schema
                    </span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11" data-swb-kind="text">
                      Press date
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      5–7 Day Sprint
                    </span>
                  </div>
                  <div className="mr-ticket-row mr-ticket-row--status">
                    <span className="mr-mono-11" style={{ color: "var(--mr-ink)" }} data-swb-kind="text">
                      Status
                    </span>
                    <span className="mr-ticket-val" data-swb-kind="text">
                      2 slots open
                    </span>
                  </div>
                </aside>
              </div>

              {/* Operating Metrics Strip (from React Homepage Hero Proof Points) */}
              <div className="mr-hero-metrics" data-swb-kind="box">
                <div className="mr-hero-metric">
                  <div className="mr-hero-metric-num" data-swb-kind="text">
                    4.8x
                  </div>
                  <div className="mr-hero-metric-label" data-swb-kind="text">
                    Average ROAS Across ₹3.2Cr+ Managed Spend
                  </div>
                </div>
                <div className="mr-hero-metric">
                  <div className="mr-hero-metric-num" data-swb-kind="text">
                    &lt; 1.2s
                  </div>
                  <div className="mr-hero-metric-label" data-swb-kind="text">
                    Core Web Vitals Pass Rate (90+ Mobile Speed)
                  </div>
                </div>
                <div className="mr-hero-metric">
                  <div className="mr-hero-metric-num" data-swb-kind="text">
                    50+
                  </div>
                  <div className="mr-hero-metric-label" data-swb-kind="text">
                    Solutions Delivered
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
        </section>

        {/* ============================================================
            MARQUEE SHEET: TRUSTED BRANDS (FROM REACT SECTION 2)
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Trusted Clients">
          <SheetMotion className="mr-sheet-block">
            <div className="mr-paper-wrap">
              <div className="mr-sheet mr-marquee-band">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <span className="mr-mono-11" data-swb-kind="text">
                    TRUSTED BY AMBITIOUS BRANDS SCALING REAL REVENUE &amp; HIGH ROAS ACROSS PUNE &amp; INDIA
                  </span>
                  <CmykStrip />
                </div>

                <div className="mr-marquee-mask">
                  <div className="mr-marquee-track">
                    {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
                      <div
                        key={`${logo.alt}-${i}`}
                        className="mr-client-logo"
                        aria-hidden={i >= CLIENT_LOGOS.length ? "true" : undefined}
                      >
                        <img src={logo.src} alt={i < CLIENT_LOGOS.length ? logo.alt : ""} loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 02/12: SERVICES & CAPABILITIES (REACT SECTION 3 + PLATES)
            ============================================================ */}
        <section className="mr-sheet-block" id="services" aria-label="Services">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/12: End-to-end execution" right="27 specialized services" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      END-TO-END EXECUTION
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Digital Marketing &amp; Web Development in Pune.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Four core architectural pillars. 27 specialized services. Delivered by senior
                      engineers with direct accountability for timelines, rankings and measurable
                      commercial growth.
                    </p>
                    <Link href="/services" className="mr-btn mr-btn--secondary">
                      <span>Explore All 27 Services →</span>
                    </Link>
                  </div>
                </div>

                {/* 8 Core Growth Services Grid from React Homepage */}
                <div className="mr-services-8-grid">
                  {CORE_SERVICES_8.map((srv) => (
                    <article key={srv.idx} className="mr-service-box" data-swb-kind="box">
                      <div>
                        <div className="mr-service-head">
                          <span
                            className="mr-service-badge"
                            style={{ backgroundColor: srv.badgeBg, color: srv.badgeColor }}
                          >
                            {srv.idx}
                          </span>
                          <span className="mr-mono-11">PILLAR</span>
                        </div>
                        <h3 className="mr-h4" style={{ marginTop: 14, marginBottom: 10 }} data-swb-kind="text">
                          {srv.title}
                        </h3>
                        <p className="mr-body" style={{ fontSize: 15 }} data-swb-kind="text">
                          {srv.desc}
                        </p>
                      </div>

                      <div>
                        <ul className="mr-service-ul">
                          {srv.bullets.map((b) => (
                            <li key={b} className="mr-service-li">
                              <span>✓</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        <a href={srv.href} className="mr-mono-11" style={{ color: "var(--mr-ink)", borderBottom: "1px solid var(--mr-ink)" }}>
                          View Service Details →
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Full 27-Capability CMYK Four Plates Breakdown */}
                <div className="mr-plates-list" data-swb-kind="box">
                  {FOUR_PLATES.map((plate) => (
                    <div key={plate.code} className="mr-plate-row">
                      <div
                        className="mr-plate-swatch"
                        style={{ backgroundColor: plate.bg, color: plate.fg }}
                      >
                        {plate.code}
                      </div>
                      <div className="mr-plate-title-col">
                        <h3 className="mr-h3" data-swb-kind="text">
                          {plate.title}
                        </h3>
                      </div>
                      <div className="mr-plate-detail-col">
                        <p className="mr-body" data-swb-kind="text">
                          {plate.desc}
                        </p>
                        <div className="mr-plate-pills">
                          {plate.links.map((lk, idx) => (
                            <React.Fragment key={lk.href}>
                              <a href={lk.href} className="mr-plate-link">
                                {lk.label}
                              </a>
                              {idx < plate.links.length - 1 && <span>·</span>}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                      <div className="mr-plate-price-col">
                        <span className="mr-mono-13" data-swb-kind="text">
                          {plate.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* React Bottom Proposal Strip */}
                <div className="mr-service-foot-bar" data-swb-kind="box">
                  <div>
                    <strong className="mr-h4" style={{ display: "block", fontSize: 19 }}>
                      Need a bespoke combination of services?
                    </strong>
                    <p className="mr-body" style={{ fontSize: 15, marginTop: 4 }}>
                      We configure custom multi-disciplinary sprints with transparent fixed pricing
                      and zero lock-in contracts.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <a href="https://inranktech.com/services" className="mr-btn mr-btn--secondary">
                      Explore All 27 Services
                    </a>
                    <a href="https://inranktech.com/contact" className="mr-btn mr-btn--primary">
                      <span>Request Service Proposal</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/12: OPERATING PHILOSOPHY / MANIFESTO (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" id="studio" aria-label="Operating philosophy">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/12: Operating philosophy" right="Direct senior engineering" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-manifesto-grid">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 12 }}
                    >
                      OUR OPERATING PHILOSOPHY
                    </span>
                    <h2
                      className="mr-h2"
                      style={{ color: "var(--mr-paper)", fontSize: "clamp(40px, 5.2vw, 72px)" }}
                      data-swb-kind="text"
                    >
                      Built like an internal growth team. Priced like an agile agency.
                    </h2>
                    <p
                      className="mr-lead"
                      style={{ color: "var(--mr-paper)", fontSize: 20, marginTop: 22 }}
                      data-swb-kind="text"
                    >
                      Most Pune agencies hand client accounts to junior interns after signing the
                      contract. We eliminated account managers, interns and agency markups
                      entirely.
                    </p>
                    <p
                      className="mr-body"
                      style={{ color: "var(--mr-dark-muted)", marginTop: 14 }}
                      data-swb-kind="text"
                    >
                      At Inrank, you collaborate directly with senior growth architects and
                      full-stack software engineers based at our Baner office. We measure success by
                      bottom-line commercial impact: qualified sales leads, inbound phone inquiries,
                      Google Business Profile (GMB) prominence and verified revenue growth.
                    </p>
                  </div>

                  <div className="mr-manifesto-points" data-swb-kind="box">
                    {[
                      {
                        idx: "01",
                        title: "Direct Senior Ownership",
                        desc: "Zero junior account managers. You speak directly with the engineers shipping your code and tuning your search rankings."
                      },
                      {
                        idx: "02",
                        title: "100% Code & Asset Ownership",
                        desc: "You own every line of code, domain asset, analytics tracking setup and ad account from Day 1. No hosting hostage or vendor lock-in."
                      },
                      {
                        idx: "03",
                        title: "Engineered for Conversion Speed",
                        desc: "We don't build sluggish theme templates. Every website is engineered for sub-second load times and 90+ Google Lighthouse scores."
                      }
                    ].map((pt) => (
                      <div key={pt.idx} className="mr-manifesto-item">
                        <span className="mr-manifesto-idx">{pt.idx}</span>
                        <div>
                          <h3
                            className="mr-h4"
                            style={{ color: "var(--mr-paper)", marginBottom: 8 }}
                            data-swb-kind="text"
                          >
                            {pt.title}
                          </h3>
                          <p
                            className="mr-body"
                            style={{ color: "var(--mr-dark-muted)", fontSize: 15 }}
                            data-swb-kind="text"
                          >
                            {pt.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 04/12: 4-STAGE OPERATING MODEL + 17-TOOL STACK
            ============================================================ */}
        <section className="mr-sheet-block" id="process" aria-label="4-step engagement">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 04/12: Proven methodology" right="7 to 14 day sprint cycle" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      PROVEN METHODOLOGY
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      A simple, proven 4-step engagement.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      From initial technical audit to revenue scaling, our sprint cycle delivers
                      measurable outcomes within 7 to 14 days.
                    </p>
                  </div>
                </div>

                <div className="mr-process-grid" data-swb-kind="box">
                  {PROCESS_STAGES.map((step) => (
                    <div key={step.num} className="mr-step-col">
                      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        <div className="mr-step-top">
                          <span className="mr-mono-13" data-swb-kind="text">
                            {step.kicker}
                          </span>
                          <div className="mr-ink-patches" aria-hidden="true">
                            {[0, 1, 2, 3].map((patchIdx) => {
                              const colors = [
                                "var(--mr-key-25)",
                                "var(--mr-key-50)",
                                "var(--mr-key-75)",
                                "var(--mr-ink)"
                              ];
                              const active = patchIdx < step.filled;
                              return (
                                <span
                                  key={patchIdx}
                                  className="mr-ink-patch"
                                  style={{
                                    backgroundColor: active ? colors[patchIdx] : "transparent",
                                    borderColor: active ? "transparent" : "var(--mr-border-subtle)"
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        <h3 className="mr-h4" style={{ fontSize: 21 }} data-swb-kind="text">
                          {step.title}
                        </h3>
                        <p className="mr-body" style={{ fontSize: 15 }} data-swb-kind="text">
                          {step.desc}
                        </p>
                      </div>

                      <ul className="mr-service-ul" style={{ marginTop: 12, marginBottom: 4 }}>
                        {step.bullets.map((b) => (
                          <li key={b} className="mr-service-li">
                            <span>·</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Continuous 17-Tool Growth Tech Stack Strip */}
                <div className="mr-stack-bar" data-swb-kind="box">
                  <div className="mr-stack-label">
                    <span>Growth Tech Stack:</span>
                  </div>
                  <div className="mr-stack-marquee-mask">
                    <div className="mr-stack-track">
                      {[...TECH_STACK_TOOLS, ...TECH_STACK_TOOLS].map((tool, i) => (
                        <div
                          key={`${tool.name}-${i}`}
                          className="mr-tool-pill"
                          aria-hidden={i >= TECH_STACK_TOOLS.length ? "true" : undefined}
                        >
                          {tool.src === "nextjs" ? (
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10a9.96 9.96 0 0 0 5.936-1.958L9.662 8.75v6.5h-1.4V7.25h1.68l8.842 12.063A9.963 9.963 0 0 0 22 12c0-5.523-4.477-10-10-10Zm2.65 11.45-1.35-1.84V7.25h1.35v6.2Z" />
                            </svg>
                          ) : tool.src === "html5" ? (
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="#e34f26" aria-hidden="true">
                              <path d="M4 3l1.45 16.25L12 21l6.55-1.75L20 3H4Zm12.4 5.2H9.3l.2 2.2h6.7l-.55 5.95L12 17.4l-3.65-1.05-.25-2.8h2.1l.15 1.4 1.65.45 1.65-.45.2-2.25H7.7l-.55-6.1h9.45l-.2 1.6Z" />
                            </svg>
                          ) : (
                            <img src={tool.src} alt="" width={16} height={16} aria-hidden="true" />
                          )}
                          <span>{tool.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 05/12: INDUSTRY NICHES & 4 ACCOUNTABLE PILLARS
            ============================================================ */}
        <section className="mr-sheet-block" id="niches" aria-label="Industry expertise">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 05/12: Industry expertise" right="Pune commercial sectors" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      INDUSTRY EXPERTISE
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Niches we know inside-out.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Tailored growth playbooks designed for the commercial dynamics of Pune&apos;s
                      leading sectors.
                    </p>
                  </div>
                </div>

                <div className="mr-niches-grid">
                  {INDUSTRY_NICHES.map((niche) => (
                    <div key={niche.sector} className="mr-niche-card" data-swb-kind="box">
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        {niche.sector}
                      </span>
                      <h3 className="mr-h4" data-swb-kind="text">
                        {niche.title}
                      </h3>
                      <p className="mr-body" style={{ fontSize: 15 }} data-swb-kind="text">
                        {niche.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 4 Accountable Growth Pillars from React Homepage */}
                <div className="mr-pillars-grid">
                  {GROWTH_PILLARS.map((pl) => {
                    const isFeat = !!pl.featured;
                    return (
                      <a
                        key={pl.kicker}
                        href={pl.href}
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
                          {pl.sub} →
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
            SECTION 06/12: PROVABLE IMPACT & BIG NUMBERS (DARK SHEET)
            ============================================================ */}
        <section className="mr-sheet-block" id="proof" aria-label="Provable impact">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 06/12: Provable impact" right="Verified commercial metrics" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet mr-sheet--dark">
                <div className="mr-proof-split">
                  <div>
                    <span
                      className="mr-mono-11"
                      style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 12 }}
                    >
                      PROVABLE IMPACT
                    </span>
                    <h2
                      className="mr-h2"
                      style={{ color: "var(--mr-paper)", fontSize: "clamp(40px, 5vw, 70px)" }}
                      data-swb-kind="text"
                    >
                      Numbers that move P&amp;Ls, not just dashboards.
                    </h2>
                    <p className="mr-body" style={{ color: "var(--mr-dark-muted)", marginTop: 18 }} data-swb-kind="text">
                      Measured commercial outcomes achieved for ambitious brands across Pune, Mumbai
                      and national markets.
                    </p>

                    <div className="mr-highlights-row">
                      <div className="mr-highlight-box" data-swb-kind="box">
                        <strong className="mr-fact-stat">50+</strong>
                        <span className="mr-mono-13" style={{ color: "var(--mr-yellow)", marginTop: 6 }}>
                          Pune Deployments
                        </span>
                        <span className="mr-mono-11" style={{ color: "var(--mr-dark-muted)" }}>
                          Live Production Portals
                        </span>
                      </div>
                      <div className="mr-highlight-box" data-swb-kind="box">
                        <strong className="mr-fact-stat">4.9★</strong>
                        <span className="mr-mono-13" style={{ color: "var(--mr-cyan)", marginTop: 6 }}>
                          Client Rating
                        </span>
                        <span className="mr-mono-11" style={{ color: "var(--mr-dark-muted)" }}>
                          Google &amp; Justdial Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mr-facts-grid">
                    {PROOF_FACTS.map((fact) => (
                      <div key={fact.tag} className="mr-fact-card" data-swb-kind="box">
                        <div className="mr-fact-head">
                          <strong className="mr-fact-stat" data-swb-kind="text">
                            {fact.stat}
                          </strong>
                          <span className="mr-fact-tag" style={{ backgroundColor: fact.bg }}>
                            {fact.tag}
                          </span>
                        </div>
                        <div className="mr-mono-13" style={{ color: "var(--mr-paper)" }} data-swb-kind="text">
                          {fact.title}
                        </div>
                        <p className="mr-body" style={{ fontSize: 14, color: "var(--mr-dark-muted)" }} data-swb-kind="text">
                          {fact.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: Engineering Standard" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 07/12: WORK SHOWCASE & REAL CASE STUDIES
            ============================================================ */}
        <section className="mr-sheet-block" id="work" aria-label="Commercial portfolio">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 07/12: Commercial portfolio" right="Real client screenshots" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      COMMERCIAL PORTFOLIO
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Real websites. Engineered for commercial dominance.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Substantiated outcomes. Not empty marketing adjectives. Explore our recent
                      deployments.
                    </p>
                    <Link href="/work" className="mr-btn mr-btn--secondary">
                      <span>View All Work →</span>
                    </Link>
                  </div>
                </div>

                <div className="mr-work-grid">
                  {CASE_STUDIES.map((cs) => (
                    <Link key={cs.jobNo} href={cs.href} className="mr-work-card">
                      <div className="mr-work-thumb">
                        <img src={cs.img} alt={cs.alt} width={640} height={480} loading="lazy" />
                        <span className="mr-work-badge">{cs.metric}</span>
                      </div>
                      <div className="mr-work-caption">
                        <div className="mr-work-left">
                          <span className="mr-mono-11" data-swb-kind="text">
                            {cs.jobNo} · {cs.category}
                          </span>
                          <h3 className="mr-h4" data-swb-kind="text">
                            {cs.title}
                          </h3>
                          <p className="mr-body" style={{ fontSize: 15, marginTop: 4 }} data-swb-kind="text">
                            {cs.desc}
                          </p>
                        </div>
                        <div className="mr-work-right">
                          <span className="mr-mono-11" data-swb-kind="text">
                            {cs.year}
                          </span>
                          <span className="mr-mono-13" data-swb-kind="text">
                            {cs.pill}
                          </span>
                          <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                            View Work →
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 08/12: COMPARISON MATRIX (INRANK VS LEGACY AGENCIES)
            ============================================================ */}
        <section className="mr-sheet-block" id="comparison" aria-label="Inrank vs legacy agencies">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 08/12: The Inrank difference" right="Specification comparison" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      THE INRANK DIFFERENCE
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      How Inrank outperforms traditional agencies.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      A clear, objective look at how our direct engineering model delivers higher ROI
                      than traditional retainers.
                    </p>
                  </div>
                </div>

                <div className="mr-table-wrap" data-swb-kind="box">
                  <table className="mr-comp-table">
                    <thead>
                      <tr>
                        <th>Evaluation Metric</th>
                        <th className="mr-comp-col-hi">Inrank Technologies</th>
                        <th>Traditional Agencies</th>
                        <th>Freelancers / Solo Devs</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.metric}>
                          <td>
                            <strong>{row.metric}</strong>
                          </td>
                          <td className="mr-comp-col-hi">
                            <span className="mr-comp-badge">{row.inrank}</span>
                          </td>
                          <td>{row.traditional}</td>
                          <td>{row.freelancer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 09/12: PEOPLE, BANER OFFICE & TESTIMONIALS
            ============================================================ */}
        <section className="mr-sheet-block" id="about" aria-label="People and reviews">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 09/12: Leadership & signed-off proofs" right="Baner Office, Pune" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                {/* Founder Card from React Section 10 */}
                <div className="mr-founder-card" data-swb-kind="box">
                  <div className="mr-founder-profile">
                    <img
                      src="/images/lead-growth-engineer.jpg"
                      alt="Prasad Mhaske - Founder & Lead Growth Architect, Inrank Technologies"
                      width={280}
                      height={280}
                      className="mr-founder-avatar"
                    />
                    <h3 className="mr-h4" style={{ marginTop: 8 }} data-swb-kind="text">
                      Prasad Mhaske
                    </h3>
                    <span className="mr-mono-13" style={{ color: "var(--mr-magenta)" }}>
                      Founder &amp; Lead Growth Architect
                    </span>
                    <span className="mr-mono-11">Baner Office, Pune</span>
                  </div>

                  <div>
                    <blockquote className="mr-founder-quote" data-swb-kind="text">
                      &ldquo;When you hire Inrank, you don&apos;t get passed to an account manager who
                      learned marketing last month. With 8+ years executing high-performance technical
                      SEO, custom web architectures and full-funnel CRO across Maharashtra, our
                      engineering leadership directly directs strategy, reviews code and optimizes
                      campaigns for every client.&rdquo;
                    </blockquote>
                    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mr-btn mr-btn--primary"
                      >
                        <span>Message Lead Architect on WhatsApp</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <Link href="/about" className="mr-btn mr-btn--secondary">
                        <span>Read About Our Baner Office</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Signed-Off Client Quotes from React Section 11 */}
                <div className="mr-sheet-header" id="testimonials">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      CLIENT REVIEWS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      What founders actually say.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Feedback from business owners and marketing heads who scaled their digital
                      revenue with Inrank.
                    </p>
                  </div>
                </div>

                <div className="mr-proof-grid">
                  {TESTIMONIALS.map((t) => (
                    <article key={t.name} className="mr-proof-card" data-swb-kind="box">
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                          <div className="mr-proof-stamp" style={{ marginBottom: 0 }}>
                            OK TO PRINT
                          </div>
                          <span className="mr-mono-13" style={{ color: "var(--mr-ink)" }}>
                            ★★★★★
                          </span>
                        </div>
                        <blockquote className="mr-proof-quote" data-swb-kind="text">
                          {t.quote}
                        </blockquote>
                      </div>
                      <div className="mr-proof-author">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          width={44}
                          height={44}
                          className="mr-proof-avatar"
                        />
                        <div>
                          <div className="mr-mono-13" data-swb-kind="text">
                            {t.name}
                          </div>
                          <div className="mr-mono-11" data-swb-kind="text">
                            {t.role}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 10/12: TRANSPARENT PRICING (INTERACTIVE 3-TAB RATE CARD)
            ============================================================ */}
        <section className="mr-sheet-block" id="pricing" aria-label="Pricing architecture">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 10/12: Rate card" right="No hourly creep · Zero lock-in" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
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

                {/* Interactive Category Tabs: Web / SEO / Social */}
                <PricingRateTabs groups={PRICING_TAB_GROUPS} />

                {/* Value Guarantee & Add-Ons Bar */}
                <div className="mr-guarantee-bar" data-swb-kind="box">
                  <div>
                    <h4 className="mr-h4" style={{ fontSize: 18 }}>
                      Transparent Add-Ons &amp; Renewals
                    </h4>
                    <p className="mr-body" style={{ fontSize: 15, marginTop: 4 }}>
                      Extra pages: <strong>₹999/page</strong> · Hosting &amp; SSL renewal after
                      year 1: <strong>₹3,999/year</strong> · 100% Client Code &amp; Domain Ownership.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                    <a href="tel:+918788823182" className="mr-btn mr-btn--secondary">
                      <span>+91 87888 23182</span>
                    </a>
                    <a href="https://inranktech.com/contact" className="mr-btn mr-btn--primary">
                      <span>Request Custom Proposal</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 11/12: PREFLIGHT FAQ ACCORDION (ALL 6 REACT FAQS)
            ============================================================ */}
        <section className="mr-sheet-block" id="faq" aria-label="Common questions">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 11/12: Preflight checks" right="Common questions (AEO)" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      COMMON QUESTIONS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Quick answers before the call.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Transparent answers about our fixed-price sprints, code ownership and Pune
                      engineering process.
                    </p>
                  </div>
                </div>

                <PreflightAccordion items={FAQS} />
              </div>
            </div>

            <ColourBarLine label="Inrank: SEO · WEB · ADS · CRO" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 12/12: GROWTH JOURNAL (2027 BLOGS) + DUAL CLOSING CARDS
            ============================================================ */}
        <section className="mr-sheet-block" id="journal" aria-label="Growth journal and closing CTAs">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 12/12: Growth journal & next step" right="2027 playbooks & call booking" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 10 }}>
                      GROWTH JOURNAL · 2027 INSIGHTS
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Growth journal.
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <p className="mr-body" data-swb-kind="text">
                      Notes on 2027 SEO, AEO, GEO, Hostinger cloud velocity and lowering customer
                      acquisition cost: written by the engineers shipping the work.
                    </p>
                    <Link href="/blog" className="mr-btn mr-btn--secondary">
                      <span>All articles →</span>
                    </Link>
                  </div>
                </div>

                <div className="mr-article-list" data-swb-kind="box">
                  <PressArticleRow
                    date="2027 PLAYBOOK"
                    title="How Inrank Helps Businesses Generate Revenue & Acquire More Customers at Lower Cost in 2027"
                    readTime="10 min read"
                    href="/blog/how-inrank-generates-revenue-more-customers-less-cost"
                    thumb="/images/proof-ecommerce-roas.jpg"
                    alt="Revenue Generation & Lower CAC in 2027"
                  />
                  <PressArticleRow
                    date="2027 STRATEGY"
                    title="Digital Marketing Trends 2027: Mastering SEO, AEO, GEO & AI Search for Maximum ROI"
                    readTime="9 min read"
                    href="/blog/digital-marketing-trends-2027-seo-aeo-geo-playbook"
                    thumb="/images/service-ai-seo-agency.jpg"
                    alt="Mastering SEO AEO and GEO in 2027"
                  />
                  <PressArticleRow
                    date="INFRASTRUCTURE"
                    title="Hostinger & Inrank Agency Partnership: Sub-1.2s Cloud & WordPress Infrastructure"
                    readTime="7 min read"
                    href="/blog/hostinger-inrank-agency-partnership-pune-cloud-hosting"
                    thumb="/images/pune-tech-hub.jpg"
                    alt="Hostinger NVMe Cloud Infrastructure for Pune Businesses"
                  />
                </div>

                {/* React Section 15 Dual Closing CTA Cards */}
                <div id="contact" className="mr-closing-grid">
                  <div className="mr-close-card mr-close-card--dark" data-swb-kind="box">
                    <div>
                      <span
                        className="mr-mono-11"
                        style={{ color: "var(--mr-yellow)", display: "block", marginBottom: 14 }}
                      >
                        TAKE THE NEXT STEP
                      </span>
                      <h3 className="mr-h3" style={{ color: "var(--mr-paper)", fontSize: 34 }} data-swb-kind="text">
                        Ready to turn search traffic into predictable revenue?
                      </h3>
                      <p className="mr-body" style={{ color: "var(--mr-dark-muted)", marginTop: 14 }} data-swb-kind="text">
                        Talk directly to our senior growth engineering pod about your business goals,
                        target keywords and market expansion across Pune.
                      </p>
                    </div>
                    <a
                      href="https://inranktech.com/contact"
                      className="mr-btn mr-btn--light"
                      style={{ width: "fit-content" }}
                    >
                      <span>Book a Free 30-Min Strategy Call</span>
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
