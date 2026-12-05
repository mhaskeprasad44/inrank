"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogArticleItem } from "@/lib/blogData";

export default function BlogIndexGrid({
  articles,
  categories
}: {
  articles: BlogArticleItem[];
  categories: readonly string[];
}) {
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catOk = activeCat === "All" || a.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [articles, activeCat, query]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%" }}>
      <div className="mr-blog-controls">
        <input
          type="search"
          className="mr-form-input mr-blog-search"
          placeholder="Search 35 playbooks (e.g. SEO, GEO, Next.js, Google Ads, Shopify)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search blog playbooks"
        />
        <span className="mr-mono-11" style={{ flexShrink: 0 }}>
          SHOWING {filtered.length} OF {articles.length} PLAYBOOKS
        </span>
      </div>

      <div className="mr-pricing-tabs" role="tablist" aria-label="Filter Playbooks by Category">
        {categories.map((cat) => {
          const count =
            cat === "All" ? articles.length : articles.filter((a) => a.category === cat).length;
          const active = cat === activeCat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              className={`mr-pricing-tab ${active ? "mr-pricing-tab--active" : ""}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mr-addons-bar">
          <p className="mr-body">No playbooks matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="mr-btn mr-btn--secondary"
            onClick={() => {
              setQuery("");
              setActiveCat("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mr-blog-grid">
          {filtered.map((item) => {
            const cardInner = (
              <>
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

                  <h3 className="mr-h3" style={{ fontSize: 22 }}>
                    {item.title}
                  </h3>

                  <p className="mr-body" style={{ fontSize: 14 }}>
                    {item.excerpt}
                  </p>

                  <span className="mr-mono-13" style={{ marginTop: "auto", paddingTop: 8 }}>
                    {item.href.startsWith("/") ? "Read Playbook →" : "Read Playbook ↗"}
                  </span>
                </div>
              </>
            );

            return item.href.startsWith("/") ? (
              <Link key={item.slug} href={item.href} className="mr-blog-card" data-swb-kind="box">
                {cardInner}
              </Link>
            ) : (
              <a
                key={item.slug}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-blog-card"
                data-swb-kind="box"
              >
                {cardInner}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
