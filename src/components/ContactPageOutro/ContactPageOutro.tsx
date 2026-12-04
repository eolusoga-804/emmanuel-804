import {
  faArrowTrendUp,
  faArrowUpRightFromSquare,
  faShapes,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { portfolioContent } from "@/content/portfolio";
import styles from "./ContactPageOutro.module.css";

export default function ContactPageOutro() {
  const { contactOutro, contact } = portfolioContent;
  const subject = encodeURIComponent(contactOutro.emailSubject);

  return (
    <section
      className={styles.outro}
      data-section-spacing="contact-outro"
      aria-labelledby="contact-outro-title"
    >
      <div className={styles["outro__panel"]}>
        {/* Render the animated top-right spark with a consistent icon. */}
        <span className={styles["outro__spark"]} aria-hidden="true">
          <FontAwesomeIcon icon={faStar} />
        </span>

        {/* Add the requested top-left ornament. */}
        <FontAwesomeIcon
          className={`${styles["outro__ornament"]} ${styles["outro__ornament--top-left"]}`}
          icon={faStar}
          aria-hidden="true"
        />

        {/* Add the requested bottom-left ornament. */}
        <FontAwesomeIcon
          className={`${styles["outro__ornament"]} ${styles["outro__ornament--bottom-left"]}`}
          icon={faShapes}
          aria-hidden="true"
        />

        {/* Add the requested bottom-right ornament. */}
        <FontAwesomeIcon
          className={`${styles["outro__ornament"]} ${styles["outro__ornament--bottom-right"]}`}
          icon={faArrowTrendUp}
          aria-hidden="true"
        />

        {/* Keep the contact outro copy above its background ornaments. */}
        <header
          className={styles["outro__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["outro__eyebrow"]}>{contactOutro.eyebrow}</p>
          <h2 className={styles["outro__title"]} id="contact-outro-title">
            {contactOutro.title}
          </h2>
          <p className={styles["outro__message"]}>{contactOutro.message}</p>
        </header>

        {/* Keep the existing email action above the decorative layer. */}
        <a
          className={styles["outro__link"]}
          href={`mailto:${contact.email}?subject=${subject}`}
        >
          {contactOutro.actionLabel}
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
