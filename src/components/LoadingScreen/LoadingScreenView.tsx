import { portfolioContent } from "@/content/portfolio";
import styles from "./LoadingScreen.module.css";

// Render the loader markup shared by the timed splash and route fallback.
export default function LoadingScreenView() {
  return (
    // Cover the viewport while the loading state is visible.
    <main className={styles["loading-screen"]}>
      {/* Announce the loading status to assistive technology. */}
      <section
        className={styles["loading-screen__card"]}
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        {/* Display the configured portfolio name. */}
        <span className={styles["loading-screen__brand"]}>
          {portfolioContent.identity.displayName}
        </span>

        {/* Show the decorative spinner without announcing it. */}
        <div className={styles["loading-screen__spinner"]} aria-hidden="true">
          <span className={styles["loading-screen__ring"]} />
          <span className={styles["loading-screen__center"]} />
        </div>

        {/* Show loading copy from the shared portfolio config. */}
        <p className={styles["loading-screen__eyebrow"]}>
          {portfolioContent.loadingScreen.eyebrow}
        </p>
        <h1 className={styles["loading-screen__title"]}>
          {portfolioContent.loadingScreen.title}
        </h1>
        <p className={styles["loading-screen__message"]}>
          {portfolioContent.loadingScreen.message}
        </p>

        {/* Render decorative activity dots. */}
        <div className={styles["loading-screen__activity"]} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>
    </main>
  );
}
