import { portfolioContent } from "@/content/portfolio";
import styles from "./FAQ.module.css";

export default function FAQ() {
  return (
    <section
      className={styles.faq}
      id="faq"
      data-section-spacing="standard"
      aria-labelledby="faq-title"
    >
      <div className={styles["faq__content"]}>
        <header
          className={styles["faq__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["faq__eyebrow"]}>
            {portfolioContent.faqSection.eyebrow}
          </p>
          <h2 className={styles["faq__title"]} id="faq-title">
            {portfolioContent.faqSection.title}
          </h2>
          <p className={styles["faq__intro"]}>
            {portfolioContent.faqSection.intro}
          </p>
        </header>

        <div className={styles["faq__list"]}>
          {portfolioContent.faqs.map((item, index) => (
            <details
              className={styles["faq__item"]}
              key={item.question}
              name={portfolioContent.faqSection.accordionName}
              data-aos="fade-up"
              data-aos-delay={index * 500}
              suppressHydrationWarning
            >
              {/* Reveal each FAQ item with a 500 ms stagger as it enters view. */}
              <summary className={styles["faq__question"]}>
                <span>{item.question}</span>
                <span className={styles["faq__toggle"]} aria-hidden="true">
                  +
                </span>
              </summary>

              {/* Expand and fade the answer within an animated height track. */}
              <div className={styles["faq__answer-shell"]}>
                <div className={styles["faq__answer-inner"]}>
                  <div className={styles["faq__answer"]}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
