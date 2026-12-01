"use client";

import { useState, type FocusEvent, type PointerEvent } from "react";
import { portfolioContent } from "@/content/portfolio";
import styles from "./WhyWorkWithMe.module.css";

export default function WhyWorkWithMe() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Open a card when a mouse pointer hovers over it.
  const handlePointerEnter = (
    index: number,
    event: PointerEvent<HTMLDetailsElement>,
  ) => {
    if (event.pointerType === "mouse") {
      setActiveIndex(index);
    }
  };

  // Close a hovered card when the mouse leaves unless keyboard focus remains.
  const handlePointerLeave = (
    index: number,
    event: PointerEvent<HTMLDetailsElement>,
  ) => {
    if (
      event.pointerType === "mouse" &&
      !event.currentTarget.contains(document.activeElement)
    ) {
      setActiveIndex((currentIndex) =>
        currentIndex === index ? null : currentIndex,
      );
    }
  };

  // Keep the focused card open for keyboard users.
  const handleFocus = (index: number) => {
    setActiveIndex(index);
  };

  // Close the focused card after focus moves outside it.
  const handleBlur = (index: number, event: FocusEvent<HTMLDetailsElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setActiveIndex((currentIndex) =>
        currentIndex === index ? null : currentIndex,
      );
    }
  };

  // Toggle the selected card for touch, mouse click, and keyboard activation.
  const handleToggle = (index: number) => {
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

        <div className={styles["why-work__grid"]}>
          {portfolioContent.strengths.map((strength, index) => {
            const isActive = activeIndex === index;

            return (
              <details
                className={styles["why-work__card"]}
                key={strength.title}
                open={isActive}
                onPointerEnter={(event) => handlePointerEnter(index, event)}
                onPointerLeave={(event) => handlePointerLeave(index, event)}
                onFocus={() => handleFocus(index)}
                onBlur={(event) => handleBlur(index, event)}
              >
                <div className={styles["why-work__flip-inner"]}>
                  <summary
                    className={`${styles["why-work__face"]} ${styles["why-work__front"]}`}
                    aria-expanded={isActive}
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

                  <div
                    className={`${styles["why-work__face"]} ${styles["why-work__back"]}`}
                  >
                    <span className={styles["why-work__back-title"]}>
                      {strength.title}
                    </span>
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
