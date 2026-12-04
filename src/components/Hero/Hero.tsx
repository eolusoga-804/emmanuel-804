"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Hero.module.css";

const motionPreferenceQuery = "(prefers-reduced-motion: reduce)";

// Subscribe to changes in the visitor's reduced-motion setting.
function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(motionPreferenceQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

// Read the browser's reduced-motion setting after hydration.
function getMotionPreferenceSnapshot() {
  return window.matchMedia(motionPreferenceQuery).matches;
}

// Use the animated version for the server snapshot to keep hydration consistent.
function getServerMotionPreferenceSnapshot() {
  return false;
}

export default function Hero() {
  const titles = portfolioContent.identity.titles;
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreferenceSnapshot,
  );
  const [titleIndex, setTitleIndex] = useState(0);
  const [visibleCharacters, setVisibleCharacters] = useState(titles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const resumeDialogRef = useRef<HTMLDialogElement>(null);

  // Keep the resume PDF unloaded until the visitor opens its preview.
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);

  // Animate the title only when the visitor allows motion.
  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentTitle = titles[titleIndex];
    const isTitleComplete = visibleCharacters === currentTitle.length;
    const { typingDelays } = portfolioContent.hero;

    // Pause briefly after deleting a title before moving to the next one.
    const delay =
      isDeleting && visibleCharacters === 0
        ? typingDelays.typeCharacterMs
        : isDeleting
          ? typingDelays.deleteCharacterMs
          : isTitleComplete
            ? typingDelays.completedTitleMs
            : typingDelays.typeCharacterMs;

    const timeoutId = window.setTimeout(() => {
      if (isDeleting && visibleCharacters === 0) {
        setIsDeleting(false);
        setTitleIndex((currentIndex) => (currentIndex + 1) % titles.length);
      } else if (isTitleComplete && !isDeleting) {
        setIsDeleting(true);
      } else {
        setVisibleCharacters((count) => count + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [isDeleting, prefersReducedMotion, titleIndex, titles, visibleCharacters]);

  // Keep a complete, steady title for reduced-motion visitors.
  const visibleTitle = prefersReducedMotion
    ? titles[0]
    : titles[titleIndex].slice(0, visibleCharacters);

  // Open the dialog and load the PDF only after the visitor requests it.
  function openResumePreview() {
    setIsResumePreviewOpen(true);
    resumeDialogRef.current?.showModal();
  }

  return (
    <section
      className={styles.hero}
      data-section-spacing="hero"
      aria-labelledby="hero-title"
    >
      <div className={styles["hero__content"]}>
        {/* Animate the Hero introduction with the shared zoom-in treatment. */}
        <header data-aos="zoom-in" suppressHydrationWarning>
          <p className={styles["hero__eyebrow"]}>
            <span
              className={styles["hero__availability-dot"]}
              aria-hidden="true"
            />
            {portfolioContent.hero.availabilityPrefix}{" "}
            {portfolioContent.identity.availability.join(" \u00B7 ")}
          </p>

          <h1 className={styles["hero__title"]} id="hero-title">
            {portfolioContent.identity.fullName}
          </h1>

          <p className={styles["hero__role"]}>
            <span className={styles["hero__role-label"]}>
              {portfolioContent.hero.roleLead}
            </span>
            <span aria-label={portfolioContent.identity.primaryTitle}>
              <span aria-hidden="true">{visibleTitle}</span>
              {!prefersReducedMotion && (
                <span className={styles["hero__caret"]} aria-hidden="true">
                  |
                </span>
              )}
            </span>
          </p>

          <p className={styles["hero__summary"]}>
            {portfolioContent.heroSummary}
          </p>
        </header>

        <div className={styles["hero__actions"]}>
          <a className={styles["hero__button--primary"]} href="#contact">
            {portfolioContent.hero.contactAction}
          </a>

          <div className={styles["hero__cv-action"]}>
            <button
              className={styles["hero__button--secondary"]}
              type="button"
              onClick={openResumePreview}
            >
              {portfolioContent.hero.resumePreviewAction}
            </button>
          </div>

          <a className={styles["hero__button--secondary"]} href="#projects">
            {portfolioContent.hero.projectsAction}
          </a>
        </div>

        {/* Unload the PDF when the preview dialog closes. */}
        <dialog
          ref={resumeDialogRef}
          className={styles["hero__cv-dialog"]}
          aria-labelledby="hero-cv-title"
          onClose={() => setIsResumePreviewOpen(false)}
        >
          <header className={styles["hero__cv-header"]}>
            <div>
              <p className={styles["hero__cv-label"]}>
                {portfolioContent.hero.cvLabel}
              </p>
              <h2 className={styles["hero__cv-title"]} id="hero-cv-title">
                {portfolioContent.identity.fullName}
              </h2>
            </div>

            <div className={styles["hero__cv-controls"]}>
              <a
                className={styles["hero__button--secondary"]}
                href={portfolioContent.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                {portfolioContent.hero.openResumeLabel}
              </a>

              <a
                className={styles["hero__button--secondary"]}
                href={portfolioContent.resumePath}
                download
              >
                {portfolioContent.hero.downloadResumeLabel}
              </a>

              <button
                className={styles["hero__button--secondary"]}
                type="button"
                aria-label={portfolioContent.hero.closeResumeLabel}
                onClick={() => resumeDialogRef.current?.close()}
              >
                {portfolioContent.hero.closeResumeLabel}
              </button>
            </div>
          </header>

          {/* Mount the resume viewer only while the preview dialog is open. */}
          {isResumePreviewOpen && (
            <iframe
              className={styles["hero__cv-frame"]}
              title={`${portfolioContent.hero.cvFrameTitlePrefix} ${portfolioContent.identity.fullName}`}
              src={portfolioContent.resumePath}
              loading="lazy"
            />
          )}
        </dialog>
      </div>
    </section>
  );
}
