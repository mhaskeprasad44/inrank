"use client";

import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], summary, input[type="submit"], select, label[for]';

export default function RegistrationCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.body.classList.add("mr-has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let targetScale = 1;
    let currentScale = 1;
    let visible = false;
    let rafId = 0;

    const updateDOM = () => {
      const el = cursorRef.current;
      if (el) {
        el.style.opacity = visible ? "1" : "0";
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(
          3
        )})`;
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.45;
      currentY += (targetY - currentY) * 0.45;
      currentScale += (targetScale - currentScale) * 0.22;
      updateDOM();
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
      const target = e.target as HTMLElement | null;
      targetScale = target && target.closest(INTERACTIVE_SELECTOR) ? 1.85 : 1;
    };

    const onPointerLeave = () => {
      visible = false;
      targetScale = 1;
    };

    const onPointerDown = () => {
      const el = cursorRef.current;
      if (el) el.classList.add("mr-reg-cursor--active");
    };

    const onPointerUp = () => {
      const el = cursorRef.current;
      if (el) el.classList.remove("mr-reg-cursor--active");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("mr-has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="mr-reg-cursor" aria-hidden="true">
      <svg viewBox="0 0 28 28" width="28" height="28" fill="none">
        <g className="mr-reg-cursor-spin">
          <circle
            cx="14"
            cy="14"
            r="10.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="12 5 4 5"
            strokeLinecap="round"
          />
          <line x1="14" y1="1.5" x2="14" y2="5.5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="14" y1="22.5" x2="14" y2="26.5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="1.5" y1="14" x2="5.5" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="22.5" y1="14" x2="26.5" y2="14" stroke="currentColor" strokeWidth="1.5" />
        </g>
        <circle cx="14" cy="14" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
