"use client";

import React, { useState } from "react";
import { WHATSAPP_URL } from "@/lib/siteData";

const PARTNER_MODELS = [
  {
    value: "White-Label Agency Pod (Under NDA)",
    label: "White-Label Agency Pod (Strict NDA)"
  },
  {
    value: "Dedicated Build Sprint (Next.js / WP / Shopify)",
    label: "Dedicated Build Sprint (Next.js / WP / Shopify)"
  },
  {
    value: "Technical SEO, Local 3-Pack & GEO Retainer",
    label: "Technical SEO, Local 3-Pack & GEO Retainer"
  },
  {
    value: "Full-Stack Dedicated Monthly Team",
    label: "Full-Stack Dedicated Monthly Team"
  }
];

const USD_BUDGETS = [
  { value: "$499 – $1,500 USD (Single Sprint)", label: "$499 – $1,500 USD (Single Sprint)" },
  { value: "$1,500 – $3,500 USD / mo (Agency Pod)", label: "$1,500 – $3,500 USD / mo (Agency Pod)" },
  { value: "$3,500 – $7,500 USD / mo (Scale Partner)", label: "$3,500 – $7,500 USD / mo (Scale Partner)" },
  { value: "$7,500+ USD (Enterprise / Custom)", label: "$7,500+ USD (Enterprise / Custom)" }
];

const TIMEZONES = [
  { value: "USA East (EST / EDT)", label: "USA East (EST / EDT)" },
  { value: "USA West (PST / PDT)", label: "USA West (PST / PDT)" },
  { value: "Australia (AEST / AEDT)", label: "Australia (AEST / AEDT)" },
  { value: "UK / Europe (GMT / CET)", label: "UK / Europe (GMT / CET)" },
  { value: "UAE / Middle East (GST)", label: "UAE / Middle East (GST)" },
  { value: "India / Async Global (IST)", label: "India / Async Global (IST)" }
];

