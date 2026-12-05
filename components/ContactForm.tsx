"use client";

import React, { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/siteData";

const CAPABILITIES = [
  { value: "Custom Website Development", label: "Custom Website Development (from ₹11,999)" },
  { value: "Local SEO & Google 3-Pack", label: "Local SEO & Google 3-Pack Domination (from ₹11,999/mo)" },
  { value: "Growth SEO & Organic Scale", label: "Growth SEO & Organic Scale (from ₹18,999/mo)" },
  { value: "Social Media & Viral Reels", label: "Social Media & Reels Growth (from ₹11,499/mo)" },
  { value: "Google & Meta Ads PPC", label: "Google & Meta Ads Management" },
  { value: "E-Commerce & Shopify Store", label: "Custom E-Commerce Store (from ₹21,999)" },
  { value: "Brand Identity & CRO", label: "Brand Identity & Conversion Rate Optimization" }
];

const PACKAGES = [
  { value: "Starter Tier (₹11,999)", label: "Starter Website / Local SEO - ₹11,999" },
  { value: "Growth Tier (₹16,999 - ₹18,999)", label: "Growth Business / Growth SEO - ₹16,999 to ₹18,999" },
  { value: "Scale Tier (₹21,999 - ₹27,999)", label: "Custom E-Commerce / Market Authority - ₹21,999 to ₹27,999" },
  { value: "Custom Enterprise", label: "Custom Enterprise Scope" }
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [capability, setCapability] = useState("Local SEO & Google 3-Pack");
  const [pkg, setPkg] = useState("Growth Tier (₹16,999 - ₹18,999)");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const plan = (params.get("plan") || "").toLowerCase();
    if (!plan) return;
    if (plan.includes("starter")) {
      setCapability("Custom Website Development");
      setPkg("Starter Tier (₹11,999)");
    } else if (plan.includes("growth-business")) {
      setCapability("Custom Website Development");
      setPkg("Growth Tier (₹16,999 - ₹18,999)");
    } else if (plan.includes("ecommerce")) {
      setCapability("E-Commerce & Shopify Store");
      setPkg("Scale Tier (₹21,999 - ₹27,999)");
    } else if (plan.includes("local-seo")) {
      setCapability("Local SEO & Google 3-Pack");
      setPkg("Starter Tier (₹11,999)");
    } else if (plan.includes("growth-seo")) {
      setCapability("Growth SEO & Organic Scale");
      setPkg("Growth Tier (₹16,999 - ₹18,999)");
    } else if (plan.includes("market-authority")) {
      setCapability("Growth SEO & Organic Scale");
      setPkg("Scale Tier (₹21,999 - ₹27,999)");
    } else if (plan.includes("social-launch")) {
      setCapability("Social Media & Viral Reels");
      setPkg("Starter Tier (₹11,999)");
    } else if (plan.includes("social-reels")) {
      setCapability("Social Media & Viral Reels");
      setPkg("Growth Tier (₹16,999 - ₹18,999)");
    } else if (plan.includes("brand-scale")) {
      setCapability("Social Media & Viral Reels");
      setPkg("Scale Tier (₹21,999 - ₹27,999)");
    }
  }, []);

  const buildWhatsAppSummary = () => {
    const text = [
      "Hello Inrank, I would like to request a consultation:",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      website ? `Website: ${website}` : null,
      `Capability: ${capability}`,
      `Package: ${pkg}`,
      message ? `Goals: ${message}` : null
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/918788823182?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg("");

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      website: website.trim(),
      capability,
      package: pkg,
      message: message.trim(),
      _subject: `New Inrank Consultation Request: ${name.trim()} (${capability})`,
      _cc: "inranktech@gmail.com",
      _template: "table",
      _captcha: "false"
    };

    const withTimeout = (url: string, init: RequestInit, ms = 8000) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), ms);
      return fetch(url, { ...init, signal: controller.signal }).finally(() =>
        clearTimeout(timer)
      );
    };

    try {
      const [formSubmitRes, apiRes] = await Promise.allSettled([
        withTimeout("https://formsubmit.co/ajax/contact@inranktech.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        }),
        withTimeout("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        })
      ]);

      const formSubmitOk =
        formSubmitRes.status === "fulfilled" && formSubmitRes.value.ok;
      const apiOk = apiRes.status === "fulfilled" && apiRes.value.ok;

      if (formSubmitOk || apiOk) {
        setSubmitted(true);
      } else {
        setErrorMsg(
          "Could not send right now. Please click WhatsApp below or call +91 87888 23182."
        );
      }
    } catch {
      setErrorMsg(
        "Network error while sending. Please click WhatsApp below or call +91 87888 23182."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mr-contact-form-card" id="consult-form" data-swb-kind="box">
      <div className="mr-contact-form-head">
        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
          COMPLIMENTARY STRATEGY SESSION
        </span>
        <h3 className="mr-h3" style={{ fontSize: 32, marginTop: 8 }}>
          Request Consultation
        </h3>
        <p className="mr-body" style={{ marginTop: 8 }}>
          Fill out your details below. Prasad Mhaske will review your digital footprint and return
          an actionable plan within 24 hours.
        </p>
      </div>

      {submitted ? (
        <div className="mr-contact-success" role="status">
          <span className="mr-mono-11" style={{ color: "var(--mr-green)" }}>
            CONSULTATION REQUEST READY
          </span>
          <h4 className="mr-h3" style={{ fontSize: 24, marginTop: 8 }}>
            Thank you, {name || "Partner"}.
          </h4>
          <p className="mr-body" style={{ marginTop: 8 }}>
            Your brief for <strong>{capability}</strong> ({pkg}) is prepared. Send it directly on
            WhatsApp for a 15-minute response SLA from Prasad Mhaske, or email{" "}
            <a href="mailto:contact@inranktech.com" style={{ textDecoration: "underline" }}>
              contact@inranktech.com
            </a>
            .
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
            <a
              href={buildWhatsAppSummary()}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-btn mr-btn--primary"
            >
              <span>Send Brief on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="mr-btn mr-btn--secondary"
              onClick={() => setSubmitted(false)}
            >
              <span>Edit Details</span>
            </button>
          </div>
        </div>
      ) : (
        <form className="mr-contact-form" onSubmit={handleSubmit}>
          <div className="mr-form-row">
            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="form-name">
                <span>Your Full Name</span> <span className="mr-req">*</span>
              </label>
              <input
                id="form-name"
                name="name"
                type="text"
                className="mr-form-input"
                placeholder="e.g. Vikram Shinde"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="form-phone">
                <span>Phone / WhatsApp Number</span> <span className="mr-req">*</span>
              </label>
              <input
                id="form-phone"
                name="phone"
                type="tel"
                className="mr-form-input"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mr-form-row">
            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="form-email">
                <span>Work Email</span> <span className="mr-req">*</span>
              </label>
              <input
                id="form-email"
                name="email"
                type="email"
                className="mr-form-input"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="form-url">
                <span>Current Website URL / Brand</span>
              </label>
              <input
                id="form-url"
                name="website"
                type="text"
                className="mr-form-input"
                placeholder="https://example.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
          </div>

          <div className="mr-form-group">
            <label className="mr-form-label" htmlFor="form-service">
              <span>Required Capability</span> <span className="mr-req">*</span>
            </label>
            <select
              id="form-service"
              name="services_needed"
              className="mr-form-select"
              value={capability}
              onChange={(e) => setCapability(e.target.value)}
              required
            >
              {CAPABILITIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mr-form-group">
            <label className="mr-form-label" htmlFor="form-package">
              <span>Target Investment / Package</span>
            </label>
            <select
              id="form-package"
              name="budget_range"
              className="mr-form-select"
              value={pkg}
              onChange={(e) => setPkg(e.target.value)}
            >
              {PACKAGES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mr-form-group">
            <label className="mr-form-label" htmlFor="form-message">
              <span>Project Goals or Primary Bottleneck</span>
            </label>
            <textarea
              id="form-message"
              name="message"
              className="mr-form-textarea"
              rows={4}
              placeholder="Briefly describe your business goals, target keywords, or what needs fixing..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {errorMsg ? (
            <p
              className="mr-mono-11"
              role="alert"
              style={{ color: "var(--mr-magenta)", marginTop: 4 }}
            >
              {errorMsg}
            </p>
          ) : null}

          <div className="mr-form-actions">
            <button
              type="submit"
              disabled={submitting}
              className="mr-btn mr-btn--primary"
              style={{ width: "100%", opacity: submitting ? 0.75 : 1 }}
            >
              <span>
                {submitting ? "Sending Consultation Request..." : "Submit Consultation Request"}
              </span>
              <span aria-hidden="true">↗</span>
            </button>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-btn mr-btn--secondary"
              style={{ width: "100%" }}
            >
              <span>Or Chat Directly on WhatsApp (+91 87888 23182)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <p className="mr-mono-11" style={{ marginTop: 4 }}>
            100% Confidential. Zero spam. Direct senior response from Baner, Pune.
          </p>
        </form>
      )}
    </div>
  );
}
