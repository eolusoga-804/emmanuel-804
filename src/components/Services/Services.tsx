import {
  faArrowTrendUp,
  faBullseye,
  faCode,
  faCompass,
  faGlobe,
  faImage,
  faLaptopCode,
  faMobileScreenButton,
  faPalette,
  faPenNib,
  faPenRuler,
  faShapes,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Services.module.css";

// Pair each service title with two relevant decorative symbols.
const serviceArtifacts: Record<string, [IconDefinition, IconDefinition]> = {
  "Responsive Website Development": [faGlobe, faMobileScreenButton],
  "Frontend Development": [faCode, faLaptopCode],
  "UI/UX Design": [faPenRuler, faCompass],
  "Landing Page Design": [faBullseye, faArrowTrendUp],
  "Brand Identity Design": [faPalette, faShapes],
  "Graphic Design": [faImage, faPenNib],
};

export default function Services() {
  return (
    <section
      className={styles.services}
      id="services"
      data-section-spacing="standard"
      aria-labelledby="services-title"
    >
      <div className={styles["services__content"]}>
        <header
          className={styles["services__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["services__eyebrow"]}>
            {portfolioContent.servicesSection.eyebrow}
          </p>
          <h2 className={styles["services__title"]} id="services-title">
            {portfolioContent.servicesSection.title}
          </h2>
          <p className={styles["services__intro"]}>
            {portfolioContent.servicesSection.intro}
          </p>
        </header>

        <div className={styles["services__grid"]}>
          {portfolioContent.services.map((service, index) => (
            // {/* Reveal service cards with a 500 ms stagger as they enter view. */}
            <article
              className={styles["services__card"]}
              key={service.title}
              data-aos="zoom-in"
              data-aos-delay={index * 500}
              suppressHydrationWarning
            >
              {/* Keep the animated service symbols decorative for screen readers. */}
              <div className={styles["services__artifacts"]} aria-hidden="true">
                {serviceArtifacts[service.title].map((icon, iconIndex) => (
                  <FontAwesomeIcon
                    key={`${service.title}-artifact-${iconIndex}`}
                    className={`${styles["services__artifact"]} ${
                      iconIndex === 0
                        ? styles["services__artifact--primary"]
                        : styles["services__artifact--secondary"]
                    }`}
                    icon={icon}
                  />
                ))}

                {/* Reveal a large copy of the service's primary icon on wide-screen hover. */}
                <FontAwesomeIcon
                  className={styles["services__hover-icon"]}
                  icon={serviceArtifacts[service.title][0]}
                  aria-hidden="true"
                />
              </div>

              {/* Keep the card number above the decorative symbols. */}
              <span className={styles["services__number"]} aria-hidden="true">
                {String(index + 1).padStart(
                  portfolioContent.servicesSection.numberDigits,
                  "0",
                )}
              </span>

              {/* Present the service title and supporting description. */}
              <h3 className={styles["services__card-title"]}>
                {service.title}
              </h3>
              <p className={styles["services__description"]}>
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
