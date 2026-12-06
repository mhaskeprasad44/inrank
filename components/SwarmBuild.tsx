"use client";

import React, { useEffect } from "react";

interface SwarmBuildProps {
  cursors?: number;
  maxCursors?: number;
  names?: string;
  colors?: string[];
  labelText?: string;
  handleColor?: string;
  buttonFill?: string;
  speed?: number;
  guides?: boolean;
  followMouse?: boolean;
  skipLabel?: string;
  replayLabel?: string;
}

const ARROW_PATH = "M3 2.5 16.5 9.6 10.4 11.1 7.4 17 3 2.5Z";

const CURSORS_SVG = {
  arrow: (fill: string, outline: string) =>
    `<svg width="20" height="20" viewBox="0 0 20 20" style="display:block"><path d="${ARROW_PATH}" style="fill:${fill};stroke:${outline};stroke-width:1.4;stroke-linejoin:round"/></svg>`,
  cross: (fill: string, outline: string) =>
    `<svg width="20" height="20" viewBox="0 0 20 20" style="display:block;transform:translate(-10px,-10px)"><path d="M10 1v18M1 10h18" style="fill:none;stroke:${outline};stroke-width:3.2;stroke-linecap:round"/><path d="M10 1v18M1 10h18" style="fill:none;stroke:${fill};stroke-width:1.4;stroke-linecap:round"/></svg>`,
  ibeam: (fill: string, outline: string) =>
    `<svg width="14" height="20" viewBox="0 0 14 20" style="display:block;transform:translate(-7px,-2px)"><path d="M3 1.5h8M3 18.5h8M7 1.5v17" style="fill:none;stroke:${outline};stroke-width:3.2;stroke-linecap:round"/><path d="M3 1.5h8M3 18.5h8M7 1.5v17" style="fill:none;stroke:${fill};stroke-width:1.4;stroke-linecap:round"/></svg>`
};

const cubicInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const cubicOut = (t: number) => 1 - (1 - t) ** 3;

const parseAlpha = (bg: string) => {
  if (!bg || bg === "transparent") return 0;
  const match = bg.match(/rgba?\(([^)]+)\)/);
  if (!match) return 1;
  const parts = match[1].split(/[ ,/]+/).filter(Boolean);
  return parts.length > 3 ? parseFloat(parts[3]) : 1;
};

interface BuildTarget {
  el: HTMLElement | SVGElement;
  kind: "text" | "box" | "atom";
  parent: BuildTarget | null;
  state: "pending" | "active" | "done";
  heading: boolean;
  since: number;
  seenAt: number;
  shown: boolean;
}

interface SectionEntry {
  el: HTMLElement;
  targets: BuildTarget[];
  collected: boolean;
  queued: boolean;
  done: boolean;
  held: boolean;
  collecting: boolean;
}

interface CursorAgent {
  id: number;
  name: string;
  color: string;
  x: number;
  y: number;
  el: HTMLDivElement;
  glyph: HTMLDivElement;
  extra: boolean;
  idleSince: number;
  ox: number;
  oy: number;
  alive: boolean;
  tok: number;
}

