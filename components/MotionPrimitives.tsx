"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICE_PILLARS_FULL } from "@/lib/siteData";

const MAKEREADY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Exact 17x17 Makeready Registration Crosshair+Circle target (J).
 * Rotates continuously 360deg in the top nav (14s linear infinite).
 */
export function RegTarget({
  spin = false,
  className = ""
}: {
  spin?: boolean;
  className?: string;
}) {
  const inner = (
    <span className={`mr-regmark ${className}`} aria-hidden="true">
      <span className="mr-regmark-circle" />
      <span className="mr-regmark-h" />
      <span className="mr-regmark-v" />
    </span>
  );

  if (!spin) return inner;

  return (
    <motion.span
      style={{ display: "inline-flex", width: 17, height: 17, flexShrink: 0 }}
      animate={{ rotate: 360 }}
      transition={{ duration: 14, ease: "linear", repeat: Infinity }}
      aria-hidden="true"
    >
      {inner}
    </motion.span>
  );
}

/**
 * Four Corner Crop Marks (H) wrapping every Paper Sheet block at -24px offsets.
 */
export function CropMarks() {
  return (
    <>
      <span className="mr-crop mr-crop--tl" aria-hidden="true">
        <span className="mr-crop-v" />
        <span className="mr-crop-h" />
      </span>
      <span className="mr-crop mr-crop--tr" aria-hidden="true">
        <span className="mr-crop-v" />
        <span className="mr-crop-h" />
      </span>
      <span className="mr-crop mr-crop--br" aria-hidden="true">
        <span className="mr-crop-v" />
        <span className="mr-crop-h" />
      </span>
      <span className="mr-crop mr-crop--bl" aria-hidden="true">
        <span className="mr-crop-v" />
        <span className="mr-crop-h" />
      </span>
    </>
  );
}

/**
 * Pulsing 8px Green Press Status Dot from Makeready Header (1.1s cycle).
 */
export function PressDot() {
  return (
    <motion.span
      className="mr-press-dot"
      animate={{ opacity: [1, 0.25, 1] }}
      transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity }}
      aria-hidden="true"
    />
  );
}

/**
 * Scroll-triggered sheet entrance matching Framer's exact Rr / zr (y: 44 -> 0, 0.9s cubic [0.22,1,0.36,1]).
 */
