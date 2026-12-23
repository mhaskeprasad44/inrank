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
import { BLOG_ARTICLES } from "@/lib/blogData";

const REFERRAL_URL = "https://www.hostinger.com/in?REFERRALCODE=WGPTHEILLXDZ";
const CANONICAL_URL =
  "https://inranktech.com/blog/hostinger-referral-code-20-percent-discount-guide";

export const metadata: Metadata = {
  title:
    "Hostinger 20% Off Referral Guide (Code: WGPTHEILLXDZ): Eligible Plans, Rules & Setup | Inrank",
  description:
    "How to claim an extra 20% Hostinger referral discount on eligible 12-month+ Web, WordPress, Cloud and VPS plans using referral code WGPTHEILLXDZ, plus official rules & exclusions.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    title:
      "Hostinger 20% Off Referral Guide (Code: WGPTHEILLXDZ): Eligible Plans, Rules & Setup",
    description:
      "Step-by-step guide to claiming 20% off eligible 12+ month Hostinger hosting plans with full transparency on exclusions and partner rules.",
    publishedTime: "2026-12-05T12:00:00+05:30",
    modifiedTime: "2026-12-05T18:00:00+05:30",
    authors: ["Prasad Mhaske"],
    images: [
      {
        url: "/images/blog-covers/hostinger-referral-code-20-percent-discount-guide.webp",
        alt: "Hostinger 20% Off Referral Guide"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostinger 20% Off Referral Guide (Code: WGPTHEILLXDZ)",
    description:
      "Claim 20% off eligible 12-month+ Hostinger Web, WordPress, Cloud & VPS plans.",
    images: ["/images/blog-covers/hostinger-referral-code-20-percent-discount-guide.webp"]
  }
};

const REFERRAL_FAQS = [
  {
    q: "How much discount do I get with Hostinger referral code WGPTHEILLXDZ?",
    a: "First-time Hostinger customers who sign up through our official referral link receive a 20% discount at checkout on their first purchase of an eligible 12-month or longer hosting plan."
  },
  {
    q: "Which Hostinger plans are eligible for the 20% referral discount?",
    a: "Eligible services include Shared/Web Hosting, WordPress Hosting, Cloud Hosting, VPS Hosting, Agency Hosting, Hostinger Email, Hostinger Reach, Hostinger AI Builder and single-transaction multi-product bundles on 12+ month billing cycles."
  },
  {
    q: "Are domain names and hosting renewals included in the referral discount?",
    a: "No. Under Hostinger's Referral Program rules, standalone domain registrations, domain renewals and plan upgrades are not eligible for the 20% referral discount and referral discounts cannot be stacked with other referral coupons."
  },
  {
    q: "Can Inrank Technologies set up and optimize my Hostinger website after I purchase it?",
    a: "Yes. You keep 100% ownership of your Hostinger account and domain and our Baner, Pune engineering pod can build or migrate your Next.js, React, or WordPress site to hit sub-1.2s Core Web Vitals within 5–7 days."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${CANONICAL_URL}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": CANONICAL_URL
      },
      headline:
        "Hostinger 20% Off Referral Guide (Code: WGPTHEILLXDZ): Eligible Plans, Rules & Setup",
      description:
        "Complete guide to claiming Hostinger's 20% first-time referral discount on 12+ month hosting plans, including eligible services, exclusions and sub-1.2s setup.",
      image: ["https://inranktech.com/images/blog-covers/hostinger-referral-code-20-percent-discount-guide.webp"],
      datePublished: "2026-12-05T12:00:00+05:30",
      dateModified: "2026-12-05T18:00:00+05:30",
      keywords: [
        "Hostinger referral code",
        "Hostinger 20% discount",
        "WGPTHEILLXDZ",
        "Hostinger India hosting",
        "Hostinger Agency Partner"
      ],
      about: [
        { "@type": "Thing", name: "Hostinger Referral Program" },
        { "@type": "Thing", name: "Cloud Web Hosting" },
        { "@type": "Thing", name: "WordPress Hosting" }
      ],
      author: {
        "@type": "Person",
        name: "Prasad Mhaske",
        jobTitle: "Founder & Lead Growth Architect",
        worksFor: {
          "@type": "Organization",
          name: "Inrank Technologies Pvt Ltd"
        }
      },
      publisher: {
        "@type": "Organization",
        name: "Inrank Technologies Pvt Ltd",
        url: "https://inranktech.com"
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: REFERRAL_FAQS.map((item) => ({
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
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://inranktech.com/blog" },
        { "@type": "ListItem", position: 3, name: "Hostinger 20% Referral Guide", item: CANONICAL_URL }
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

export default function HostingerReferralBlogPage() {
  const eligibilityRows = [
    {
      product: "Web / WordPress Hosting (12+ Months)",
      status: "Eligible: 20% Off",
      note: "First-time Hostinger customers only"
    },
    {
      product: "Cloud & Agency Hosting (12+ Months)",
      status: "Eligible: 20% Off",
      note: "Recommended for sub-1.2s business & WooCommerce sites"
    },
    {
      product: "VPS Hosting & Hostinger Email (12+ Months)",
      status: "Eligible: 20% Off",
      note: "Includes single-transaction multi-product bundles"
    },
    {
      product: "Standalone Domains, Renewals & Upgrades",
      status: "Not Eligible",
      note: "Excluded under official Hostinger Referral Program terms"
    }
  ];

  const related = BLOG_ARTICLES.filter(
    (a) => a.slug !== "hostinger-referral-code-20-percent-discount-guide"
  ).slice(0, 3);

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
            SECTION 01/03: REFERRAL GUIDE COVER
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Hostinger 20% Off Referral Guide">
          <SlugLine
            left="INRANK: HOSTINGER REFERRAL GUIDE"
            right="SECTION 01/03: ARTICLE"
            showCenterTarget
          />

          <div className="mr-paper-wrap">
            <CropMarks />
            <div className="mr-sheet mr-sheet--cover">
              <div className="mr-cover-meta-row" data-swb-kind="text">
                <Link href="/blog" className="mr-mono-13" style={{ textDecoration: "none" }}>
                  ← BACK TO ALL PLAYBOOKS
                </Link>
                <span className="mr-mono-11">HOSTING &amp; CLOUD · 6 MIN READ · DEC 05, 2026</span>
              </div>

              <OverprintHeadline
                text={"Hostinger 20% Off\nReferral Guide."}
                tag="h1"
                autoFit={false}
                fontSizeCss="clamp(36px, 5.4cqw, 76px)"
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
                    Use verified referral code <strong>WGPTHEILLXDZ</strong> to claim an{" "}
                    <strong>extra 20% off on top of Hostinger&apos;s displayed plan discount</strong>{" "}
                    at checkout on first-time 12-month+ Web, WordPress, Cloud and VPS plans, while
                    keeping 100% account ownership.
                  </p>

                  <div className="mr-cover-actions">
                    <a
                      href={REFERRAL_URL}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Claim 20% Off on Hostinger</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/hostinger-partner" className="mr-btn mr-btn--secondary">
                      <span>View Hostinger Partner Page →</span>
                    </Link>
                  </div>

                  <div className="mr-cover-trust">
                    <img
                      src="/hostinger-partner-badge/svg/Badge_brand_dark.svg"
                      alt="Verified Hostinger Agency Partner"
                      width={132}
                      height={49}
                    />
                    <span className="mr-mono-11">
                      REFERRAL CODE: WGPTHEILLXDZ · 30-DAY MONEY-BACK GUARANTEE
                    </span>
                  </div>
                </div>

                <aside className="mr-ticket" aria-label="Referral Spec" data-swb-kind="box">
                  <div className="mr-ticket-head">
                    <span className="mr-mono-11">REFERRAL SPEC</span>
                    <CmykStrip />
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">REFERRAL CODE</span>
                    <span className="mr-mono-13">WGPTHEILLXDZ</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">REFERRAL BONUS</span>
                    <span className="mr-mono-13">EXTRA 20% ON SITE % OFF</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">MIN BILLING CYCLE</span>
                    <span className="mr-mono-13">12+ MONTHS</span>
                  </div>
                  <div className="mr-ticket-row">
                    <span className="mr-mono-11">REFUND POLICY</span>
                    <span className="mr-mono-13">30-DAY GUARANTEE</span>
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
            SECTION 02/03: RULES, ELIGIBILITY TABLE & AEO FAQ
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Referral Rules and Setup">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 02/03: Rules & Setup" right="Official Terms & Disclosure" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-brief-grid">
                  <div className="mr-brief-col" data-swb-kind="box">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      DIRECT ANSWER / EXECUTIVE SUMMARY
                    </span>
                    <h2 className="mr-h3" style={{ fontSize: 28, marginTop: 8 }}>
                      How the 20% Hostinger Referral Discount Works
                    </h2>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      When first-time customers purchase an eligible <strong>12-month or longer</strong>{" "}
                      Hostinger plan through our official referral link (
                      <code>REFERRALCODE=WGPTHEILLXDZ</code>), Hostinger applies an{" "}
                      <strong>extra 20% off on top of the promotional % discount already displayed on Hostinger&apos;s pricing page</strong>{" "}
                      automatically at checkout.
                    </p>
                  </div>

                  <div
                    className="mr-brief-col"
                    style={{ backgroundColor: "var(--mr-paper)", borderColor: "var(--mr-ink)" }}
                    data-swb-kind="box"
                  >
                    <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                      TRANSPARENCY &amp; PARTNER DISCLOSURE
                    </span>
                    <h3 className="mr-h3" style={{ fontSize: 24, marginTop: 8 }}>
                      Independent Partner &amp; Affiliate Notice
                    </h3>
                    <p className="mr-body" style={{ marginTop: 10 }}>
                      Inrank Technologies is an independent Hostinger Agency Partner. Hostinger does
                      not endorse or guarantee Inrank&apos;s individual agency services. When you
                      buy via our referral link, you save 20% and Inrank may earn a partner
                      commission at no extra cost to you.
                    </p>
                  </div>
                </div>

                {/* Step-by-Step Claim */}
                <div className="mr-article-prose" data-swb-kind="box">
                  <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                    01 / 3-STEP ACTIVATION
                  </span>
                  <h2 className="mr-h2" style={{ fontSize: 38, marginTop: 8 }}>
                    How to Claim Your 20% Discount in 60 Seconds
                  </h2>
                  <div className="mr-type-grid" style={{ marginTop: 22 }}>
                    <div className="mr-type-card">
                      <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                        STEP 01
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 20 }}>
                        Open the Referral Link
                      </h3>
                      <p className="mr-body" style={{ fontSize: 14 }}>
                        Click our verified link (<code>?REFERRALCODE=WGPTHEILLXDZ</code>) as a
                        first-time Hostinger customer so the referral token attaches to your
                        session.
                      </p>
                    </div>

                    <div className="mr-type-card">
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        STEP 02
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 20 }}>
                        Choose a 12+ Month Plan
                      </h3>
                      <p className="mr-body" style={{ fontSize: 14 }}>
                        Select Web, WordPress, Cloud, or VPS Hosting for 12, 24, or 48 months. Do
                        not stack extra referral coupons on the same order.
                      </p>
                    </div>

                    <div className="mr-type-card">
                      <span className="mr-mono-11" style={{ color: "var(--mr-ink)" }}>
                        STEP 03
                      </span>
                      <h3 className="mr-h3" style={{ fontSize: 20 }}>
                        Verify 20% Off &amp; Launch
                      </h3>
                      <p className="mr-body" style={{ fontSize: 14 }}>
                        Confirm the 20% referral discount at checkout, complete payment under your
                        own email and optionally book Inrank for sub-1.2s site engineering.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Eligible Plans vs Exclusions Table */}
                <div>
                  <span className="mr-mono-11" style={{ display: "block", marginBottom: 8 }}>
                    02 / OFFICIAL ELIGIBILITY &amp; EXCLUSIONS
                  </span>
                  <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                    What Qualifies for the 20% Referral Discount
                  </h2>

                  <div className="mr-table-scroll">
                    <table className="mr-compare-table">
                      <thead>
                        <tr>
                          <th>Hostinger Product / Plan</th>
                          <th>Referral Eligibility</th>
                          <th>Program Rule</th>
                        </tr>
                      </thead>
                      <tbody>
                        {eligibilityRows.map((row) => (
                          <tr key={row.product}>
                            <td>
                              <strong>{row.product}</strong>
                            </td>
                            <td
                              className={
                                row.status.startsWith("Eligible") ? "mr-compare-win" : undefined
                              }
                            >
                              {row.status}
                            </td>
                            <td>{row.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AEO FAQ */}
                <div>
                  <span
                    className="mr-mono-11"
                    style={{ color: "var(--mr-magenta)", display: "block", marginBottom: 8 }}
                  >
                    03 / ANSWER ENGINE OPTIMIZATION · FAQPAGE SCHEMA
                  </span>
                  <h2 className="mr-h3" style={{ fontSize: 30, marginBottom: 18 }}>
                    Frequently Asked Questions
                  </h2>
                  <PreflightAccordion items={REFERRAL_FAQS} />
                </div>

                {/* CTA Bar */}
                <div className="mr-addons-bar" data-swb-kind="box">
                  <div className="mr-addons-copy">
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                      READY TO LAUNCH ON HOSTINGER?
                    </span>
                    <p className="mr-body" style={{ marginTop: 6 }}>
                      Claim your 20% first-time discount with code <strong>WGPTHEILLXDZ</strong>,
                      or let our Baner, Pune pod build your sub-1.2s website on top of it.
                    </p>
                  </div>
                  <div className="mr-addons-actions">
                    <a
                      href={REFERRAL_URL}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="mr-btn mr-btn--primary"
                    >
                      <span>Claim 20% Off on Hostinger</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link href="/contact" className="mr-btn mr-btn--secondary">
                      <span>Hire Inrank to Build</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <ColourBarLine label="Inrank: AI SEARCH · GEO · ROI" />
          </SheetMotion>
        </section>

        {/* ============================================================
            SECTION 03/03: KEEP READING
            ============================================================ */}
        <section className="mr-sheet-block" aria-label="Keep Reading">
          <SheetMotion className="mr-sheet-block">
            <SlugLine left="Section 03/03: Keep reading" right="More Engineering Playbooks" />

            <div className="mr-paper-wrap">
              <CropMarks />
              <div className="mr-sheet">
                <div className="mr-sheet-header">
                  <div>
                    <span className="mr-mono-11" style={{ display: "block", marginBottom: 12 }}>
                      KEEP READING
                    </span>
                    <h2 className="mr-h2" data-swb-kind="text">
                      Related Engineering Playbooks
                    </h2>
                  </div>
                  <div className="mr-sheet-aside">
                    <Link href="/blog" className="mr-btn mr-btn--secondary">
                      <span>View All Playbooks →</span>
                    </Link>
                  </div>
                </div>

                <div className="mr-blog-grid">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="mr-blog-card"
                      data-swb-kind="box"
                    >
                      <div className="mr-blog-thumb">
                        <img src={item.img} alt={item.title} loading="lazy" />
                      </div>
                      <div className="mr-blog-card-body">
                        <div className="mr-work-meta">
                          <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                            {item.category}
                          </span>
                          <span className="mr-mono-11">{item.readTime}</span>
                        </div>
                        <h3 className="mr-h3" style={{ fontSize: 20 }}>
                          {item.title}
                        </h3>
                        <span className="mr-mono-13" style={{ marginTop: "auto", paddingTop: 8 }}>
                          Read Playbook →
                        </span>
                      </div>
                    </Link>
                  ))}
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
