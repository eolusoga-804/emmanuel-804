import styles from "./NotFoundPage.module.css";
import { portfolioContent } from "@/content/portfolio";

export default function NotFoundPage() {
  return (
    <main className={styles["not-found"]}>
      {/* Keep the large 404 watermark behind the readable message panel. */}
      <span className={styles["not-found__watermark"]} aria-hidden="true">
        {portfolioContent.notFoundPage.watermark}
      </span>

      <section
        className={styles["not-found__panel"]}
        aria-labelledby="not-found-title"
      >
        {/* Identify the missing route and explain how to continue. */}
        <p className={styles["not-found__eyebrow"]}>
          {/* Render the decorative spark with an explicit Unicode escape. */}
          <span aria-hidden="true">{"\u2733"}</span>{" "}
          {portfolioContent.notFoundPage.eyebrow}
        </p>

        <p className={styles["not-found__code"]}>
          {portfolioContent.notFoundPage.codeLabel}
        </p>

        <h1 className={styles["not-found__title"]} id="not-found-title">
          {portfolioContent.notFoundPage.title}
        </h1>

        <p className={styles["not-found__message"]}>
          {portfolioContent.notFoundPage.message}
        </p>

        {/* Use full document links so global 404 navigation renders its destination. */}
        <nav
          className={styles["not-found__actions"]}
          aria-label={portfolioContent.notFoundPage.navigationLabel}
        >
          <a
            className={styles["not-found__button-primary"]}
            href={portfolioContent.notFoundPage.homeHref}
          >
            {portfolioContent.notFoundPage.homeLabel}
          </a>
          <a
            className={styles["not-found__button"]}
            href={portfolioContent.notFoundPage.projectsHref}
          >
            {portfolioContent.notFoundPage.projectsLabel}
          </a>
          <a
            className={styles["not-found__button"]}
            href={portfolioContent.notFoundPage.contactHref}
          >
            {portfolioContent.notFoundPage.contactLabel}
          </a>
        </nav>

        {/* Offer a brief URL hint beneath the route actions. */}
        <p className={styles["not-found__hint"]}>
          {portfolioContent.notFoundPage.hint}
        </p>
      </section>
    </main>
  );
}
