"use client";

import React, { useEffect, useRef, useState } from "react";

interface OverprintHeadlineProps {
  text: string;
  size?: number;
  fontSizeCss?: string;
  autoFit?: boolean;
  blend?: "Print" | "Screen";
  plateA?: string;
  plateB?: string;
  plateC?: string;
  rest?: number;
  drift?: number;
  intro?: boolean;
  tag?: "h1" | "h2" | "h3" | "p";
  align?: "left" | "center" | "right";
  uppercase?: boolean;
  leading?: number;
  tracking?: number;
  className?: string;
}

// Exact Makeready plate vector table from Framer runtime (_n)
const PLATE_VECTORS = [
  { rx: -1, ry: 0.45, px: 1, py: 0.7, sv: 1 },
  { rx: 1, ry: -0.35, px: -0.8, py: -1, sv: -1 },
  { rx: 0.3, ry: 1, px: -0.3, py: 0.9, sv: 0.5 }
];

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

export default function OverprintHeadline({
  text,
  size = 20,
  fontSizeCss,
  autoFit = true,
  blend = "Print",
  plateA = "#0c0c0c",
  plateB = "#00bf5d",
  plateC = "#38bdf8",
  rest = 16,
  drift = 32,
  intro = true,
  tag = "h2",
  align = "left",
  uppercase = true,
  leading = 0.9,
  tracking = 0,
  className = ""
}: OverprintHeadlineProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const plateRefs = useRef<Array<HTMLElement | null>>([]);
  const [computedSize, setComputedSize] = useState<number>(size);

  const lines = String(text || "").split("\n");
  const plates = [plateA, plateB, plateC];
  const restEm = rest / 1000;
  const driftEm = drift / 1000;

  // AutoFit widest line to 99.5% container width in cqw units
  useEffect(() => {
    if (!autoFit) {
      setComputedSize(size);
      return;
    }
    const container = wrapRef.current;
    if (!container) return;

    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      const cw = container.clientWidth;
      const primary = plateRefs.current[0];
      if (!cw || !primary) return;

      let maxLineWidth = 0;
      primary.querySelectorAll<HTMLElement>("[data-line]").forEach((span) => {
        maxLineWidth = Math.max(maxLineWidth, span.getBoundingClientRect().width);
      });
      if (!maxLineWidth) return;

      const currentFontPx = parseFloat(getComputedStyle(primary).fontSize) || 1;
      const nextCqw = ((currentFontPx * (cw / maxLineWidth)) / cw) * 100 * 0.995;
      setComputedSize((prev) => (Math.abs(prev - nextCqw) > 0.08 ? nextCqw : prev));
    };

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(container);
    const t = setTimeout(measure, 600);

    return () => {
      cancelled = true;
      ro?.disconnect();
      clearTimeout(t);
    };
  }, [text, autoFit, size, uppercase, tracking]);

  // Physics animation loop: intro settle + pointer drift + scroll velocity
  useEffect(() => {
    const els = plateRefs.current;
    const applyTransform = (idx: number, xEm: number, yEm: number) => {
      const el = els[idx];
      if (el) {
        el.style.transform = `translate3d(${xEm.toFixed(4)}em, ${yEm.toFixed(4)}em, 0)`;
      }
    };

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      PLATE_VECTORS.forEach((v, idx) => applyTransform(idx, v.rx * restEm, v.ry * restEm));
      return;
    }

    const container = wrapRef.current;
    if (!container) return;

    const current = PLATE_VECTORS.map((v) => ({
      x: v.rx * restEm * (intro ? 9 : 1),
      y: v.ry * restEm * (intro ? 9 : 1)
    }));

    let introScale = intro ? 9 : 1;
    let settledStarted = !intro;
    let settleStartTs = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollVel = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;
    let activeUntil = performance.now() + 1500;

    current.forEach((p, idx) => applyTransform(idx, p.x, p.y));

    const tick = (now: number) => {
      rafId = 0;
      if (settledStarted && introScale > 1) {
        const progress = clamp((now - settleStartTs) / 1400, 0, 1);
        introScale = 9 + -8 * (1 - (1 - progress) ** 4);
      }
      scrollVel *= 0.9;

      let moving = false;
      PLATE_VECTORS.forEach((v, idx) => {
        const p = current[idx];
        const targetX = v.rx * restEm * introScale + pointerX * driftEm * v.px;
        const targetY =
          v.ry * restEm * introScale +
          pointerY * driftEm * v.py +
          clamp(scrollVel / 50, -1, 1) * driftEm * 1.4 * v.sv;

        p.x += (targetX - p.x) * 0.12;
        p.y += (targetY - p.y) * 0.12;

        if (Math.abs(targetX - p.x) > 2e-4 || Math.abs(targetY - p.y) > 2e-4) {
          moving = true;
        }
        applyTransform(idx, p.x, p.y);
      });

      if (moving || introScale > 1.001 || Math.abs(scrollVel) > 0.5 || now < activeUntil) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      activeUntil = performance.now() + 1200;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
        wake();
      }
    };

    const onScroll = () => {
      const sy = window.scrollY;
      scrollVel = clamp(scrollVel + (sy - lastScrollY), -80, 80);
      lastScrollY = sy;
      wake();
    };

    const onReplay = () => {
      if (!intro) return;
      introScale = 9;
      settledStarted = true;
      settleStartTs = performance.now() + 180;
      PLATE_VECTORS.forEach((v, idx) => {
        current[idx].x = v.rx * restEm * 9;
        current[idx].y = v.ry * restEm * 9;
        applyTransform(idx, current[idx].x, current[idx].y);
      });
      wake();
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !settledStarted) {
            settledStarted = true;
            settleStartTs = performance.now() + 150;
            wake();
          }
        });
      },
      { threshold: 0.25 }
    );

    io.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mr:overprint-replay", onReplay);
    wake();

    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mr:overprint-replay", onReplay);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [restEm, driftEm, intro]);

  const sharedTypography: React.CSSProperties = {
    fontFamily: "var(--font-anton), 'Anton', sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: !autoFit && fontSizeCss ? fontSizeCss : `${computedSize}cqw`,
    lineHeight: leading,
    letterSpacing: `${tracking}em`,
    textTransform: uppercase ? "uppercase" : "none",
    textAlign: align,
    margin: 0,
    padding: 0
  };

  const PrimaryTag = tag;
  const blendCss = blend.toLowerCase() === "screen" ? "screen" : "multiply";

  return (
    <div
      ref={wrapRef}
      className={className}
      data-swb-kind="atom"
      style={{
        position: "relative",
        width: "100%",
        containerType: "inline-size",
        isolation: "isolate"
      }}
    >
      {[0, 1, 2].map((idx) => {
        const isPrimary = idx === 0;
        const vec = PLATE_VECTORS[idx];
        const isPrint = blend.toLowerCase() !== "screen";
        const printPalette = ["#0c0c0c", "#00bf5d", "#38bdf8"];
        const layerStyle: React.CSSProperties = {
          ...sharedTypography,
          position: isPrimary ? "relative" : "absolute",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: isPrint ? (isPrimary ? 2 : 1) : undefined,
          color: isPrint ? printPalette[idx] : plates[idx],
          opacity: isPrint && !isPrimary ? 0.72 : 1,
          mixBlendMode: isPrint && isPrimary ? "normal" : blendCss,
          transform: `translate3d(${vec.rx * restEm}em, ${vec.ry * restEm}em, 0)`,
          willChange: "transform",
          pointerEvents: isPrimary ? "auto" : "none",
          userSelect: isPrimary ? "text" : "none"
        };

        const content = lines.map((line, lineIdx) => (
          <span key={lineIdx} style={{ display: "block", whiteSpace: autoFit ? "nowrap" : "normal" }}>
            <span data-line="" style={{ display: "inline-block" }}>
              {line || "\u00A0"}
            </span>
          </span>
        ));

        if (isPrimary) {
          return (
            <PrimaryTag
              key={idx}
              ref={(el: HTMLElement | null) => {
                plateRefs.current[idx] = el;
              }}
              style={layerStyle}
            >
              {content}
            </PrimaryTag>
          );
        }

        return (
          <div
            key={idx}
            ref={(el) => {
              plateRefs.current[idx] = el;
            }}
            aria-hidden="true"
            data-swb-skip="true"
            style={layerStyle}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