export default function PartnerIntakeForm() {
  const [name, setName] = useState("");
  const [agency, setAgency] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [timezone, setTimezone] = useState("USA East (EST / EDT)");
  const [model, setModel] = useState("White-Label Agency Pod (Under NDA)");
  const [budget, setBudget] = useState("$1,500 – $3,500 USD / mo (Agency Pod)");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsAppSummary = () => {
    const text = [
      "Hello Prasad, I am reaching out regarding a Global / White-Label Partnership:",
      `Name: ${name}`,
      agency ? `Agency / Website: ${agency}` : null,
      `Email: ${email}`,
      `Phone/WhatsApp: ${phone}`,
      `Timezone: ${timezone}`,
      `Model: ${model}`,
      `Budget: ${budget}`,
      message ? `Brief: ${message}` : null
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

    const formattedMessage = [
      `[PARTNER / OUTSOURCING INQUIRY]`,
      `Timezone: ${timezone}`,
      message.trim() ? `Project / Agency Brief:\n${message.trim()}` : ""
    ]
      .filter(Boolean)
      .join("\n\n");

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      website: agency.trim(),
      capability: model,
      package: budget,
      timezone,
      message: formattedMessage,
      _subject: `Global Partner Inquiry: ${name.trim()} (${model})`,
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
          "Could not send right now. Please click WhatsApp below or email contact@inranktech.com."
        );
      }
    } catch {
      setErrorMsg(
        "Network error while sending. Please click WhatsApp below or email contact@inranktech.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mr-contact-form-card" id="partner-form" data-swb-kind="box">
      <div className="mr-contact-form-head">
        <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
          NDA-PROTECTED PARTNER INTAKE · USD PRICING
        </span>
        <h3 className="mr-h3" style={{ fontSize: 30, marginTop: 8 }}>
          Request White-Label Rates &amp; Sprint Capacity
        </h3>
        <p className="mr-body" style={{ marginTop: 8 }}>
          Share your agency or project scope below. Prasad Mhaske replies directly within 4 business
          hours with wholesale rates, sample builds and NDA terms.
        </p>
      </div>

      {submitted ? (
        <div className="mr-contact-success" role="status">
          <span className="mr-mono-11" style={{ color: "var(--mr-green)" }}>
            PARTNER BRIEF RECEIVED
          </span>
          <h4 className="mr-h3" style={{ fontSize: 24, marginTop: 8 }}>
            Thank you, {name || "Partner"}.
          </h4>
          <p className="mr-body" style={{ marginTop: 8 }}>
            Your partnership brief for <strong>{model}</strong> ({budget}) has been dispatched to
            Prasad Mhaske. Want to fast-track a discovery call in <strong>{timezone}</strong>? Send
            this summary directly on WhatsApp.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
            <a
              href={buildWhatsAppSummary()}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-btn mr-btn--primary"
            >
              <span>Fast-Track on WhatsApp</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="mr-btn mr-btn--secondary"
              onClick={() => setSubmitted(false)}
            >
              <span>Edit Brief</span>
            </button>
          </div>
        </div>
      ) : (
        <form className="mr-contact-form" onSubmit={handleSubmit}>
          <div className="mr-form-row">
            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="partner-name">
                <span>Your Name</span> <span className="mr-req">*</span>
              </label>
              <input
                id="partner-name"
                name="name"
                type="text"
                className="mr-form-input"
                placeholder="e.g. Sarah Jenkins"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="partner-agency">
                <span>Agency / Company Website</span> <span className="mr-req">*</span>
              </label>
              <input
                id="partner-agency"
                name="website"
                type="text"
                className="mr-form-input"
                placeholder="https://youragency.com"
                value={agency}
                onChange={(e) => setAgency(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mr-form-row">
            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="partner-email">
                <span>Work Email</span> <span className="mr-req">*</span>
              </label>
              <input
                id="partner-email"
                name="email"
                type="email"
                className="mr-form-input"
                placeholder="you@youragency.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="partner-phone">
                <span>Phone / WhatsApp (with Country Code)</span> <span className="mr-req">*</span>
              </label>
              <input
                id="partner-phone"
                name="phone"
                type="tel"
                className="mr-form-input"
                placeholder="+1 (555) 234-5678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mr-form-row">
            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="partner-model">
                <span>Partnership Model</span> <span className="mr-req">*</span>
              </label>
              <select
                id="partner-model"
                name="capability"
                className="mr-form-select"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                required
              >
                {PARTNER_MODELS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mr-form-group">
              <label className="mr-form-label" htmlFor="partner-timezone">
                <span>Primary Timezone</span>
              </label>
              <select
                id="partner-timezone"
                name="timezone"
                className="mr-form-select"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
              >
                {TIMEZONES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mr-form-group">
            <label className="mr-form-label" htmlFor="partner-budget">
              <span>Estimated Project / Monthly Budget (USD)</span>
            </label>
            <select
              id="partner-budget"
              name="package"
              className="mr-form-select"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              {USD_BUDGETS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mr-form-group">
            <label className="mr-form-label" htmlFor="partner-message">
              <span>Client Scope, Tech Stack &amp; Timeline</span>
            </label>
            <textarea
              id="partner-message"
              name="message"
              className="mr-form-textarea"
              placeholder="Tell us about your client project(s), target tech stack (Next.js, WordPress, Shopify, Technical SEO/GEO) and desired launch timeline..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p className="mr-body" style={{ color: "var(--mr-red)", fontWeight: 600 }}>
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="mr-btn mr-btn--primary"
            style={{ width: "100%", justifyContent: "center" }}
            disabled={submitting}
          >
            <span>
              {submitting ? "Sending Partner Brief..." : "Get White-Label Rates & Sprint Plan"}
            </span>
            <span aria-hidden="true">↗</span>
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-btn mr-btn--secondary"
            style={{ width: "100%", justifyContent: "center" }}
          >
            <span>Prefer Quick Chat? WhatsApp +91 87888 23182</span>
            <span aria-hidden="true">↗</span>
          </a>

          <p className="mr-mono-11" style={{ textAlign: "center", opacity: 0.85 }}>
            100% CONFIDENTIAL · MUTUAL NDA READY · ZERO CLIENT POACHING GUARANTEE
          </p>
        </form>
      )}
    </div>
  );
}
