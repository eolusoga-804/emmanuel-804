"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Statistics.module.css";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

// Subscribe to changes in the visitor's reduced-motion preference.
function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

// Read the current reduced-motion preference in the browser.
function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

// Use the same initial motion preference during server rendering and hydration.
function getServerReducedMotionSnapshot() {
  return false;
}

type StatisticCounterProps = {
  value: number;
  locale: string;
  reduceMotion: boolean;
};

// Animate one statistic after its card becomes visible.
function StatisticCounter({
  value,
  locale,
  reduceMotion,
}: StatisticCounterProps) {
  const counterRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const counter = counterRef.current;
    if (!counter) return;

    const durationMs = 1100;
    let animationFrame = 0;
    let startTime: number | null = null;

    // Ease the number upward over a short duration.
    const animate = (timestamp: number) => {
      startTime ??= timestamp;

      const progress = Math.min((timestamp - startTime) / durationMs, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(value * easedProgress));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    // Start the animation only when this statistic is close to view.
    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;

          observer.disconnect();
          animationFrame = window.requestAnimationFrame(animate);
        },
        { threshold: 0.35 },
      );

      observer.observe(counter);

      return () => {
        observer.disconnect();
        if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
        }
      };
    }

    // Finish asynchronously if the browser lacks IntersectionObserver.
    animationFrame = window.requestAnimationFrame(() => {
      setCount(value);
    });

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [reduceMotion, value]);

  // Display the actual value without motion when the visitor requests it.
  const displayedValue = reduceMotion ? value : count;
  const formattedValue = new Intl.NumberFormat(locale).format(displayedValue);

  return (
    <strong className={styles["statistics__value"]} ref={counterRef}>
      {formattedValue}
    </strong>
  );
}

export default function Statistics() {
  const statistics = portfolioContent.statistics;
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  // Keep the page free of placeholder or invented figures.
  if (statistics.length === 0) return null;

  return (
    <section
      className={styles.statistics}
      id="statistics"
      data-section-spacing="standard"
      aria-labelledby="statistics-title"
    >
      <div className={styles["statistics__content"]}>
        {/* Introduce the section with the shared zoom-in heading treatment. */}
        <header
          className={styles["statistics__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["statistics__eyebrow"]}>
            {portfolioContent.statisticsSection.eyebrow}
          </p>
          <h2 className={styles["statistics__title"]} id="statistics-title">
            {portfolioContent.statisticsSection.title}
          </h2>
        </header>

        {/* Render both fixed profile facts and the live project total. */}
        <ul className={styles["statistics__grid"]}>
          {statistics.map((statistic, index) => {
            const value =
              statistic.source === "projects"
                ? portfolioContent.projects.length
                : statistic.value;

            return (
              // {/* Reveal Statistics cards with a 500 ms stagger as they enter view. */}
              <li
                className={styles["statistics__card"]}
                key={statistic.label}
                data-aos="fade-up"
                data-aos-delay={index * 500}
                suppressHydrationWarning
              >
                <StatisticCounter
                  value={value}
                  locale={portfolioContent.statisticsSection.numberLocale}
                  reduceMotion={prefersReducedMotion}
                />
                <h3 className={styles["statistics__label"]}>
                  {statistic.label}
                </h3>
                <p className={styles["statistics__context"]}>
                  {statistic.context}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
