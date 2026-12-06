"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "inrank_cookie_consent_v2";

interface ConsentPayload {
  status: "all" | "necessary" | "custom";
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function pushGtagConsent(analytics: boolean, marketing: boolean) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: marketing ? "granted" : "denied",
      ad_user_data: marketing ? "granted" : "denied",
      ad_personalization: marketing ? "granted" : "denied"
    });
  }
}

export default function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setShowBanner(true);
        return;
      }
      const saved = JSON.parse(raw) as ConsentPayload;
      setAnalytics(Boolean(saved.analytics));
      setMarketing(Boolean(saved.marketing));
      pushGtagConsent(Boolean(saved.analytics), Boolean(saved.marketing));
      setShowBanner(false);
    } catch {
      setShowBanner(true);
    }
  }, []);

  const saveConsent = (
    status: ConsentPayload["status"],
    nextAnalytics: boolean,
    nextMarketing: boolean
  ) => {
    const payload: ConsentPayload = {
      status,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      timestamp: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    pushGtagConsent(nextAnalytics, nextMarketing);
    setShowBanner(false);
    setShowPrefs(false);
  };

  if (!mounted) return null;

  return (
    <>
      {showBanner ? (
        <aside
          className="mr-cookie-banner"
          role="dialog"
          aria-label="Cookie and Privacy Consent"
        >
          <div className="mr-cookie-head">
            <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
              PRIVACY &amp; CONSENT · DPDP / GDPR
            </span>
            <h2 className="mr-cookie-title">Cookie Preferences</h2>
          </div>

          <p className="mr-cookie-desc">
            We use essential cookies to keep the site fast and optional analytics cookies to
            measure search and conversion performance. Read our{" "}
            <Link href="/privacy-policy" className="mr-cookie-link">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mr-cookie-actions">
            <button
              type="button"
              className="mr-cookie-btn mr-cookie-btn--accept"
              onClick={() => saveConsent("all", true, true)}
            >
              Accept All
            </button>
            <button
              type="button"
              className="mr-cookie-btn mr-cookie-btn--essential"
              onClick={() => saveConsent("necessary", false, false)}
            >
              Essential Only
            </button>
            <button
              type="button"
              className="mr-cookie-btn mr-cookie-btn--prefs"
              onClick={() => setShowPrefs(true)}
            >
              Manage
            </button>
          </div>
        </aside>
      ) : (
        <button
          type="button"
          className="mr-cookie-revisit"
          aria-label="Cookie Preferences"
          title="Cookie Preferences"
          onClick={() => setShowPrefs(true)}
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Cookies</span>
        </button>
      )}

      {showPrefs ? (
        <div
          className="mr-cookie-modal-backdrop"
          role="presentation"
          onClick={() => setShowPrefs(false)}
        >
          <div
            className="mr-cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Manage Cookie Preferences"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mr-cookie-modal-head">
              <div>
                <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                  GOOGLE CONSENT MODE V2 · DPDP 2023
                </span>
                <h3 className="mr-cookie-title" style={{ marginTop: 4 }}>
                  Privacy &amp; Cookie Settings
                </h3>
              </div>
              <button
                type="button"
                className="mr-cookie-close"
                aria-label="Close cookie preferences"
                onClick={() => setShowPrefs(false)}
              >
                ✕
              </button>
            </div>

            <div className="mr-cookie-toggles">
              <div className="mr-cookie-row">
                <div>
                  <strong>Essential Cookies</strong>
                  <p>Required for core navigation, security and form delivery.</p>
                </div>
                <span className="mr-mono-11" style={{ color: "var(--mr-green)" }}>
                  ALWAYS ON
                </span>
              </div>

              <label className="mr-cookie-row" htmlFor="mr-consent-analytics">
                <div>
                  <strong>Analytics &amp; Performance</strong>
                  <p>Helps us measure Core Web Vitals and organic search funnels.</p>
                </div>
                <input
                  id="mr-consent-analytics"
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                />
              </label>

              <label className="mr-cookie-row" htmlFor="mr-consent-marketing">
                <div>
                  <strong>Marketing &amp; Attribution</strong>
                  <p>Used for Google Ads &amp; Meta conversion attribution.</p>
                </div>
                <input
                  id="mr-consent-marketing"
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                />
              </label>
            </div>

            <div className="mr-cookie-actions" style={{ marginTop: 18 }}>
              <button
                type="button"
                className="mr-cookie-btn mr-cookie-btn--accept"
                onClick={() => saveConsent("custom", analytics, marketing)}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="mr-cookie-btn mr-cookie-btn--essential"
                onClick={() => saveConsent("all", true, true)}
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
