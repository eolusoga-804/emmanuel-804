import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faCode,
  faCloud,
  faPalette,
  faPenRuler,
  faLayerGroup,
  faDraftingCompass,
  faImage,
  faFont,
  faSwatchbook,
  faShapes,
  faServer,
  faLaptopCode,
  faUniversalAccess,
  faGaugeHigh,
  faMobileScreenButton,
  faGlobe,
  faWandMagicSparkles,
  faDiagramProject,
  faObjectGroup,
} from "@fortawesome/free-solid-svg-icons";
import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faTypescript,
  faVuejs,
  faAngular,
  faBootstrap,
  faSass,
  faPython,
  faNodeJs,
  faGitAlt,
  faGithub,
  faFigma,
} from "@fortawesome/free-brands-svg-icons";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Skills.module.css";

// Give each listed skill a familiar icon; generic code and design symbols cover related tools.
const skillIcons: Record<string, IconDefinition> = {
  HTML5: faHtml5,
  CSS3: faCss3Alt,
  JavaScript: faJs,
  "React.js": faReact,
  TypeScript: faTypescript,
  "Vue.js": faVuejs,
  "Next.js": faCode,
  Angular: faAngular,
  jQuery: faCode,
  "REST APIs": faCloud,
  Bootstrap: faBootstrap,
  "Tailwind CSS": faCode,
  Sass: faSass,
  "UI/UX Design": faObjectGroup,
  Wireframing: faDraftingCompass,
  Prototyping: faLayerGroup,
  Figma: faFigma,
  "Adobe Photoshop": faImage,
  CorelDRAW: faPenRuler,
  Canva: faPalette,
  "Brand Identity": faShapes,
  Typography: faFont,
  "Color Theory": faSwatchbook,
  "Visual Hierarchy": faLayerGroup,
  Python: faPython,
  "Node.js": faNodeJs,
  Git: faGitAlt,
  GitHub: faGithub,
  Netlify: faGlobe,
  Vercel: faCloud,
  "Visual Studio Code": faCode,
  "Responsive Design": faMobileScreenButton,
  "Accessibility Awareness": faUniversalAccess,
  "Web Performance": faGaugeHigh,
};

// Render the three content-managed skill marquees with a symbol and readable label per item.
export default function Skills() {
  return (
    <section
      className={styles.skills}
      id="skills"
      data-section-spacing="standard"
      aria-labelledby="skills-title"
    >
      <div className={styles["skills__content"]}>
        <header
          className={styles["skills__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["skills__eyebrow"]}>
            {portfolioContent.skillsSection.eyebrow}
          </p>
          <h2 className={styles["skills__title"]} id="skills-title">
            {portfolioContent.skillsSection.title}
          </h2>
          <p className={styles["skills__intro"]}>
            {portfolioContent.skillsSection.intro}
          </p>
        </header>

        <div className={styles["skills__groups"]}>
          {portfolioContent.skillsMarquees.map((group, groupIndex) => (
            <section
              className={styles["skills__group"]}
              data-hover-surface="true"
              key={group.title}
              aria-labelledby={`skills-group-${groupIndex}`}
            >
              <h3
                className={styles["skills__group-title"]}
                id={`skills-group-${groupIndex}`}
              >
                {group.title}
              </h3>

              <div className={styles["skills__viewport"]}>
                <div
                  className={`${styles["skills__track"]} ${
                    groupIndex % 2 === 1 ? styles["skills__track--reverse"] : ""
                  }`}
                >
                  <ul className={styles["skills__list"]}>
                    {group.items.map((item) => (
                      <li className={styles["skills__item"]} key={item}>
                        <FontAwesomeIcon
                          className={styles["skills__icon"]}
                          icon={skillIcons[item] ?? faWandMagicSparkles}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className={styles["skills__list"]} aria-hidden="true">
                    {group.items.map((item) => (
                      <li className={styles["skills__item"]} key={item}>
                        <FontAwesomeIcon
                          className={styles["skills__icon"]}
                          icon={skillIcons[item] ?? faWandMagicSparkles}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
