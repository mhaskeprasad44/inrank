import React from "react";
import Link from "next/link";
import OverprintHeadline from "@/components/OverprintHeadline";
import { CropMarks, RegTarget } from "@/components/MotionPrimitives";
import { WHATSAPP_URL } from "@/lib/siteData";

export default function SiteFooter() {
  return (
    <footer className="mr-footer-wrap" id="colophon">
      <div className="mr-colophon-inner">
        <div className="mr-slug-line">
          <div className="mr-slug-left">
            <span>Inrank: Digital Growth Agency</span>
          </div>
          <RegTarget />
          <span>Last sheet: Colophon</span>
        </div>

        <div className="mr-paper-wrap">
          <CropMarks />
          <div className="mr-colophon-sheet">
            <div className="mr-colophon-content">
              <OverprintHeadline
                text={"Tell us what\nyou're building."}
                tag="h2"
                autoFit={false}
                fontSizeCss="clamp(40px, 6.8cqw, 96px)"
                blend="Screen"
                plateA="#ff2d3a"
                plateB="#2dff7a"
                plateC="#3d5bff"
                rest={14}
                drift={30}
                intro
                leading={0.92}
              />

              <div className="mr-colophon-cta">
                <p className="mr-colophon-lead" data-swb-kind="text">
                  We&apos;ll show you how we&apos;d build it. A reply within one business day,
                  direct consultation with our senior pod and a full technical audit + fixed
                  milestone estimate.
                </p>
                <div className="mr-colophon-contact">
                  <Link href="/contact" className="mr-btn mr-btn--light">
                    <span>Start a project</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mr-btn mr-btn--light-outline"
                  >
                    <span>WhatsApp us ↗</span>
                  </a>
                </div>
              </div>

              <div className="mr-colophon-cols">
                <div className="mr-col-block">
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <img
                      src="/img/inrank-white-logo.svg"
                      alt="Inrank Technologies"
                      width={28}
                      height={28}
                    />
                    <span className="mr-mono-13" style={{ color: "var(--mr-paper)" }}>
                      Inrank Technologies
                    </span>
                  </div>
                  <p className="mr-body" style={{ fontSize: 14, color: "var(--mr-dark-muted)" }}>
                    Performance-first digital growth engineering, conversion-engineered web
                    platforms and authoritative search dominance. Built by senior engineers in
                    Baner, Pune since 2018.
                  </p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 4 }}>
                    <a
                      href="https://www.linkedin.com/company/inrank-technologies/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-mono-11"
                      style={{ color: "var(--mr-paper)" }}
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://www.instagram.com/inranktech/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-mono-11"
                      style={{ color: "var(--mr-paper)" }}
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.facebook.com/profile.php?id=61590051255129"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-mono-11"
                      style={{ color: "var(--mr-paper)" }}
                    >
                      Facebook
                    </a>
                  </div>
                </div>

                <div className="mr-col-block">
                  <span className="mr-col-head">Company</span>
                  <Link href="/about" className="mr-col-link">
                    About Inrank
                  </Link>
                  <Link href="/about#leadership" className="mr-col-link">
                    Leadership Profile
                  </Link>
                  <Link href="/work" className="mr-col-link">
                    Our Work &amp; Portfolio
                  </Link>
                  <Link href="/work" className="mr-col-link">
                    View All Work
                  </Link>
                  <Link href="/pricing" className="mr-col-link">
                    Pricing Architecture
                  </Link>
                  <Link href="/contact" className="mr-col-link">
                    Baner Office
                  </Link>
                </div>

                <div className="mr-col-block">
                  <span className="mr-col-head">Pune, India &amp; Global</span>
                  <Link
                    href="/seo-agency-in-india"
                    className="mr-col-link"
                    style={{ color: "var(--mr-cyan)" }}
                  >
                    SEO Agency in India
                  </Link>
                  <Link
                    href="/website-development-company-in-india"
                    className="mr-col-link"
                    style={{ color: "var(--mr-cyan)" }}
                  >
                    Web Development Company in India
                  </Link>
                  <Link
                    href="/digital-marketing-agency-in-india"
                    className="mr-col-link"
                    style={{ color: "var(--mr-cyan)" }}
                  >
                    Digital Marketing Agency in India
                  </Link>
                  <Link
                    href="/global-outsourcing-partnerships"
                    className="mr-col-link"
                    style={{ color: "var(--mr-cyan)" }}
                  >
                    Global Outsourcing &amp; Partnerships
                  </Link>
                  <Link
                    href="/seo-company-in-pune"
                    className="mr-col-link"
                    style={{ color: "var(--mr-yellow)" }}
                  >
                    SEO Company in Pune
                  </Link>
                  <Link
                    href="/website-design-company-in-pune"
                    className="mr-col-link"
                    style={{ color: "var(--mr-yellow)" }}
                  >
                    Website Design Company in Pune
                  </Link>
                  <Link
                    href="/digital-marketing-agency-in-pune"
                    className="mr-col-link"
                    style={{ color: "var(--mr-yellow)" }}
                  >
                    Digital Marketing Agency in Pune
                  </Link>
                  <Link
                    href="/seo-services-pune"
                    className="mr-col-link"
                    style={{ color: "var(--mr-yellow)" }}
                  >
                    AI Search &amp; Maps 3-Pack Pune
                  </Link>
                  <Link href="/services" className="mr-col-link">
                    All 27 Services
                  </Link>
                </div>

                <div className="mr-col-block">
                  <span className="mr-col-head">Pune HQ &amp; Verified Partner</span>
                  <span className="mr-body" style={{ fontSize: 13, color: "var(--mr-paper)" }}>
                    Office No. 11, Shree Bhagwati Suvarna Complex, Pancard Club Rd, Baner, Pune
                    411045, India
                  </span>
                  <span className="mr-mono-11" style={{ color: "var(--mr-dark-muted)" }}>
                    Baner · Balewadi · Hinjewadi · Aundh · Kothrud · PCMC
                  </span>
                  <a href="tel:+918788823182" className="mr-col-link">
                    +91 87888 23182
                  </a>
                  <a href="mailto:contact@inranktech.com" className="mr-col-link">
                    contact@inranktech.com
                  </a>
                  <div style={{ paddingTop: 6 }}>
                    <Link
                      href="/hostinger-partner"
                      aria-label="Verified Hostinger Agency Partner"
                      style={{ display: "inline-flex" }}
                    >
                      <img
                        src="/hostinger-partner-badge/svg/Badge_brand_dark.svg"
                        alt="Hostinger Agency Partner Badge"
                        width={128}
                        height={48}
                      />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mr-colophon-bar">
                <span>© 2026 Inrank Technologies Pvt Ltd · Baner, Pune, India. All rights reserved.</span>
                <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                  <Link href="/privacy-policy">Privacy &amp; Terms</Link>
                  <Link href="/contact">Contact Us</Link>
                </div>
              </div>
            </div>

            <div className="mr-colour-strip" aria-hidden="true">
              <span style={{ backgroundColor: "var(--mr-cyan)" }} />
              <span style={{ backgroundColor: "var(--mr-magenta)" }} />
              <span style={{ backgroundColor: "var(--mr-yellow)" }} />
              <span style={{ backgroundColor: "var(--mr-dark-raised)" }} />
              <span style={{ backgroundColor: "var(--mr-cyan-50)" }} />
              <span style={{ backgroundColor: "var(--mr-magenta-50)" }} />
              <span style={{ backgroundColor: "var(--mr-yellow-50)" }} />
              <span style={{ backgroundColor: "var(--mr-key-50)" }} />
              <span style={{ backgroundColor: "var(--mr-red)" }} />
              <span style={{ backgroundColor: "var(--mr-green)" }} />
              <span style={{ backgroundColor: "var(--mr-blue)" }} />
              <span style={{ backgroundColor: "var(--mr-key-25)" }} />
            </div>
          </div>
        </div>

        <div className="mr-slug-line">
          <div className="mr-cmyk-bar" aria-hidden="true">
            <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-cyan)" }} />
            <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-magenta)" }} />
            <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-yellow)" }} />
            <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-ink)" }} />
          </div>
          <span>Screen: R G B</span>
        </div>
      </div>
    </footer>
  );
}
