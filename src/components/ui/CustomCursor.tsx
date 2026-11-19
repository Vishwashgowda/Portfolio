"use client";
import { useEffect, useRef } from "react";

/**
 * Minimal dot + ring cursor.
 * - lerped ring via requestAnimationFrame, dot tracks the pointer exactly
 * - states are driven by data-cursor="view" and generic interactive elements
 * - never mounts on touch-only devices or when reduced motion is requested
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    root.classList.add("cursor-ready");

    const dot = dotRef.current;
    const ring = ringRef.current;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let ringX = pointerX;
    let ringY = pointerY;
    let pressed = false;
    let frame = 0;

    const setVisible = (visible: boolean) => {
      dot?.classList.toggle("is-hidden", !visible);
      ring?.classList.toggle("is-hidden", !visible);
    };

    const onMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      setVisible(true);

      if (dot) {
        dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      }

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        '[data-cursor], a, button, [role="button"], input, textarea, select'
      );

      let mode = "default";
      if (interactive) {
        if (interactive.dataset.cursor === "view") mode = "view";
        else if (["INPUT", "TEXTAREA"].includes(interactive.tagName)) mode = "text";
        else mode = "link";
      }
      ring?.setAttribute("data-mode", mode);
    };

    const animate = () => {
      ringX += (pointerX - ringX) * 0.2;
      ringY += (pointerY - ringY) * 0.2;
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${pressed ? 0.84 : 1})`;
      }
      frame = requestAnimationFrame(animate);
    };

    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      root.classList.remove("cursor-ready");
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-layer pointer-events-none fixed inset-0 z-[100]">
      <div ref={ringRef} className="cursor-ring is-hidden" data-mode="default">
        <span className="cursor-label">View</span>
      </div>
      <div ref={dotRef} className="cursor-dot is-hidden" />
    </div>
  );
}
