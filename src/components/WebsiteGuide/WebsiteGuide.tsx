"use client";

import { useEffect, useRef, useState } from "react";
import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./WebsiteGuide.module.css";

// Describe one contextual tip and the page element it explains.
type GuideStep = {
  selector: string;
  title: string;
  description: string;
};

// Define tips for the main site sections that can appear on different routes.
const guideSteps: GuideStep[] = [
  {
    selector: "main#home > section:first-child",
    title: "Welcome",
    description:
      "Start here to see Emmanuel’s introduction, professional focus, and main actions.",
  },
  {
    selector: "#about",
    title: "About",
    description:
      "Explore the professional summary, background, experience, and education.",
  },
  {
    selector: "#skills",
    title: "Skills",
    description:
      "Review the tools and capabilities used across frontend development and design work.",
  },
  {
    selector: "#services",
    title: "Services",
    description:
      "See the services available for businesses, teams, and individual projects.",
  },
  {
    selector: "#projects",
    title: "Projects",
    description:
      "Browse selected work and open project details, live demos, or source repositories.",
  },
  {
    selector: "#why-work-with-me",
    title: "Why work with me",
    description:
      "Learn about the working principles and qualities brought to each collaboration.",
  },
  {
    selector: "#faq",
    title: "Frequently asked questions",
    description:
      "Find answers about services, collaboration, project requests, and next steps.",
  },
  {
    selector: "#contact",
    title: "Contact",
    description:
      "Use the contact form or the available contact links to start a conversation.",
  },
];

// Store measured spotlight and tooltip coordinates from the browser.
type GuidePosition = {
  top: number;
  right: number;
  bottom: number;
  left: number;
  tooltipTop: number;
  tooltipLeft: number;
};

