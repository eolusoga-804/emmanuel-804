"use client";

import { useEffect, useRef } from "react";
import styles from "./PointerGlow.module.css";

// Track desktop pointer movement without making the whole background a client component.
export default function PointerGlow() {
  const pointerGlowRef = useRef<HTMLDivElement>(null);

  // Update the glow position only when a desktop pointer moves.
  useEffect(() => {
    const glow = pointerGlowRef.current;
    if (!glow) return;

    const viewport = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine)",
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    // Ignore touch input, narrow layouts, and reduced-motion preferences.
    const handlePointerMove = (event: PointerEvent) => {
      if (
        !viewport.matches ||
        reducedMotion.matches ||
        event.pointerType === "touch"
      ) {
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      // Schedule at most one visual update per browser frame.
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        glow.style.setProperty("--pointer-x", `${pointerX}px`);
        glow.style.setProperty("--pointer-y", `${pointerY}px`);
        glow.dataset.active = "true";
        frameId = 0;
      });
    };

    // Hide the glow when the pointer leaves the browser window.
    const handlePointerLeave = () => {
      glow.dataset.active = "false";
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);

    // Remove listeners and any pending frame when this component unmounts.
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Keep the glow hidden until an eligible pointer movement occurs.
  return (
    <div
      ref={pointerGlowRef}
      className={styles["pointer-glow"]}
      data-active="false"
    />
  );
}
