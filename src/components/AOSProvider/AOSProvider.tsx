"use client";

import { useEffect } from "react";

export default function AOSProvider() {
  useEffect(() => {
    let isMounted = true;

    // Load AOS only when the visitor allows motion.
    async function initializeAOS() {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Leave animated elements visible without downloading AOS.
      if (prefersReducedMotion) return;

      const { default: AOS } = await import("aos");

      if (!isMounted) return;

      AOS.init({
        duration: 400,
        easing: "ease-out-cubic",
        // Replay AOS reveals when section headers leave and re-enter view.
        once: false,
        mirror: true,
        offset: 80,
        disable: false,
      });

      // Mark the document once AOS has been initialized.
      document.documentElement.classList.add("aos-ready");
    }

    void initializeAOS();

    // Prevent AOS from updating the document after this provider unmounts.
    return () => {
      isMounted = false;
    };
  }, []);

  // Animate visible controls without changing server-rendered HTML attributes.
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

    // Track active animations and currently observed controls for cleanup.
    const activeAnimations = new Map<HTMLElement, Animation>();
    const observedControls = new Set<HTMLElement>();
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    // Start the bounce and shake loop while a control is visible.
    const startAnimation = (control: HTMLElement) => {
      if (
        motionPreference.matches ||
        activeAnimations.has(control) ||
        typeof control.animate !== "function"
      ) {
        return;
      }

      const animation = control.animate(
        [
          { translate: "0 0", offset: 0 },
          { translate: "0 0", offset: 0.82 },
          { translate: "0 -2px", offset: 0.85 },
          { translate: "-1px -4px", offset: 0.88 },
          { translate: "1px -2px", offset: 0.91 },
          { translate: "-1px -1px", offset: 0.94 },
          { translate: "1px 0", offset: 0.97 },
          { translate: "0 0", offset: 1 },
        ],
        {
          duration: 3600,
          iterations: Infinity,
          easing: "ease-in-out",
        },
      );

      activeAnimations.set(control, animation);
    };

    // Stop the motion loop when a control leaves view or motion is reduced.
    const stopAnimation = (control: HTMLElement) => {
      activeAnimations.get(control)?.cancel();
      activeAnimations.delete(control);
    };

    // Start or stop each control's animation as its visibility changes.
    const buttonObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const control = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            startAnimation(control);
          } else {
            stopAnimation(control);
          }
        });
      },
      { threshold: 0.15 },
    );

    // Observe matching controls in an added element and its descendants.
    const observeControls = (root: HTMLElement) => {
      if (root.matches(selector) && !observedControls.has(root)) {
        observedControls.add(root);
        buttonObserver.observe(root);
      }

      root.querySelectorAll<HTMLElement>(selector).forEach((control) => {
        if (observedControls.has(control)) return;

        observedControls.add(control);
        buttonObserver.observe(control);
      });
    };

    // Begin observing controls already present in the page.
    observeControls(document.body);

    // Observe controls inserted later, such as filtered project cards.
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

    // Respect motion preference changes without leaving visible controls paused.
    const handleMotionPreferenceChange = () => {
      observedControls.forEach((control) => {
        if (motionPreference.matches) {
          stopAnimation(control);
          return;
        }

        const bounds = control.getBoundingClientRect();
        const isVisible =
          bounds.bottom > 0 &&
          bounds.right > 0 &&
          bounds.top < window.innerHeight &&
          bounds.left < window.innerWidth;

        if (isVisible) {
          startAnimation(control);
        }
      });
    };

    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    // Stop animations and release observers when the provider unmounts.
    return () => {
      pageObserver.disconnect();
      buttonObserver.disconnect();
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      activeAnimations.forEach((animation) => animation.cancel());
      activeAnimations.clear();
      observedControls.clear();
    };
  }, []);

  return null;
}
