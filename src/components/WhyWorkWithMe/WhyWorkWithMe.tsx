"use client";

import { useState, useSyncExternalStore } from "react";
import { portfolioContent } from "@/content/portfolio";
import styles from "./WhyWorkWithMe.module.css";

const tabletLayoutQuery = "(min-width: 768px)";

// Subscribe to screen-size changes so cards expand automatically on tablets.
function subscribeToTabletLayout(onChange: () => void) {
  const mediaQuery = window.matchMedia(tabletLayoutQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

// Read the tablet breakpoint after hydration.
function getTabletLayoutSnapshot() {
  return window.matchMedia(tabletLayoutQuery).matches;
}

// Use the mobile layout during server rendering to keep hydration consistent.
function getServerTabletLayoutSnapshot() {
  return false;
}

export default function WhyWorkWithMe() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const isTabletLayout = useSyncExternalStore(
    subscribeToTabletLayout,
    getTabletLayoutSnapshot,
    getServerTabletLayoutSnapshot,
  );

  // Let mobile visitors open one strength at a time; tablet cards stay open.
  const handleToggle = (index: number) => {
    if (isTabletLayout) return;
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section
      className={styles["why-work"]}
      id="why-work-with-me"
      data-section-spacing="standard"
      aria-labelledby="why-work-title"
    >
      <div className={styles["why-work__content"]}>
        {/* Introduce the section with the shared zoom-in heading treatment. */}
        <header
          className={styles["why-work__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["why-work__eyebrow"]}>
            {portfolioContent.whyWorkSection.eyebrow}
          </p>
          <h2 className={styles["why-work__title"]} id="why-work-title">
            {portfolioContent.whyWorkSection.title}
          </h2>
          <p className={styles["why-work__intro"]}>
            {portfolioContent.whyWorkSection.intro}
          </p>
        </header>

        {/* Keep all strengths in a responsive grid with one mobile item open. */}
        <div className={styles["why-work__grid"]}>
          {portfolioContent.strengths.map((strength, index) => {
            const isExpanded = isTabletLayout || activeIndex === index;

            return (
              // {/* Reveal each strength card with a 500 ms stagger as it enters view. */}
              <details
                className={styles["why-work__card"]}
                key={strength.title}
                open={isExpanded}
                data-aos="fade-up"
                data-aos-delay={index * 500}
                suppressHydrationWarning
              >
                {/* Use a native summary so the accordion works with keyboard input. */}
                <summary
                  className={styles["why-work__summary"]}
                  aria-expanded={isExpanded}
                  onClick={(event) => {
                    event.preventDefault();
                    handleToggle(index);
                  }}
                >
                  <span
                    className={styles["why-work__number"]}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(
                      portfolioContent.whyWorkSection.numberDigits,
                      "0",
                    )}
                  </span>

                  <span className={styles["why-work__card-title"]}>
                    {strength.title}
                  </span>

                  <span
                    className={styles["why-work__toggle"]}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>

                {/* Reveal each strength description with a dropdown animation. */}
                <div className={styles["why-work__description-shell"]}>
                  <div className={styles["why-work__description-inner"]}>
                    <p className={styles["why-work__description"]}>
                      {strength.description}
                    </p>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
