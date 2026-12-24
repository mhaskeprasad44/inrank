"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const OFFER_EXPIRY_ISO = "2026-12-31T23:59:59+05:30";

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

function SantaHatSvg({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 78 C24 32, 62 12, 114 24 C100 38, 98 54, 102 78 Z"
        fill="#d61f3c"
        stroke="#0c0c0c"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M66 22 C84 22, 102 25, 114 24 C98 40, 96 54, 98 76 L72 76 C72 52, 68 35, 66 22 Z"
        fill="#a9132b"
        opacity="0.55"
      />
      <circle cx="119" cy="27" r="14" fill="#ffffff" stroke="#0c0c0c" strokeWidth="3.5" />
      <rect
        x="14"
        y="72"
        width="96"
        height="24"
        rx="12"
        fill="#ffffff"
        stroke="#0c0c0c"
        strokeWidth="3.5"
      />
    </svg>
  );
}

export default function ChristmasOfferPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; mins: number } | null>(
    null
  );

  useEffect(() => {
    if (Date.now() >= new Date(OFFER_EXPIRY_ISO).getTime()) return;

    setOpen(false);
    setTimeLeft(getTimeLeft());

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 5000);

    const countdown = window.setInterval(() => {
      const next = getTimeLeft();
      if (!next) {
        setOpen(false);
        window.clearInterval(countdown);
      } else {
        setTimeLeft(next);
      }
    }, 60_000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(countdown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  const closePopup = () => setOpen(false);

  if (!open) return null;

  return (
    <div
      className="mr-xmas-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mr-xmas-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      {/* ============================================================
          DESKTOP POPUP (>= 768px)
          ============================================================ */}
      <div className="mr-xmas-modal mr-xmas-modal--desktop">
        <SantaHatSvg className="mr-xmas-santa-hat" />

        <button
          type="button"
          className="mr-xmas-close"
          onClick={closePopup}
          aria-label="Close Christmas offer popup"
        >
          ×
        </button>

        <div className="mr-xmas-visual">
          <img
            src="/images/christmas-offer-2026.webp"
            alt="Inrank Technologies Christmas and Year-End Offer"
            className="mr-xmas-img"
          />
          <div className="mr-xmas-logo-badge">
            <img src="/img/inrank-white-logo.svg" alt="Inrank Technologies" width={28} height={28} />
          </div>
          <div className="mr-xmas-visual-pill">
            <span>VALID TILL 31 DEC 2026</span>
          </div>
        </div>

        <div className="mr-xmas-body">
          <div className="mr-xmas-kicker-row">
            <span className="mr-xmas-badge">CHRISTMAS &amp; YEAR-END</span>
            <span className="mr-xmas-offer-highlight">OFFER</span>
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
            Worth <strong>₹6,999</strong>, included FREE on all builds booked before{" "}
            <strong>31 Dec 2026</strong>.
          </p>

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
              onClick={closePopup}
            >
              <span>Claim Free SEO on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/contact?plan=starter-christmas"
              className="mr-btn mr-btn--secondary mr-xmas-cta-sec"
              onClick={closePopup}
            >
              <span>Get Website Quote</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <button type="button" className="mr-xmas-skip" onClick={closePopup}>
            Close
          </button>
        </div>
      </div>

      {/* ============================================================
          MOBILE POPUP (< 768px) — Dedicated Compact Layout & Wide Image
          ============================================================ */}
      <div className="mr-xmas-modal mr-xmas-modal--mobile">
        <SantaHatSvg className="mr-xmas-santa-hat mr-xmas-santa-hat--mobile" />

        <button
          type="button"
          className="mr-xmas-close mr-xmas-close--mobile"
          onClick={closePopup}
          aria-label="Close Christmas offer popup"
        >
          ×
        </button>

        <div className="mr-xmas-mob-banner">
          <img
            src="/images/christmas-offer-mobile-2026.webp"
            alt="Inrank Technologies Christmas and Year-End Offer"
            className="mr-xmas-mob-img"
          />
          <div className="mr-xmas-mob-scrim" aria-hidden="true" />
          <div className="mr-xmas-logo-badge mr-xmas-logo-badge--mobile">
            <img src="/img/inrank-white-logo.svg" alt="Inrank Technologies" width={24} height={24} />
          </div>
          <div className="mr-xmas-mob-date">TILL 31 DEC 2026</div>
        </div>

        <div className="mr-xmas-mob-body">
          <div className="mr-xmas-mob-badges">
            <span className="mr-xmas-badge">CHRISTMAS &amp; YEAR-END</span>
            <span className="mr-xmas-offer-highlight">OFFER</span>
          </div>

          <h2 className="mr-xmas-mob-title">
            Book Any Website &amp; Get <span>FREE On-Page SEO</span>
          </h2>

          <p className="mr-xmas-mob-sub">
            Worth <strong>₹6,999</strong> FREE on builds booked before <strong>31 Dec</strong>.
          </p>

          {timeLeft && (
            <div className="mr-xmas-countdown mr-xmas-countdown--mobile" aria-label="Offer countdown">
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

          <div className="mr-xmas-mob-actions">
            <a
              href={CHRISTMAS_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-btn mr-xmas-cta-primary"
              onClick={closePopup}
            >
              <span>Claim Free SEO on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/contact?plan=starter-christmas"
              className="mr-btn mr-btn--secondary mr-xmas-cta-sec"
              onClick={closePopup}
            >
              <span>Get Website Quote</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
