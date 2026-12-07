"use client";

import { useEffect, useState } from "react";
import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./WebsiteGuide.module.css";

// Describe each guide tip and the section it explains.
type GuideStep = {
  selector: string;
  title: string;
  description: string;
};

// Keep the guide focused on the main sections available across the site.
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

// Store the highlighted target's position for the spotlight and tip.
type GuidePosition = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

// Add a floating guide button and contextual spotlight tips.
export default function WebsiteGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [steps, setSteps] = useState<GuideStep[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [position, setPosition] = useState<GuidePosition | null>(null);

  // Read the current step without changing server-rendered markup.
  const currentStep = steps[stepIndex];

  // Lock page scrolling and position the spotlight on the current section.
  useEffect(() => {
    if (!isOpen || !currentStep) return;

    const target = document.querySelector<HTMLElement>(currentStep.selector);
    if (!target) return;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Keep the active tip in view while preventing background scrolling.
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Bring the highlighted section into view before measuring its position.
    target.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "center",
    });

    // Measure the target after the browser has applied the scroll position.
    const frameId = window.requestAnimationFrame(() => {
      const bounds = target.getBoundingClientRect();
      const padding = 8;

      setPosition({
        top: Math.max(8, bounds.top - padding),
        right: Math.min(window.innerWidth - 8, bounds.right + padding),
        bottom: Math.min(window.innerHeight - 8, bounds.bottom + padding),
        left: Math.max(8, bounds.left - padding),
      });
    });

    // Reposition the spotlight when the viewport changes.
    const updatePosition = () => {
      const bounds = target.getBoundingClientRect();
      const padding = 8;

      setPosition({
        top: Math.max(8, bounds.top - padding),
        right: Math.min(window.innerWidth - 8, bounds.right + padding),
        bottom: Math.min(window.innerHeight - 8, bounds.bottom + padding),
        left: Math.max(8, bounds.left - padding),
      });
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, { passive: true });

    // Restore scrolling and remove listeners when the tip closes or changes.
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [currentStep, isOpen]);

  // Let visitors close the guide with Escape.
  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  // Start a tour using only sections available on the current page.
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

  // Close the guide and clear the current highlight.
  const closeGuide = () => {
    setIsOpen(false);
    setPosition(null);
  };

  // Move backward while keeping the guide open.
  const showPreviousStep = () => {
    setPosition(null);
    setStepIndex((index) => Math.max(0, index - 1));
  };

  // Move forward or close the guide after its final tip.
  const showNextStep = () => {
    if (stepIndex === steps.length - 1) {
      closeGuide();
      return;
    }

    setPosition(null);
    setStepIndex((index) => Math.min(steps.length - 1, index + 1));
  };

  // Keep the tooltip inside the viewport on narrow and wide screens.
  const tooltipStyle = position
    ? {
        left: `${Math.min(
          Math.max(16, position.left),
          window.innerWidth - 376,
        )}px`,
        top: `${
          position.bottom + 220 < window.innerHeight
            ? position.bottom + 16
            : Math.max(16, position.top - 220)
        }px`,
      }
    : undefined;

  return (
    <>
      {/* Offer access to the guide without changing the main navigation. */}
      <button
        className={styles["website-guide__trigger"]}
        type="button"
        aria-label="Open the website guide"
        onClick={startGuide}
      >
        <FontAwesomeIcon icon={faCircleQuestion} aria-hidden="true" />
      </button>

      {/* Show the blurred backdrop, spotlight, and current guide tip. */}
      {isOpen && currentStep && position && (
        <div className={styles["website-guide"]}>
          {/* Block interaction outside the highlighted section. */}
          <div
            className={styles["website-guide__top"]}
            style={{
              height: `${position.top}px`,
            }}
          />
          <div
            className={styles["website-guide__bottom"]}
            style={{
              top: `${position.bottom}px`,
            }}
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

          {/* Prevent clicks from passing through the transparent spotlight. */}
          <div
            className={styles["website-guide__spotlight"]}
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.right - position.left}px`,
              height: `${position.bottom - position.top}px`,
            }}
          />

          {/* Explain the highlighted section and provide tour controls. */}
          <section
            className={styles["website-guide__tooltip"]}
            style={tooltipStyle}
            role="dialog"
            aria-modal="true"
            aria-labelledby="website-guide-title"
            aria-describedby="website-guide-description"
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
