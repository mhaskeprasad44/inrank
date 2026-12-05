"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { WorkProject } from "@/lib/siteData";

const SECTORS = [
  "All Projects",
  "Healthcare & Medical",
  "Manufacturing & Engineering",
  "E-Commerce & D2C",
  "Corporate Finance",
  "Education & Academics"
] as const;

export default function WorkPortfolioGrid({ projects }: { projects: WorkProject[] }) {
  const [activeSector, setActiveSector] = useState<string>("All Projects");

  const filtered =
    activeSector === "All Projects"
      ? projects
      : projects.filter((p) => p.sector === activeSector);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
      <div className="mr-pricing-tabs" role="tablist" aria-label="Filter Work by Sector">
        {SECTORS.map((sector) => {
          const count =
            sector === "All Projects"
              ? projects.length
              : projects.filter((p) => p.sector === sector).length;
          const active = sector === activeSector;
          return (
            <button
              key={sector}
              type="button"
              role="tab"
              aria-selected={active}
              className={`mr-pricing-tab ${active ? "mr-pricing-tab--active" : ""}`}
              onClick={() => setActiveSector(sector)}
            >
              {sector} ({count})
            </button>
          );
        })}
      </div>

      <div className="mr-work-grid">
        {filtered.map((item) => (
          <article key={item.jobNo} className="mr-work-card" data-swb-kind="box">
            <Link href={item.caseUrl} className="mr-work-thumb" style={{ display: "block" }}>
              <img src={item.img} alt={item.title} loading="lazy" />
            </Link>

            <div className="mr-work-meta">
              <span className="mr-mono-11">
                {item.jobNo} · {item.sector}
              </span>
              <span className="mr-work-metric">{item.metric}</span>
            </div>

            <div className="mr-work-body">
              <span className="mr-mono-11" style={{ color: "var(--mr-magenta)" }}>
                {item.kicker}
              </span>
              <h3 className="mr-h3" style={{ fontSize: 24 }}>
                {item.title}
              </h3>
              <p className="mr-body">{item.desc}</p>
            </div>

            <div className="mr-work-actions">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--primary"
              >
                <span>Live Site</span>
                <span aria-hidden="true">↗</span>
              </a>
              <Link href={item.caseUrl} className="mr-btn mr-btn--secondary">
                <span>View Work</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
