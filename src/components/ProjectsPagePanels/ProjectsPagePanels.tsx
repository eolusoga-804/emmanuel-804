import Link from "next/link";
import {
  faArrowRight,
  faFileArrowDown,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { portfolioContent } from "@/content/portfolio";
import styles from "./ProjectsPagePanels.module.css";

export default function ProjectsPagePanels() {
  const panels = portfolioContent.projectsPagePanels;

  // Place the contact invitation and resume option before the site footer.
  return (
    <div className={styles["projects-outro"]}>
      {/* Give visitors a direct route to discuss a possible project. */}
      <section
        className={`${styles["projects-outro__panel"]} ${styles["projects-outro__panel--contact"]}`}
        aria-labelledby="projects-outro-contact-title"
      >
        <header
          className={styles["projects-outro__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["projects-outro__eyebrow"]}>
            {panels.contactEyebrow}
          </p>
          <h2
            className={styles["projects-outro__title"]}
            id="projects-outro-contact-title"
          >
            {panels.contactTitle}
          </h2>
          <p className={styles["projects-outro__message"]}>
            {panels.contactMessage}
          </p>
        </header>

        {/* Open the site's contact page for a project conversation. */}
        <Link
          className={styles["projects-outro__action"]}
          href={panels.contactActionHref}
        >
          <span>{panels.contactActionLabel}</span>
          <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </Link>
      </section>

      {/* Offer the resume as a second way to learn more about Emmanuel's background. */}
      <section
        className={`${styles["projects-outro__panel"]} ${styles["projects-outro__panel--resume"]}`}
        aria-labelledby="projects-outro-resume-title"
      >
        <header
          className={styles["projects-outro__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["projects-outro__eyebrow"]}>
            {panels.resumeEyebrow}
          </p>
          <h2
            className={styles["projects-outro__title"]}
            id="projects-outro-resume-title"
          >
            {panels.resumeTitle}
          </h2>
          <p className={styles["projects-outro__message"]}>
            {panels.resumeMessage}
          </p>
        </header>

        {/* Open the configured resume PDF in a separate browser tab. */}
        <a
          className={styles["projects-outro__action"]}
          href={portfolioContent.resumePath}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{panels.resumeActionLabel}</span>
          <FontAwesomeIcon icon={faFileArrowDown} aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