export default function SwarmBuild({
  cursors = 5,
  maxCursors = 10,
  names = "Agent 01, Ops, Research, Design, QA, Data, Writer, Dev",
  colors = ["#00aeef", "#ec008c", "#ffed00", "#ed1c24", "#00a651"],
  labelText = "#0c0c0c",
  handleColor = "#fcfcfa",
  buttonFill = "rgb(69, 69, 63)",
  speed = 1,
  guides = false,
  followMouse = false,
  skipLabel = "Skip build",
  replayLabel = "Replay build"
}: SwarmBuildProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const doc = document;
    const win = window;
    const X = "data-swb";
    let destroyed = false;
    let runGen = 0;

    const isPhone = win.innerWidth < 810;
    const speedMul = Math.max(0.5, speed) * (isPhone ? 1.25 : 1);
    const agentNames = names
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const baseCursorCount = Math.max(1, Math.min(isPhone ? 3 : 10, Math.round(cursors)));
    const capCursorCount = Math.max(
      baseCursorCount,
      Math.min(isPhone ? 6 : 16, Math.round(maxCursors))
    );

    const sections: SectionEntry[] = [];
    const activeAgents: CursorAgent[] = [];
    const queue: BuildTarget[] = [];
    const origClipPaths = new WeakMap<Element, string>();
    const timers = new Set<number>();

    const setT = (fn: () => void, ms: number) => {
      const id = win.setTimeout(() => {
        timers.delete(id);
        if (!destroyed) fn();
      }, ms);
      timers.add(id);
      return id;
    };

    const raf = (fn: FrameRequestCallback) => win.requestAnimationFrame(fn);
    const scheduleIdle = (fn: () => void) =>
      typeof win.requestIdleCallback === "function"
        ? win.requestIdleCallback(() => !destroyed && fn(), { timeout: 250 })
        : setT(fn, 16);

    const scrollX = () => win.scrollX || 0;
    const scrollY = () => win.scrollY || 0;
    const viewH = () => win.innerHeight || doc.documentElement.clientHeight;
    const viewW = () => doc.documentElement.clientWidth || win.innerWidth;

    const absRect = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX(), y: r.top + scrollY(), w: r.width, h: r.height };
    };

    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < viewH();
    };

    // Create Swarm Overlay Layer
    const layer = doc.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.setAttribute("data-swb-layer", "");
    Object.assign(layer.style, {
      position: "absolute",
      left: "0px",
      top: "0px",
      width: "100%",
      height: "0px",
      overflow: "hidden",
      zIndex: "30",
      pointerEvents: "none",
      contain: "layout paint"
    });
    doc.body.appendChild(layer);

    const syncLayerHeight = () => {
      layer.style.height = "0px";
      layer.style.height = `${Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight)}px`;
    };
    syncLayerHeight();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => !destroyed && syncLayerHeight())
        : null;
    ro?.observe(doc.body);

    const makeBox = (styles: Partial<CSSStyleDeclaration>, parent: HTMLElement = layer) => {
      const div = doc.createElement("div");
      Object.assign(div.style, { position: "absolute", left: "0px", top: "0px", pointerEvents: "none" }, styles);
      parent.appendChild(div);
      return div;
    };

    const fadeRemove = (el: HTMLElement, ms = 320) => {
      el.style.transition = `opacity ${ms}ms ease`;
      el.style.opacity = "0";
      setT(() => el.remove(), ms + 40);
    };

    let accel = 1;
    const animate = (
      durationMs: number,
      onStep: (v: number) => void,
      ease = cubicInOut,
      keepAlive?: () => boolean
    ) =>
      new Promise<void>((resolve) => {
        const g = runGen;
        const d = Math.max(16, durationMs / speedMul / accel);
        const t0 = performance.now();
        onStep(ease(0));
        const frame = (now: number) => {
          if (destroyed || g !== runGen || (keepAlive && !keepAlive())) {
            return resolve();
          }
          const raw = Math.min(1, (now - t0) / d);
          onStep(ease(raw));
          if (raw < 1) raf(frame);
          else resolve();
        };
        raf(frame);
      });

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => setT(resolve, Math.max(0, ms / speedMul / accel)));

    const settleLayout = async (el: Element) => {
      let prev = el.getBoundingClientRect();
      let stable = 0;
      const start = performance.now();
      while (!destroyed && stable < 2 && performance.now() - start < 900) {
        await new Promise<void>((r) => raf(() => r()));
        const cur = el.getBoundingClientRect();
        const delta =
          Math.abs(cur.left - prev.left) +
          Math.abs(cur.top - prev.top) +
          Math.abs(cur.width - prev.width);
        stable = delta < 0.5 ? stable + 1 : 0;
        prev = cur;
      }
    };

    const shouldSkipEl = (el: Element) => {
      if (
        el.hasAttribute("data-swb-layer") ||
        el.hasAttribute("data-swb-ui") ||
        el.hasAttribute("data-swb-skip")
      ) {
        return true;
      }
      const tag = el.tagName.toUpperCase();
      return (
        tag === "STYLE" ||
        tag === "SCRIPT" ||
        tag === "NAV" ||
        tag === "HEADER" ||
        tag === "TEMPLATE" ||
        tag === "NOSCRIPT" ||
        tag === "FORM"
      );
    };

    const classifyTarget = (
      el: HTMLElement | SVGElement,
      rect: DOMRect,
      style: CSSStyleDeclaration
    ): "text" | "atom" | "box" | null => {
      const explicit = el.getAttribute("data-swb-kind");
      if (explicit === "text" || explicit === "atom" || explicit === "box") {
        if (explicit === "text" && !(el.textContent || "").trim()) return null;
        return explicit;
      }

      const tag = el.tagName.toUpperCase();
      if (/^(IMG|VIDEO|CANVAS|IFRAME|INPUT|SELECT|TEXTAREA|SVG|PICTURE)$/.test(tag)) {
        return "atom";
      }
      if ((tag === "A" || tag === "BUTTON") && rect.width <= 420 && rect.height <= 96) {
        return "atom";
      }

      const hasBg =
        parseAlpha(style.backgroundColor) > 0.03 ||
        (style.backgroundImage && style.backgroundImage !== "none" && !/radial-gradient/.test(style.backgroundImage));
      const hasBorder = (["Top", "Right", "Bottom", "Left"] as const).some(
        (side) =>
          parseFloat(style[`border${side}Width` as keyof CSSStyleDeclaration] as string) > 0 &&
          parseAlpha(style[`border${side}Color` as keyof CSSStyleDeclaration] as string) > 0.03
      );

      if ((hasBg || hasBorder) && rect.width >= 36 && rect.height >= 24) {
        return "box";
      }
      return null;
    };

    const collectTargets = (sec: SectionEntry, mode: "hide" | "fade") => {
      const list: BuildTarget[] = [];
      const vh = viewH();

      const walk = (root: Element, parentTarget: BuildTarget | null, clipBox: DOMRect | null) => {
        for (const child of Array.from(root.children)) {
          if (list.length >= 90) return;
          if (!(child instanceof HTMLElement || child instanceof SVGElement) || shouldSkipEl(child)) {
            continue;
          }
          const st = win.getComputedStyle(child);
          if (st.display === "none" || st.visibility === "hidden") continue;
          if (st.display === "contents") {
            walk(child, parentTarget, clipBox);
            continue;
          }
          if (st.position === "fixed" || st.position === "sticky") continue;

          const rect = child.getBoundingClientRect();
          if (rect.width < 2 || rect.height < 2) continue;
          if (
            clipBox &&
            (rect.right <= clipBox.left ||
              rect.left >= clipBox.right ||
              rect.bottom <= clipBox.top ||
              rect.top >= clipBox.bottom)
          ) {
            continue;
          }
          if (mode === "hide" && rect.bottom > 0 && rect.top < vh) continue;

          const kind = classifyTarget(child, rect, st);
          const overflows = /hidden|clip|auto|scroll/.test(`${st.overflow} ${st.overflowX} ${st.overflowY}`);
          const nextClip = overflows
            ? clipBox
              ? new DOMRect(
                  Math.max(clipBox.left, rect.left),
                  Math.max(clipBox.top, rect.top),
                  Math.max(0, Math.min(clipBox.right, rect.right) - Math.max(clipBox.left, rect.left)),
                  Math.max(0, Math.min(clipBox.bottom, rect.bottom) - Math.max(clipBox.top, rect.top))
                )
              : rect
            : clipBox;

          if (kind) {
            const target: BuildTarget = {
              el: child,
              kind,
              parent: parentTarget,
              state: "pending",
              heading: kind === "text" && !!child.querySelector("h1,h2,h3") || /^H[1-3]$/.test(child.tagName),
              since: 0,
              seenAt: 0,
              shown: mode === "fade"
            };
            list.push(target);
            if (kind === "box") walk(child, target, nextClip);
          } else {
            walk(child, parentTarget, nextClip);
          }
        }
      };

      walk(sec.el, null, null);
      for (const t of list) {
        if (!origClipPaths.has(t.el)) {
          origClipPaths.set(t.el, t.el.style.clipPath || "");
        }
        t.el.setAttribute(X, mode);
      }
      sec.targets = list;
      sec.collected = true;
      sec.collecting = false;
      if (!list.length) {
        sec.queued = true;
        sec.done = true;
      }
    };

    const restoreTarget = (el: HTMLElement | SVGElement, immediate: boolean) => {
      if (destroyed) return;
      el.style.clipPath = origClipPaths.get(el) || "";
      if (immediate || !el.hasAttribute(X)) {
        el.removeAttribute(X);
      } else {
        el.setAttribute(X, "show");
        setT(() => {
          if (el.getAttribute(X) === "show") el.removeAttribute(X);
        }, 500);
      }
    };

    const finishSection = (sec: SectionEntry) => {
      for (const t of sec.targets) {
        if (t.state !== "done") {
          t.state = "done";
          restoreTarget(t.el, true);
        }
      }
      sec.collected = true;
      sec.queued = true;
      sec.done = true;
      sec.held = false;
    };

    const scanSections = () => {
      for (let i = sections.length - 1; i >= 0; i--) {
        if (!sections[i].el.isConnected) sections.splice(i, 1);
      }
      const raw = Array.from(doc.querySelectorAll("section, footer")).filter(
        (el): el is HTMLElement =>
          el instanceof HTMLElement && !el.closest("nav") && !el.closest("header")
      );
      const topLevel = raw.filter((el) => !raw.some((other) => other !== el && other.contains(el)));
      for (const el of topLevel) {
        if (sections.some((s) => s.el === el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width >= 2 && r.height >= 2) {
          sections.push({
            el,
            targets: [],
            collected: false,
            queued: false,
            done: false,
            held: false,
            collecting: false
          });
        }
      }
      sections.sort((a, b) =>
        a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
      );
    };

    let nextAgentId = 0;
    const positionAgent = (a: CursorAgent) => {
      a.el.style.transform = `translate3d(${a.x}px, ${a.y}px, 0)`;
    };

    const setGlyph = (a: CursorAgent, shape: "arrow" | "cross" | "ibeam") => {
      a.glyph.innerHTML = CURSORS_SVG[shape](a.color, handleColor);
    };

    const spawnAgent = (x: number, y: number, extra: boolean, grace = 1200) => {
      const id = nextAgentId++;
      const color = colors[id % colors.length];
      const name = agentNames.length ? agentNames[id % agentNames.length] : `Agent ${String(id + 1).padStart(2, "0")}`;
      const el = makeBox({
        willChange: "transform",
        opacity: "0",
        transition: "opacity .3s ease",
        transform: `translate3d(${x}px, ${y}px, 0)`
      });
      const glyph = doc.createElement("div");
      glyph.style.position = "absolute";

      const badge = doc.createElement("div");
      badge.textContent = name;
      Object.assign(badge.style, {
        position: "absolute",
        left: "16px",
        top: "18px",
        background: color,
        color: labelText,
        font: `500 11px/1 var(--font-plex-mono), monospace`,
        letterSpacing: "0.02em",
        padding: "4px 7px",
        borderRadius: "6px",
        whiteSpace: "nowrap",
        boxShadow: "0 4px 14px rgba(0,0,0,.25)"
      });

      el.appendChild(glyph);
      el.appendChild(badge);

      const angle = id * 2.399;
      const agent: CursorAgent = {
        id,
        name,
        color,
        x,
        y,
        el,
        glyph,
        extra,
        idleSince: performance.now() + grace,
        ox: Math.cos(angle) * (40 + (id % 3) * 22),
        oy: Math.sin(angle) * (30 + (id % 4) * 14),
        alive: true,
        tok: 0
      };
      setGlyph(agent, "arrow");
      activeAgents.push(agent);
      raf(() => {
        if (agent.alive) el.style.opacity = "1";
      });
      runAgentLoop(agent);
      return agent;
    };

    const despawnAgent = (a: CursorAgent) => {
      if (!a.alive) return;
      a.alive = false;
      a.tok++;
      const idx = activeAgents.indexOf(a);
      if (idx >= 0) activeAgents.splice(idx, 1);
      fadeRemove(a.el, 300);
    };

    const flyTo = async (a: CursorAgent, tx: number, ty: number, customMs?: number) => {
      const tok = ++a.tok;
      const sx = a.x;
      const sy = a.y;
      const dist = Math.hypot(tx - sx, ty - sy);
      if (dist < 1) return;
      const ms = customMs ?? Math.min(620, 180 + dist * 0.45);
      const nx = -(ty - sy) / dist;
      const ny = (tx - sx) / dist;
      const arc = Math.min(80, dist * 0.18) * (a.id % 2 ? 1 : -1);
      await animate(
        ms,
        (r) => {
          const bend = Math.sin(r * Math.PI) * arc;
          a.x = sx + (tx - sx) * r + nx * bend;
          a.y = sy + (ty - sy) * r + ny * bend;
          positionAgent(a);
        },
        cubicInOut,
        () => a.tok === tok && a.alive
      );
    };

    const countPending = () => queue.reduce((n, t) => n + (t.state !== "done" ? 1 : 0), 0);
    const updateAccel = () => {
      accel = Math.min(3.2, Math.max(1, countPending() / (Math.max(1, activeAgents.length) * 6)));
    };

    const pickTarget = (a: CursorAgent): BuildTarget | null => {
      let best: BuildTarget | null = null;
      let bestScore = Infinity;
      let checked = 0;
      const vh = viewH();
      const mid = vh / 2;

      for (const t of queue) {
        if (t.state !== "pending" || (t.parent && t.parent.state !== "done")) continue;
        if (!t.el.isConnected) {
          t.state = "done";
          continue;
        }
        const rect = t.el.getBoundingClientRect();
        const vertScore =
          rect.bottom < 0
            ? 4000
            : rect.top > vh
              ? 1500 + rect.top
              : Math.abs(rect.top + rect.height / 2 - mid);
        const distScore = Math.hypot(rect.left + scrollX() - a.x, rect.top + scrollY() - a.y) * 0.15;
        const score = vertScore + distScore + checked * 40;
        if (score < bestScore) {
          bestScore = score;
          best = t;
        }
        if (++checked > 24) break;
      }
      return best;
    };

    const isDone = (t: BuildTarget) => t.state === "done";

    // Makeready's exact bounding-box resize selection marquee with 4 handles + WxH pill
    const buildBoxOrAtom = async (a: CursorAgent, t: BuildTarget) => {
      let r = absRect(t.el);
      await flyTo(a, r.x, r.y);
      if (destroyed || isDone(t)) return;
      await settleLayout(t.el);
      if (destroyed || isDone(t)) return;

      r = absRect(t.el);
      await flyTo(a, r.x, r.y, 90);
      if (destroyed || isDone(t)) return;

      setGlyph(a, "cross");

      const marquee = makeBox({
        border: `1px solid ${a.color}`,
        boxSizing: "border-box",
        transform: `translate3d(${r.x}px, ${r.y}px, 0)`,
        width: "0px",
        height: "0px"
      });
      const handles = [0, 1, 2, 3].map(() =>
        makeBox(
          {
            width: "6px",
            height: "6px",
            background: handleColor,
            border: `1px solid ${a.color}`,
            boxSizing: "border-box",
            transform: "translate(-3px, -3px)"
          },
          marquee
        )
      );
      const dimPill = makeBox({
        background: a.color,
        color: labelText,
        font: `500 10px/1 var(--font-plex-mono), monospace`,
        padding: "3px 6px",
        borderRadius: "4px",
        whiteSpace: "nowrap",
        fontVariantNumeric: "tabular-nums",
        transform: `translate3d(${r.x}px, ${r.y + 8}px, 0) translateX(-50%)`
      });

      const isLarge = r.w * r.h > 90000;
      await animate(isLarge ? 520 : 360, (p) => {
        const w = r.w * p;
        const h = r.h * p;
        marquee.style.width = `${w}px`;
        marquee.style.height = `${h}px`;
        handles[1].style.transform = `translate(${w - 3}px, -3px)`;
        handles[2].style.transform = `translate(-3px, ${h - 3}px)`;
        handles[3].style.transform = `translate(${w - 3}px, ${h - 3}px)`;
        dimPill.textContent = `${Math.round(w)} × ${Math.round(h)}`;
        dimPill.style.transform = `translate3d(${r.x + w / 2}px, ${r.y + h + 8}px, 0) translateX(-50%)`;
        a.x = r.x + w;
        a.y = r.y + h;
        positionAgent(a);
      });

      if (!destroyed) {
        if (!isDone(t)) {
          t.state = "done";
          restoreTarget(t.el, false);
        }
        setGlyph(a, "arrow");
        setT(() => {
          fadeRemove(marquee, 380);
          fadeRemove(dimPill, 260);
        }, 240 / speedMul);
      }
    };

    const getLineRects = (el: HTMLElement | SVGElement, bounds: DOMRect) => {
      const rects: DOMRect[] = [];
      const walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const range = doc.createRange();
      let node: Node | null;
      while ((node = walker.nextNode())) {
        if ((node.textContent || "").trim()) {
          range.selectNodeContents(node);
          for (const rc of Array.from(range.getClientRects())) {
            if (rc.width > 0.5 && rc.height > 0.5) rects.push(rc);
          }
        }
      }

      const lines: Array<{ top: number; bottom: number; left: number; right: number }> = [];
      for (const rc of rects.sort((p, q) => p.top - q.top || p.left - q.left)) {
        const top = rc.top - bounds.top;
        const bottom = rc.bottom - bounds.top;
        const left = rc.left - bounds.left;
        const right = rc.right - bounds.left;
        const midY = (top + bottom) / 2;
        const match = lines.find((ln) => midY > ln.top && midY < ln.bottom);
        if (match) {
          match.top = Math.min(match.top, top);
          match.bottom = Math.max(match.bottom, bottom);
          match.left = Math.min(match.left, left);
          match.right = Math.max(match.right, right);
        } else {
          lines.push({ top, bottom, left, right });
        }
      }
      lines.sort((p, q) => p.top - q.top);
      if (!lines.length) {
        lines.push({ top: 0, bottom: bounds.height, left: 0, right: bounds.width });
      }
      return lines;
    };

    // Makeready's exact clip-path line-by-line typing + blinking caret + I-beam cursor
    const buildTextTarget = async (a: CursorAgent, t: BuildTarget) => {
      let r = absRect(t.el);
      await flyTo(a, r.x, r.y);
      if (destroyed || isDone(t)) return;
      await settleLayout(t.el);
      if (destroyed || isDone(t)) return;

      const bounds = t.el.getBoundingClientRect();
      r = { x: bounds.left + scrollX(), y: bounds.top + scrollY(), w: bounds.width, h: bounds.height };
      const ow = (t.el as HTMLElement).offsetWidth || bounds.width;
      const oh = (t.el as HTMLElement).offsetHeight || bounds.height;
      const sxRatio = bounds.width ? ow / bounds.width : 1;
      const syRatio = bounds.height ? oh / bounds.height : 1;

      const lines = getLineRects(t.el, bounds);
      const yStops = [-14];
      for (let k = 0; k < lines.length - 1; k++) {
        yStops.push((lines[k].bottom + lines[k + 1].top) / 2);
      }
      yStops.push(Math.max(bounds.height, lines[lines.length - 1].bottom) + 14);

      const first = lines[0];
      await flyTo(a, r.x + first.left, r.y + first.top, 120);
      if (destroyed || isDone(t)) return;

      setGlyph(a, "ibeam");

      let guideLine: HTMLDivElement | null = null;
      if (t.heading && guides) {
        const yPos = r.y + first.top;
        guideLine = makeBox({
          width: `${viewW()}px`,
          height: "1px",
          background: a.color,
          opacity: "0.55",
          transformOrigin: "0 0",
          transform: `translate3d(0px, ${yPos}px, 0) scaleX(0)`
        });
        const gEl = guideLine;
        await animate(
          260,
          (v) => {
            gEl.style.transform = `translate3d(0px, ${yPos}px, 0) scaleX(${v})`;
          },
          cubicOut
        );
        if (destroyed || isDone(t)) {
          fadeRemove(gEl);
          return;
        }
      }

      t.el.style.clipPath = "polygon(0px 0px, 0px 0px, 0px 0px)";
      t.el.setAttribute(X, "type");

      const textLen = (t.el.textContent || "").length;
      const duration = Math.min(1600, Math.max(320, textLen * 13));
      const widths = lines.map((ln) => Math.max(8, ln.right - ln.left));
      const totalWidth = widths.reduce((sum, w) => sum + w, 0);

      const caret = makeBox({
        width: "2px",
        height: `${Math.max(10, (first.bottom - first.top) * 0.82)}px`,
        background: a.color,
        animation: "swb-blink .9s steps(1) infinite",
        transform: `translate3d(${r.x + first.left}px, ${r.y + first.top}px, 0)`
      });

      const fx = (val: number) => (val * sxRatio).toFixed(1);
      const fy = (val: number) => (val * syRatio).toFixed(1);
      const maxX = bounds.width + 14;

      await animate(
        duration,
        (prog) => {
          if (isDone(t)) return;
          let rem = prog * totalWidth;
          let idx = 0;
          while (idx < lines.length - 1 && rem > widths[idx]) {
            rem -= widths[idx];
            idx++;
          }
          const ln = lines[idx];
          const curX = ln.left + Math.min(widths[idx], rem);
          const yTop = yStops[idx];
          const yBot = yStops[idx + 1];

          t.el.style.clipPath = `polygon(${fx(-14)}px ${fy(-14)}px, ${fx(maxX)}px ${fy(-14)}px, ${fx(maxX)}px ${fy(yTop)}px, ${fx(curX)}px ${fy(yTop)}px, ${fx(curX)}px ${fy(yBot)}px, ${fx(-14)}px ${fy(yBot)}px)`;

          const cx = r.x + curX;
          const cy = r.y + ln.top + (ln.bottom - ln.top) * 0.09;
          caret.style.height = `${Math.max(10, (ln.bottom - ln.top) * 0.82)}px`;
          caret.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
          a.x = cx;
          a.y = cy;
          positionAgent(a);
        },
        (p) => p
      );

      if (!destroyed && !isDone(t)) {
        t.state = "done";
        restoreTarget(t.el, true);
      }
      setGlyph(a, "arrow");
      setT(() => fadeRemove(caret, 200), 450);
      if (guideLine) {
        const gEl = guideLine;
        setT(() => fadeRemove(gEl, 400), 160);
      }
    };

    const runTarget = async (a: CursorAgent, t: BuildTarget) => {
      t.state = "active";
      t.since = performance.now();
      a.el.style.opacity = "1";
      try {
        if (t.kind === "text") {
          await buildTextTarget(a, t);
        } else {
          await buildBoxOrAtom(a, t);
        }
      } finally {
        if (!destroyed && !isDone(t)) {
          t.state = "done";
          restoreTarget(t.el, true);
        }
      }
    };

    let mouseState: { x: number; y: number; t: number } | null = null;
    let followUntil = 0;
    let dismissedFollow = false;
    let holding = false;
    let skipped = false;
    let booted = false;

    const hasPending = () => queue.some((t) => t.state !== "done");
    const isBusy = () =>
      holding || hasPending() || sections.some((s) => s.collected && !s.done && inView(s.el));

    const followStep = (a: CursorAgent) =>
      new Promise<void>((resolve) =>
        raf(() => {
          if (!mouseState || destroyed || !a.alive) return resolve();
          a.el.style.opacity = "1";
          const tx = mouseState.x + scrollX() + a.ox;
          const ty = mouseState.y + scrollY() + a.oy;
          a.x += (tx - a.x) * 0.12;
          a.y += (ty - a.y) * 0.12;
          positionAgent(a);
          resolve();
        })
      );

    async function runAgentLoop(a: CursorAgent) {
      while (!destroyed && a.alive) {
        const next = pickTarget(a);
        if (next) {
          updateAccel();
          await runTarget(a, next);
          a.idleSince = performance.now();
          continue;
        }
        const now = performance.now();
        if (hasPending() || holding) {
          if (a.extra && now > a.idleSince + 2500) {
            return despawnAgent(a);
          }
          await sleep(90);
        } else if (followMouse && !dismissedFollow && mouseState && now - mouseState.t < 5000 && now < followUntil) {
          await followStep(a);
        } else {
          if (now > a.idleSince + 900) return despawnAgent(a);
          await sleep(120);
        }
      }
    }

    const ensureAgents = (count: number, center: { x: number; y: number }) => {
      let cur = activeAgents.length;
      while (cur < count) {
        const ang = (cur / Math.max(1, count)) * Math.PI * 2;
        spawnAgent(
          Math.min(Math.max(center.x + Math.cos(ang) * 160, scrollX() + 10), scrollX() + viewW() - 30),
          center.y + Math.sin(ang) * 80,
          cur >= baseCursorCount
        );
        cur++;
      }
    };

    let uiBtn: HTMLButtonElement | null = null;
    let uiMode: "none" | "skip" | "replay" = "none";
    let uiChangedAt = 0;

    const setUiMode = (mode: "none" | "skip" | "replay") => {
      if (destroyed || mode === uiMode) return;
      uiMode = mode;
      uiChangedAt = performance.now();

      if (!uiBtn) {
        if (mode === "none") return;
        const btn = doc.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-swb-ui", "");
        Object.assign(btn.style, {
          position: "fixed",
          right: "20px",
          bottom: "calc(126px + env(safe-area-inset-bottom, 0px))",
          zIndex: "9001",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          font: "500 12px/1 var(--font-plex-mono), monospace",
          letterSpacing: "0.04em",
          padding: "8px 14px",
          borderRadius: "10px",
          border: `1px solid color-mix(in srgb, ${handleColor} 22%, transparent)`,
          background: buttonFill,
          color: handleColor,
          cursor: "pointer",
          opacity: "0",
          transform: "translateY(8px)",
          transition: "opacity .35s ease, transform .35s ease, visibility 0s linear .35s",
          backdropFilter: "blur(12px)"
        });
        btn.addEventListener("click", (ev) => {
          if (ev.detail > 1 || performance.now() - uiChangedAt < 400) return;
          if (uiMode === "skip") {
            skipBuild();
            btn.blur();
          } else if (uiMode === "replay") {
            replayBuild();
          }
        });
        doc.body.appendChild(btn);
        uiBtn = btn;
      }

      if (mode === "none") {
        if (doc.activeElement === uiBtn) uiBtn.blur();
        uiBtn.style.opacity = "0";
        uiBtn.style.transform = "translateY(8px)";
        uiBtn.style.visibility = "hidden";
        uiBtn.style.pointerEvents = "none";
        uiBtn.tabIndex = -1;
        return;
      }

      const label = mode === "skip" ? skipLabel : replayLabel;
      const icon = mode === "skip" ? "⏭" : "↺";
      uiBtn.style.visibility = "visible";
      uiBtn.style.transition = "opacity .35s ease, transform .35s ease";
      uiBtn.style.pointerEvents = "auto";
      uiBtn.tabIndex = 0;
      uiBtn.innerHTML = `<span aria-hidden="true">${icon}</span><span class="swb-roll"><span class="swb-roll-in"><span></span><span aria-hidden="true"></span></span></span>`;
      uiBtn.querySelectorAll(".swb-roll-in > span").forEach((s) => {
        s.textContent = label;
      });
      uiBtn.setAttribute("aria-label", label);
      raf(() => {
        if (uiBtn) {
          uiBtn.style.opacity = "1";
          uiBtn.style.transform = "none";
        }
      });
    };

    let watchTimer = 0;
    const onQueueIdle = () => {
      queue.length = 0;
      sections.forEach((s) => {
        if (s.queued && s.collected && !s.held) s.done = true;
      });
      followUntil = performance.now() + 8000;
      setUiMode("replay");
    };

    const watchQueue = () => {
      if (watchTimer) return;
      const check = () => {
        watchTimer = 0;
        if (destroyed) return;
        const now = performance.now();
        const vh = viewH();
        for (const t of queue) {
          if (t.state === "done") continue;
          if (!t.el.isConnected) {
            t.state = "done";
            continue;
          }
          if (t.state === "active" && now - t.since > 6000) {
            t.state = "done";
            restoreTarget(t.el, true);
            continue;
          }
          const rc = t.el.getBoundingClientRect();
          if (t.state === "pending") {
            if (rc.bottom < -20) {
              t.state = "done";
              restoreTarget(t.el, true);
            } else if (rc.top < vh && rc.bottom > 0) {
              if (t.seenAt) {
                if (now - t.seenAt > 3500) {
                  t.state = "done";
                  restoreTarget(t.el, false);
                }
              } else {
                t.seenAt = now;
              }
            }
          }
        }
        if (hasPending() || holding) {
          watchTimer = setT(check, 250);
        } else {
          onQueueIdle();
        }
      };
      watchTimer = setT(check, 250);
    };

    const enqueueSection = (sec: SectionEntry, force = false) => {
      if ((sec.queued && !force) || !sec.collected) return;
      sec.queued = true;
      sec.held = false;
      if (!sec.targets.length) {
        sec.done = true;
        return;
      }
      queue.push(...sec.targets.filter((t) => t.state !== "done"));
      updateAccel();
      const rc = sec.el.getBoundingClientRect();
      ensureAgents(Math.min(baseCursorCount, Math.max(2, Math.ceil(sec.targets.length / 6))), {
        x: scrollX() + rc.left + rc.width / 2,
        y: scrollY() + Math.max(rc.top, 0) + 40
      });
      watchQueue();
    };

    let syncScheduled = false;
    const syncViewport = () => {
      syncScheduled = false;
      if (destroyed || !booted) return;
      scanSections();
      const vh = viewH();
      const atBottom = scrollY() + vh >= doc.documentElement.scrollHeight - 4;
      for (const sec of sections) {
        if (sec.done || sec.held) continue;
        const rc = sec.el.getBoundingClientRect();
        if (sec.collected) {
          if (rc.bottom < -40) finishSection(sec);
          else if (!sec.queued && ((rc.top < vh * 0.88 && rc.bottom > 0) || (atBottom && rc.bottom > 0))) {
            enqueueSection(sec);
          }
        } else if (skipped || rc.top < vh) {
          finishSection(sec);
        } else if (rc.top < vh * 2.2 && !sec.collecting) {
          sec.collecting = true;
          scheduleIdle(() => {
            if (!(sec.collected || sec.done)) {
              if (sec.el.getBoundingClientRect().top < viewH()) return finishSection(sec);
              collectTargets(sec, "hide");
              requestSync();
            }
          });
        }
      }
    };

    const requestSync = () => {
      if (!syncScheduled) {
        syncScheduled = true;
        raf(syncViewport);
      }
    };

    const purgeOverlays = () => {
      Array.from(layer.children).forEach((child) => {
        if (!activeAgents.some((a) => a.el === child)) {
          child.remove();
        }
      });
    };

    const skipBuild = () => {
      if (destroyed) return;
      runGen++;
      skipped = true;
      holding = false;
      sections.forEach(finishSection);
      queue.length = 0;
      purgeOverlays();
      followUntil = performance.now() + 8000;
      onQueueIdle();
    };

    const replayBuild = () => {
      if (destroyed) return;
      runGen++;
      skipped = false;
      dismissedFollow = false;
      purgeOverlays();
      queue.length = 0;
      win.dispatchEvent(new CustomEvent("mr:overprint-replay"));

      const visibleSections: SectionEntry[] = [];
      for (const sec of sections) {
        if (sec.el.isConnected && inView(sec.el)) {
          finishSection(sec);
          sec.queued = true;
          sec.done = false;
          sec.held = true;
          collectTargets(sec, "fade");
          if (sec.targets.length) visibleSections.push(sec);
          else sec.held = false;
        }
      }
      if (!visibleSections.length) {
        setUiMode("replay");
        return;
      }

      holding = true;
      setUiMode("skip");

      const vh = viewH();
      const vw = viewW();
      const originX = scrollX() + vw * 0.5;
      const originY = scrollY() + Math.min(vh * 0.35, 280);
      for (let idx = 0; idx < baseCursorCount; idx++) {
        const ang = (idx / baseCursorCount) * Math.PI * 2;
        const ag = spawnAgent(
          Math.min(Math.max(originX + Math.cos(ang) * vw * 0.45, scrollX() + 10), scrollX() + vw - 30),
          originY + Math.sin(ang) * vh * 0.35,
          false
        );
        flyTo(ag, originX + Math.cos(ang) * 46, originY + 18 + Math.sin(ang) * 26, 650);
      }

      setT(() => {
        holding = false;
        for (const sec of visibleSections) {
          sec.held = false;
          if (sec.done) finishSection(sec);
          else {
            sec.targets.forEach((t) => {
              if (t.el.getAttribute(X) === "fade") t.el.setAttribute(X, "hide");
            });
            enqueueSection(sec, true);
          }
        }
        if (!hasPending()) watchQueue();
      }, 380);
    };

    let prevScrollY = scrollY();
    let prevScrollTs = performance.now();
    const onScroll = () => {
      const sy = scrollY();
      const now = performance.now();
      const vel = Math.abs(sy - prevScrollY) / Math.max(1, now - prevScrollTs);
      const down = sy > prevScrollY;
      prevScrollY = sy;
      prevScrollTs = now;
      requestSync();
      if (booted && vel > 1.1 && activeAgents.length < capCursorCount && countPending() > activeAgents.length * 2) {
        spawnAgent(
          scrollX() + 40 + Math.random() * Math.max(80, viewW() - 80),
          sy + (down ? viewH() - 30 : 30),
          true,
          0
        );
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!e.pointerType || e.pointerType === "mouse") {
        mouseState = { x: e.clientX, y: e.clientY, t: performance.now() };
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.isTrusted) return;
      if (e.key === "Escape") {
        if (isBusy()) skipBuild();
        else {
          dismissedFollow = true;
          activeAgents.slice().forEach(despawnAgent);
        }
      }
    };

    win.addEventListener("scroll", onScroll, { passive: true });
    win.addEventListener("resize", requestSync, { passive: true });
    win.addEventListener("pointermove", onPointerMove, { passive: true });
    win.addEventListener("keydown", onKeyDown);

    const intervalId = win.setInterval(() => {
      if (!destroyed && !sections.every((s) => s.done)) requestSync();
    }, 400);

    // Boot opening sequence immediately!
    (async () => {
      scanSections();
      booted = true;

      const heroSections = sections.filter((s) => inView(s.el));
      for (const sec of heroSections) {
        sec.held = true;
        sec.queued = true;
        collectTargets(sec, "fade");
        sec.targets.forEach((t) => t.el.setAttribute(X, "hide"));
        if (!sec.targets.length) sec.held = false;
      }

      if (!heroSections.some((s) => s.held)) {
        requestSync();
        setUiMode("replay");
        return;
      }

      holding = true;
      setUiMode("skip");

      const firstLink = doc.querySelector("nav a, header a");
      const navAnchor = firstLink
        ? absRect(firstLink)
        : { x: scrollX() + 40, y: scrollY() + 24, w: 120, h: 24 };
      const cx = navAnchor.x + navAnchor.w / 2;
      const cy = navAnchor.y + navAnchor.h + 6;
      const vh = viewH();
      const vw = viewW();

      for (let idx = 0; idx < baseCursorCount; idx++) {
        const ang = (idx / baseCursorCount) * Math.PI * 2;
        const ag = spawnAgent(
          Math.min(Math.max(cx + Math.cos(ang) * vw * 0.5, scrollX()), scrollX() + vw - 20),
          cy + Math.sin(ang) * vh * 0.5,
          false
        );
        flyTo(ag, cx + Math.cos(ang) * 46, cy + 18 + Math.sin(ang) * 26, 650);
      }

      await new Promise<void>((r) => setT(r, 760));
      if (!destroyed && holding) {
        holding = false;
        for (const sec of heroSections) {
          sec.held = false;
          if (sec.done) finishSection(sec);
          else enqueueSection(sec, true);
        }
        if (!hasPending()) watchQueue();
        requestSync();
      }
    })();

    return () => {
      destroyed = true;
      runGen++;
      timers.forEach((id) => win.clearTimeout(id));
      timers.clear();
      win.clearInterval(intervalId);
      ro?.disconnect();
      win.removeEventListener("scroll", onScroll);
      win.removeEventListener("resize", requestSync);
      win.removeEventListener("pointermove", onPointerMove);
      win.removeEventListener("keydown", onKeyDown);
      doc.querySelectorAll(`[${X}]`).forEach((el) => {
        (el as HTMLElement).style.clipPath = origClipPaths.get(el) || "";
        el.removeAttribute(X);
      });
      doc.querySelectorAll("[data-swb-layer], [data-swb-ui]").forEach((el) => el.remove());
    };
  }, [cursors, maxCursors, names, colors, labelText, handleColor, buttonFill, speed, guides, followMouse, skipLabel, replayLabel]);

  return null;
}
