"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const OFFER_EXPIRY_ISO = "2026-12-31T23:59:59+05:30";
const STORAGE_KEY = "inrank_christmas_offer_2026_dismissed";
const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const CHRISTMAS_WA_TEXT =
  "Hi Inrank! I would like to claim the Christmas & Year-End Offer: FREE One-Time On-Page SEO (worth ₹6,999) with Website Development before 31 Dec.";
const CHRISTMAS_WA_URL = `https://wa.me/918788823182?text=${encodeURIComponent(
  CHRISTMAS_WA_TEXT
)}`;

function getTimeLeft() {
  const diff = new Date(OFFER_EXPIRY_ISO).getTime() - Date.now();
  if (diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, mins };
}

export default function ChristmasOfferPopup() {
  const [open, setOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; mins: number } | null>(
    null
  );

  useEffect(() => {
    const now = Date.now();
    const expiry = new Date(OFFER_EXPIRY_ISO).getTime();
    if (now >= expiry) return;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const dismissedAt = Number(saved);
        if (Number.isFinite(dismissedAt) && now - dismissedAt < DISMISS_TTL_MS) {
          return;
        }
      }
    } catch {
      // Ignore storage access errors
    }

    setTimeLeft(getTimeLeft());
    const countdown = window.setInterval(() => {
      const next = getTimeLeft();
      if (!next) {
        setOpen(false);
        window.clearInterval(countdown);
      } else {
        setTimeLeft(next);
      }
    }, 60_000);

    let shown = false;
    const showPopup = () => {
      if (shown) return;
      shown = true;
      setOpen(true);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };

    const timer = window.setTimeout(showPopup, 7500);

    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && window.scrollY / docH >= 0.32) {
        showPopup();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(countdown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage access errors
    }
  };

  if (!open) return null;

  return (
    <div
      className="mr-xmas-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mr-xmas-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="mr-xmas-modal">
        {/* Close Button */}
        <button
          type="button"
          className="mr-xmas-close"
          onClick={dismiss}
          aria-label="Close Christmas offer popup"
        >
          ×
        </button>

        {/* Left / Top Festive Visual */}
        <div className="mr-xmas-visual">
          <img
            src="/images/christmas-offer-2026.webp"
            alt="Inrank Technologies Christmas and Year-End Offer"
            className="mr-xmas-img"
          />
          <div className="mr-xmas-visual-pill">
            <span>VALID TILL 31 DEC 2026</span>
          </div>
        </div>

        {/* Right / Bottom Offer Copy & CTAs */}
        <div className="mr-xmas-body">
          <div className="mr-xmas-kicker-row">
            <span className="mr-xmas-badge">CHRISTMAS &amp; YEAR-END</span>
            <div className="mr-cmyk-bar" aria-hidden="true">
              <span className="mr-cmyk-sq" style={{ backgroundColor: "#c81e3a" }} />
              <span className="mr-cmyk-sq" style={{ backgroundColor: "#f5b700" }} />
              <span className="mr-cmyk-sq" style={{ backgroundColor: "#00bf5d" }} />
              <span className="mr-cmyk-sq" style={{ backgroundColor: "#0c0c0c" }} />
            </div>
          </div>

          <h2 id="mr-xmas-title" className="mr-xmas-title">
            Book Any Website &amp; Get <span>FREE On-Page SEO</span>
          </h2>

          <p className="mr-xmas-value">
            Worth <strong>₹6,999</strong> — included FREE on all builds booked before{" "}
            <strong>31 Dec 2026</strong>.
          </p>

          <ul className="mr-xmas-list">
            <li>
              <span aria-hidden="true">✓</span> Meta tags, H1/H2 hierarchy &amp; keyword mapping
            </li>
            <li>
              <span aria-hidden="true">✓</span> Schema.org JSON-LD &amp; XML sitemap setup
            </li>
            <li>
              <span aria-hidden="true">✓</span> Google Search Console &amp; Core Web Vitals tune-up
            </li>
          </ul>

          {timeLeft && (
            <div className="mr-xmas-countdown" aria-label="Offer countdown">
              <span className="mr-xmas-cd-label">ENDS IN</span>
              <div className="mr-xmas-cd-boxes">
                <span>
                  <strong>{String(timeLeft.days).padStart(2, "0")}</strong>d
                </span>
                <span>
                  <strong>{String(timeLeft.hours).padStart(2, "0")}</strong>h
                </span>
                <span>
                  <strong>{String(timeLeft.mins).padStart(2, "0")}</strong>m
                </span>
              </div>
            </div>
          )}

          <div className="mr-xmas-actions">
            <a
              href={CHRISTMAS_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-btn mr-xmas-cta-primary"
              onClick={dismiss}
            >
              <span>Claim Free SEO on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/contact?plan=starter-christmas"
              className="mr-btn mr-btn--secondary mr-xmas-cta-sec"
              onClick={dismiss}
            >
              <span>Get Website Quote</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <button type="button" className="mr-xmas-skip" onClick={dismiss}>
            No thanks, maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
