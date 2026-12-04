"use client";

import { useState } from "react";
import Image from "next/image";
import { portfolioContent } from "@/content/portfolio";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import styles from "./About.module.css";

// Select work records for the About carousel from the canonical timeline.
const experienceEntries = portfolioContent.careerTimeline.filter(
  (entry) => entry.category === "experience",
);

// Select education records for the About carousel from the same timeline.
const educationEntries = portfolioContent.careerTimeline.filter(
  (entry) => entry.category === "education",
);

// Format selected records consistently for the carousel slide body.
const formatTimelineEntries = (
  entries: typeof portfolioContent.careerTimeline,
) =>
  entries
    .map(
      ({ period, title, organization, description }) =>
        `${title}\n${organization} | ${period}\n${description}`,
    )
    .join("\n\n");

// Build the carousel from centralized portfolio content.
const slides = [
  ...portfolioContent.aboutSlides,
  {
    title: portfolioContent.aboutSection.experienceSlideTitle,
    body: formatTimelineEntries(experienceEntries),
  },
  {
    title: portfolioContent.aboutSection.educationSlideTitle,
    body: formatTimelineEntries(educationEntries),
  },
  {
    title: `${portfolioContent.aboutSection.certificatesLanguagesSlideTitle}`,
    body: [
      // Format certificate entries with an explicit Unicode bullet.
      ...portfolioContent.certificates.map(
        (certificate) => `\u2022 ${certificate}`,
      ),
      // Separate language names with an explicit Unicode middle dot.
      `${portfolioContent.aboutSection.languageListPrefix} ${portfolioContent.languages.join(" \u00B7 ")}`,
    ].join("\n"),
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  const showPreviousSlide = () => {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section
      className={styles.about}
      id="about"
      data-section-spacing="about"
      aria-labelledby="about-title"
    >
      <div className={styles["about__layout"]}>
        <figure className={styles["about__portrait"]}>
          <div className={styles["about__portrait-frame"]}>
            <Image
              className={styles["about__portrait-image"]}
              src="/images/professional-headshot.webp"
              alt={`Professional headshot of ${portfolioContent.identity.fullName}`}
              fill
              sizes="(max-width: 760px) 80vw, 340px"
            />
          </div>

          <figcaption
            className={styles["about__caption"]}
            data-aos="zoom-in"
            suppressHydrationWarning
          >
            <strong>{portfolioContent.identity.fullName}</strong>
            <span>{portfolioContent.identity.location}</span>
          </figcaption>
        </figure>

        <div className={styles["about__content"]}>
          {/* Animate the About section heading with the shared zoom-in treatment. */}
          <header data-aos="zoom-in" suppressHydrationWarning>
            <p className={styles["about__eyebrow"]}>
              {portfolioContent.aboutSection.eyebrow}
            </p>
            <h2 className={styles["about__title"]} id="about-title">
              {portfolioContent.aboutSection.title}
            </h2>
          </header>

          <div
            className={styles["about__carousel"]}
            role="region"
            aria-roledescription="carousel"
            aria-label={portfolioContent.aboutSection.carouselLabel}
          >
            {/* Remount the active slide so its entrance transition plays after each selection. */}
            <article
              key={activeIndex}
              className={styles["about__slide"]}
              role="group"
              aria-roledescription="slide"
              aria-label={`${portfolioContent.aboutSection.slidePositionLabel
                .replace("{current}", String(activeIndex + 1))
                .replace("{total}", String(slides.length))
                .replace("{title}", activeSlide.title)}`}
              aria-live="polite"
            >
              <span className={styles["about__slide-count"]}>
                {/* Format both counter values from the About configuration. */}
                {String(activeIndex + 1).padStart(
                  portfolioContent.aboutSection.slideCounterDigits,
                  "0",
                )}{" "}
                /{" "}
                {String(slides.length).padStart(
                  portfolioContent.aboutSection.slideCounterDigits,
                  "0",
                )}
              </span>

              <h3 className={styles["about__slide-title"]}>
                {activeSlide.title}
              </h3>
              <p className={styles["about__slide-body"]}>{activeSlide.body}</p>
            </article>

            <div className={styles["about__carousel-controls"]}>
              <button
                className={styles["about__arrow"]}
                type="button"
                aria-label={portfolioContent.aboutSection.previousSlideLabel}
                onClick={showPreviousSlide}
              >
                <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
              </button>

              <div
                className={styles["about__indicators"]}
                role="group"
                aria-label={portfolioContent.aboutSection.indicatorGroupLabel}
              >
                {slides.map((slide, index) => (
                  <button
                    key={slide.title}
                    className={`${styles["about__indicator"]} ${
                      index === activeIndex
                        ? styles["about__indicator--active"]
                        : ""
                    }`}
                    type="button"
                    aria-label={portfolioContent.aboutSection.indicatorLabel.replace(
                      "{title}",
                      slide.title,
                    )}
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>

              <button
                className={styles["about__arrow"]}
                type="button"
                aria-label={portfolioContent.aboutSection.nextSlideLabel}
                onClick={showNextSlide}
              >
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
