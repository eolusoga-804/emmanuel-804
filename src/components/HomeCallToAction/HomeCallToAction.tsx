import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { portfolioContent } from "@/content/portfolio";
import styles from "./HomeCallToAction.module.css";

export default function HomeCallToAction() {
  const content = portfolioContent.homeCallToActionSection;

  // Close the Home page with a clear invitation to start a conversation.
  return (
    <section
      className={styles["home-cta"]}
      id="home-call-to-action"
      data-section-spacing="standard"
      aria-labelledby="home-cta-title"
    >
      <div className={styles["home-cta__panel"]}>
        {/* Animate the CTA section heading with the shared zoom-in treatment. */}
        <header data-aos="zoom-in" suppressHydrationWarning>
          <p className={styles["home-cta__eyebrow"]}>{content.eyebrow}</p>
          <h2 className={styles["home-cta__title"]} id="home-cta-title">
            {content.title}
          </h2>
          <p className={styles["home-cta__message"]}>{content.message}</p>
        </header>

        {/* Link directly to the existing contact page. */}
        <Link className={styles["home-cta__action"]} href={content.actionHref}>
          <span>{content.actionLabel}</span>
          <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