export function SheetMotion({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.9, ease: MAKEREADY_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Exact Makeready Sticky Header with 01..04 index links, pulsing ON PRESS dot,
 * Primary rectangular CTA and animated mobile drawer.
 */
export function MakereadyNav({ whatsappUrl }: { whatsappUrl: string }) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "work" | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openMenu = (menu: "services" | "work") => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(menu);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const navItems = [
    { href: "/services", label: "Services", num: "01" },
    { href: "/pricing", label: "Pricing", num: "02" },
    { href: "/work", label: "Our Work", num: "03" },
    { href: "/about", label: "About", num: "04" },
    { href: "/blog", label: "Blog", num: "05" },
    { href: "/contact", label: "Contact", num: "06" }
  ];

  const featuredWork = [
    {
      href: "/work/greytothegreen",
      name: "Greytothegreen",
      sub: "Plant-powered biotech & D2C"
    },
    {
      href: "/work/cytos",
      name: "CyTOS Machines",
      sub: "Precision CNC & PCB milling"
    },
    {
      href: "/work/shetkarifoodstuff",
      name: "Shetkari Foodstuff",
      sub: "Agri-export & D2C storefront"
    },
    {
      href: "/work/fludio",
      name: "Fludio Design",
      sub: "Water solutions & turnkey studio"
    },
    {
      href: "/work/hiragrafix",
      name: "Hira Grafix",
      sub: "Precision commercial packaging"
    }
  ];

  return (
    <nav
      className="mr-nav"
      aria-label="Primary Navigation"
      onMouseLeave={scheduleClose}
    >
      <div className="mr-nav-bar">
        <Link href="/" className="mr-nav-logo" aria-label="Inrank Technologies Home">
          <RegTarget spin />
          <img
            src="/img/inrank-dark-logo.svg"
            alt="Inrank Technologies"
            width={22}
            height={22}
            className="mr-nav-brand-svg"
          />
          <span className="mr-nav-wordmark">INRANK</span>
        </Link>

        <div className="mr-nav-links">
          <div
            className="mr-nav-item"
            onMouseEnter={() => openMenu("services")}
          >
            <Link
              href="/services"
              className={`mr-nav-link ${activeMenu === "services" ? "mr-nav-link--active" : ""}`}
              aria-expanded={activeMenu === "services"}
              onClick={() => setActiveMenu(null)}
            >
              <span>Services</span>
              <span aria-hidden="true" style={{ fontSize: 9 }}>▾</span>
            </Link>
          </div>

          <Link
            href="/pricing"
            className="mr-nav-link"
            onMouseEnter={() => setActiveMenu(null)}
          >
            Pricing
          </Link>

          <div
            className="mr-nav-item"
            onMouseEnter={() => openMenu("work")}
          >
            <Link
              href="/work"
              className={`mr-nav-link ${activeMenu === "work" ? "mr-nav-link--active" : ""}`}
              aria-expanded={activeMenu === "work"}
              onClick={() => setActiveMenu(null)}
            >
              <span>Our Work</span>
              <span aria-hidden="true" style={{ fontSize: 9 }}>▾</span>
            </Link>
          </div>

          <Link
            href="/about"
            className="mr-nav-link"
            onMouseEnter={() => setActiveMenu(null)}
          >
            About
          </Link>

          <Link
            href="/blog"
            className="mr-nav-link"
            onMouseEnter={() => setActiveMenu(null)}
          >
            Blog
          </Link>

          <Link
            href="/contact"
            className="mr-nav-link"
            onMouseEnter={() => setActiveMenu(null)}
          >
            Contact
          </Link>
        </div>

        <div className="mr-nav-right">
          <div className="mr-nav-status">
            <PressDot />
            <span>LIVE · ACCEPTING NEW PROJECTS</span>
          </div>
          <Link href="/contact" className="mr-btn mr-btn--nav">
            <span>Book Consultation</span>
            <span className="mr-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <button
          type="button"
          className="mr-nav-burger"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Desktop Mega Menu Panels */}
      <AnimatePresence>
        {activeMenu === "services" && (
          <motion.div
            key="mega-services"
            className="mr-mega-panel"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: MAKEREADY_EASE }}
            onMouseEnter={() => openMenu("services")}
            onMouseLeave={scheduleClose}
          >
            <div className="mr-mega-inner">
              <div className="mr-mega-head">
                <div>
                  <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                    DIGITAL CAPABILITIES · 4 INTEGRATED PILLARS
                  </span>
                  <div className="mr-mega-title">Full-Stack Growth Engineering</div>
                </div>
                <Link
                  href="/services"
                  className="mr-btn mr-btn--secondary"
                  onClick={() => setActiveMenu(null)}
                >
                  <span>Explore all 27 services →</span>
                </Link>
              </div>

              <div className="mr-mega-cols-4">
                {SERVICE_PILLARS_FULL.map((pillar, idx) => (
                  <div key={pillar.id} className="mr-mega-col">
                    <Link
                      href={`/services#${pillar.id}`}
                      className="mr-mega-pillar-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                        0{idx + 1} · {pillar.code}
                      </span>
                      <strong>{pillar.title}</strong>
                    </Link>
                    <div className="mr-mega-list">
                      {pillar.services.map((srv) => (
                        <Link
                          key={srv.href}
                          href={srv.href}
                          className="mr-mega-link"
                          onClick={() => setActiveMenu(null)}
                        >
                          {srv.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeMenu === "work" && (
          <motion.div
            key="mega-work"
            className="mr-mega-panel"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: MAKEREADY_EASE }}
            onMouseEnter={() => openMenu("work")}
            onMouseLeave={scheduleClose}
          >
            <div className="mr-mega-inner">
              <div className="mr-mega-head">
                <div>
                  <span className="mr-mono-11" style={{ color: "var(--mr-cyan)" }}>
                    PRODUCTION DEPLOYMENTS
                  </span>
                  <div className="mr-mega-title">Explore 50+ Pune &amp; Global Client Wins</div>
                </div>
                <Link
                  href="/work"
                  className="mr-btn mr-btn--primary"
                  onClick={() => setActiveMenu(null)}
                >
                  <span>View All Work →</span>
                </Link>
              </div>

              <div className="mr-mega-work-grid">
                {featuredWork.map((w) => (
                  <Link
                    key={w.href}
                    href={w.href}
                    className="mr-mega-work-card"
                    onClick={() => setActiveMenu(null)}
                  >
                    <strong>{w.name}</strong>
                    <span className="mr-mono-11" style={{ color: "var(--mr-ink-muted)" }}>
                      {w.sub}
                    </span>
                    <span className="mr-mono-11" style={{ color: "var(--mr-magenta)", marginTop: 4 }}>
                      View Work →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mr-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: MAKEREADY_EASE }}
          >
            <div className="mr-nav-drawer-inner">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mr-drawer-row"
                  onClick={() => setOpen(false)}
                >
                  <span className="mr-drawer-label">{item.label}</span>
                  <span className="mr-drawer-index">{item.num}</span>
                </Link>
              ))}
              <Link
                href="/contact"
                className="mr-btn mr-btn--primary"
                style={{ width: "100%", justifyContent: "space-between", marginTop: 12 }}
                onClick={() => setOpen(false)}
              >
                <span>Book Consultation</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--secondary"
                style={{ width: "100%", justifyContent: "space-between", marginTop: 8 }}
                onClick={() => setOpen(false)}
              >
                <span>WhatsApp (+91 87888 23182)</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/**
 * Interactive Preflight (FAQ) accordion with Framer Motion expand/collapse
 * mirroring Makeready Section 08/09.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export function PreflightAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mr-faq-list" data-swb-kind="box">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="mr-faq-row">
            <button
              type="button"
              className="mr-faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <motion.span
                className="mr-faq-plus"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: MAKEREADY_EASE }}
                aria-hidden="true"
              >
                +
              </motion.span>
              <span className="mr-faq-q" data-swb-kind="text">
                {item.q}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: MAKEREADY_EASE }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="mr-faq-a" data-swb-kind="text">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Press Room article row mirroring Makeready (.framer-H4Bz9):
 * On hover, title indents +14px smoothly and color shifts to Magenta.
 */
export function PressArticleRow({
  date,
  title,
  readTime,
  href,
  thumb,
  alt
}: {
  date: string;
  title: string;
  readTime: string;
  href: string;
  thumb: string;
  alt: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      className="mr-article-row"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mr-article-date" data-swb-kind="text">
        {date}
      </div>
      <motion.div
        className="mr-article-title-wrap"
        animate={{ paddingLeft: hovered ? 14 : 0 }}
        transition={{ duration: 0.3, ease: MAKEREADY_EASE }}
      >
        <h3 className="mr-article-title" data-swb-kind="text">
          {title}
        </h3>
      </motion.div>
      <div className="mr-article-meta" data-swb-kind="text">
        {readTime}
      </div>
      <div className="mr-article-thumb">
        <motion.img
          src={thumb}
          alt={alt}
          width={168}
          height={112}
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.35, ease: MAKEREADY_EASE }}
        />
      </div>
      <motion.span
        className="mr-article-arrow"
        animate={{ x: hovered ? 4 : 0, y: hovered ? -4 : 0 }}
        transition={{ duration: 0.25, ease: MAKEREADY_EASE }}
        aria-hidden="true"
      >
        ↗
      </motion.span>
    </a>
  );
}

export interface PricingTier {
  kicker: string;
  name: string;
  desc: string;
  price: string;
  period: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  featured?: boolean;
}

export interface PricingTabGroup {
  id: string;
  label: string;
  tiers: PricingTier[];
}

export function PricingRateTabs({ groups }: { groups: PricingTabGroup[] }) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "tab-web");
  const currentGroup = groups.find((g) => g.id === activeId) ?? groups[0];

  return (
    <div>
      <div className="mr-pricing-tabs" role="tablist" aria-label="Service Pricing Categories">
        {groups.map((grp) => {
          const active = grp.id === activeId;
          return (
            <button
              key={grp.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`mr-pricing-tab ${active ? "mr-pricing-tab--active" : ""}`}
              onClick={() => setActiveId(grp.id)}
            >
              {grp.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentGroup.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: MAKEREADY_EASE }}
          className="mr-plans-grid"
          role="tabpanel"
        >
          {currentGroup.tiers.map((tier) => {
            const isFeat = !!tier.featured;
            return (
              <div
                key={tier.name}
                className={`mr-plan-card ${isFeat ? "mr-plan-card--featured" : ""}`}
              >
                <div>
                  <div className="mr-plan-head">
                    <span
                      className="mr-mono-13"
                      style={isFeat ? { color: "var(--mr-paper)" } : undefined}
                    >
                      {tier.kicker}
                    </span>
                    {isFeat ? (
                      <span className="mr-plan-badge">Most booked</span>
                    ) : (
                      <span className="mr-cmyk-bar" aria-hidden="true">
                        <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-cyan)" }} />
                        <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-magenta)" }} />
                        <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-yellow)" }} />
                        <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-ink)" }} />
                      </span>
                    )}
                  </div>

                  <h3
                    className="mr-h4"
                    style={isFeat ? { color: "var(--mr-paper)", marginBottom: 8 } : { marginBottom: 8 }}
                  >
                    {tier.name}
                  </h3>

                  <div
                    className="mr-plan-price"
                    style={isFeat ? { color: "var(--mr-paper)" } : undefined}
                  >
                    {tier.price}
                  </div>
                  <div
                    className="mr-mono-11"
                    style={isFeat ? { color: "var(--mr-dark-muted)" } : undefined}
                  >
                    {tier.period}
                  </div>

                  <p
                    className="mr-body"
                    style={{
                      fontSize: 15,
                      marginTop: 16,
                      color: isFeat ? "var(--mr-dark-muted)" : "var(--mr-ink-body)"
                    }}
                  >
                    {tier.desc}
                  </p>

                  <div className="mr-plan-features">
                    {tier.features.map((feat) => (
                      <div
                        key={feat}
                        className="mr-plan-feat"
                        style={isFeat ? { color: "var(--mr-paper)" } : undefined}
                      >
                        <span
                          style={{
                            color: isFeat ? "var(--mr-yellow)" : "var(--mr-ink)",
                            fontWeight: 700
                          }}
                        >
                          ✓
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={tier.ctaHref}
                  className={`mr-btn ${isFeat ? "mr-btn--light" : "mr-btn--secondary"}`}
                  style={{ width: "100%" }}
                >
                  <span>{tier.ctaText}</span>
                </a>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