// Add a floating guide button and an accessible contextual walkthrough.
export default function WebsiteGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [steps, setSteps] = useState<GuideStep[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [position, setPosition] = useState<GuidePosition | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  // Select the tip currently being displayed.
  const currentStep = steps[stepIndex];

  // Close the guide and return keyboard focus to its launcher.
  const closeGuide = () => {
    setIsOpen(false);
    setPosition(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  // Start with only tips whose target sections exist on this page.
  const startGuide = () => {
    const availableSteps = guideSteps.filter((step) =>
      document.querySelector(step.selector),
    );

    if (availableSteps.length === 0) return;

    setSteps(availableSteps);
    setStepIndex(0);
    setPosition(null);
    setIsOpen(true);
  };

  // Move backward while retaining the current walkthrough.
  const showPreviousStep = () => {
    setPosition(null);
    setStepIndex((index) => Math.max(0, index - 1));
  };

  // Move forward or close the walkthrough after its final tip.
  const showNextStep = () => {
    if (stepIndex === steps.length - 1) {
      closeGuide();
      return;
    }

    setPosition(null);
    setStepIndex((index) => Math.min(steps.length - 1, index + 1));
  };

  // Scroll to each target, lock page scrolling, and measure its spotlight.
  useEffect(() => {
    if (!isOpen || !currentStep) return;

    const target = document.querySelector<HTMLElement>(currentStep.selector);
    if (!target) return;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Bring the section into view before preventing visitor scrolling.
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });

    // Prevent the page behind the active tip from scrolling.
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Measure the target and place the tooltip where it fits in the viewport.
    const updatePosition = () => {
      const bounds = target.getBoundingClientRect();
      const padding = 8;
      const top = Math.max(8, bounds.top - padding);
      const right = Math.min(window.innerWidth - 8, bounds.right + padding);
      const bottom = Math.min(window.innerHeight - 8, bounds.bottom + padding);
      const left = Math.max(8, bounds.left - padding);
      const tooltipWidth = Math.min(360, window.innerWidth - 32);
      const tooltipHeight = 240;
      const tooltipLeft = Math.min(
        Math.max(16, left),
        window.innerWidth - tooltipWidth - 16,
      );
      const spaceBelow = window.innerHeight - bottom;

      setPosition({
        top,
        right,
        bottom,
        left,
        tooltipLeft,
        tooltipTop:
          spaceBelow > tooltipHeight
            ? bottom + 16
            : Math.max(16, top - tooltipHeight - 16),
      });
    };

    // Measure after the browser begins scrolling to the target.
    const frameId = window.requestAnimationFrame(updatePosition);

    // Keep the spotlight aligned as the viewport or scroll position changes.
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, { passive: true });

    // Restore prior scroll styles and release listeners when this tip ends.
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [currentStep, isOpen]);

  // Move focus into the dialog and trap it until the guide closes.
  useEffect(() => {
    if (!isOpen || !position) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const getFocusableElements = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ),
      );

    // Focus the dialog's first available control when it appears.
    getFocusableElements()[0]?.focus();

    // Keep keyboard navigation inside the active guide dialog.
    const handleDialogKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeGuide();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleDialogKeys);

    // Remove the keyboard listener when the dialog closes or changes steps.
    return () => document.removeEventListener("keydown", handleDialogKeys);
  }, [isOpen, position]);

  // Use measured coordinates only, keeping server rendering window-free.
  const tooltipStyle = position
    ? {
        left: `${position.tooltipLeft}px`,
        top: `${position.tooltipTop}px`,
      }
    : undefined;

  return (
    <>
      {/* Offer help without adding another item to the main navigation. */}
      <button
        ref={triggerRef}
        className={styles["website-guide__trigger"]}
        type="button"
        aria-label="Open the website guide"
        aria-hidden={isOpen}
        tabIndex={isOpen ? -1 : 0}
        style={{ visibility: isOpen ? "hidden" : "visible" }}
        onClick={startGuide}
      >
        <FontAwesomeIcon icon={faCircleQuestion} aria-hidden="true" />
      </button>

      {/* Show the blurred backdrop, target spotlight, and current tip. */}
      {isOpen && currentStep && position && (
        <div className={styles["website-guide"]}>
          {/* Block interaction in the areas surrounding the target section. */}
          <div
            className={styles["website-guide__top"]}
            style={{ height: `${position.top}px` }}
          />
          <div
            className={styles["website-guide__bottom"]}
            style={{ top: `${position.bottom}px` }}
          />
          <div
            className={styles["website-guide__left"]}
            style={{
              top: `${position.top}px`,
              width: `${position.left}px`,
              height: `${position.bottom - position.top}px`,
            }}
          />
          <div
            className={styles["website-guide__right"]}
            style={{
              top: `${position.top}px`,
              left: `${position.right}px`,
              height: `${position.bottom - position.top}px`,
            }}
          />

          {/* Outline the target and stop clicks reaching the underlying page. */}
          <div
            className={styles["website-guide__spotlight"]}
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.right - position.left}px`,
              height: `${position.bottom - position.top}px`,
            }}
          />

          {/* Explain the target and provide keyboard-accessible controls. */}
          <section
            ref={dialogRef}
            className={styles["website-guide__tooltip"]}
            style={tooltipStyle}
            role="dialog"
            aria-modal="true"
            aria-labelledby="website-guide-title"
            aria-describedby="website-guide-description"
            tabIndex={-1}
          >
            <div className={styles["website-guide__topline"]}>
              <span>
                Tip {stepIndex + 1} of {steps.length}
              </span>
              <button
                className={styles["website-guide__close"]}
                type="button"
                onClick={closeGuide}
                aria-label="Close website guide"
              >
                ×
              </button>
            </div>

            <h2 id="website-guide-title">{currentStep.title}</h2>
            <p id="website-guide-description">{currentStep.description}</p>

            <div className={styles["website-guide__actions"]}>
              <button
                type="button"
                onClick={showPreviousStep}
                disabled={stepIndex === 0}
              >
                Back
              </button>
              <button type="button" onClick={showNextStep}>
                {stepIndex === steps.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
