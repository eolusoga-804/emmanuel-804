"use client";

import { useEffect } from "react";

export default function AOSProvider() {
  useEffect(() => {
    let isMounted = true;

    async function initializeAOS() {
      const { default: AOS } = await import("aos");

      if (!isMounted) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      AOS.init({
        duration: 400,
        easing: "ease-out-cubic",
        // Replay AOS reveals when section headers leave and re-enter the viewport.
        once: false,
        mirror: true,
        offset: 80,
        disable: prefersReducedMotion,
      });

      document.documentElement.classList.add("aos-ready");
    }

    void initializeAOS();

    return () => {
      isMounted = false;
    };
  }, []);

  // Animate buttons while visible and include controls added by later renders.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const selector = [
      "button:not(:disabled)",
      '[role="button"]',
      'a[class*="button"]',
      'a[class*="action"]',
      'a[class*="portfolio-link"]',
      'a[class*="icon-link"]',
    ].join(", ");

    // Add or remove the motion class as each control enters or leaves view.
    const buttonObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const control = entry.target as HTMLElement;
          control.classList.toggle(
            "button-motion-in-view",
            entry.isIntersecting,
          );
        });
      },
      { threshold: 0.15 },
    );

    // Observe matching controls in a new element and all of its descendants.
    const observeControls = (root: HTMLElement) => {
      if (root.matches(selector)) {
        buttonObserver.observe(root);
      }

      root
        .querySelectorAll<HTMLElement>(selector)
        .forEach((control) => buttonObserver.observe(control));
    };

    // Start observing the existing page controls.
    observeControls(document.body);

    // Catch controls added later, such as after filtering project cards.
    const pageObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            observeControls(node);
          }
        });
      });
    });

    pageObserver.observe(document.body, { childList: true, subtree: true });

    // Release both observers when the provider unmounts.
    return () => {
      pageObserver.disconnect();
      buttonObserver.disconnect();
    };
  }, []);

  return null;
}
