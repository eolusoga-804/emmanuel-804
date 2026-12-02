import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Projects.module.css";

type ProjectsProps = {
  view: "home" | "all";
};

export default function Projects({ view }: ProjectsProps) {
  const isHomeView = view === "home";
  const projects = isHomeView
    ? portfolioContent.projects.filter((project) => project.featured)
    : portfolioContent.projects;

  const portfolioRequestUrl = `${
    portfolioContent.contact.whatsappUrl
  }?text=${encodeURIComponent(
    portfolioContent.projectsSection.portfolioRequestMessage,
  )}`;

  return (
    <section
      className={styles.projects}
      id="projects"
      data-section-spacing="standard"
      aria-labelledby="projects-title"
    >
      <div className={styles["projects__content"]}>
        {/* Introduce the relevant project view with the shared heading treatment. */}
        <header
          className={styles["projects__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["projects__eyebrow"]}>
            {portfolioContent.projectsSection.eyebrow}
          </p>
          <h2 className={styles["projects__title"]} id="projects-title">
            {portfolioContent.projectsSection.title}
          </h2>
          <p className={styles["projects__intro"]}>
            {portfolioContent.projectsSection.intro}
          </p>
        </header>

        {/* Show featured records on Home and the full catalog on the Projects page. */}
        <div className={styles["projects__grid"]}>
          {projects.map((project) => (
            <article className={styles["projects__card"]} key={project.title}>
              {/* Keep the current placeholder preview until project imagery is added. */}
              <div className={styles["projects__mockup"]} aria-hidden="true">
                <div className={styles["projects__browser-bar"]}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles["projects__mockup-content"]}>
                  <span className={styles["projects__mockup-block"]} />
                  <span className={styles["projects__mockup-line"]} />
                  <span className={styles["projects__mockup-line"]} />
                  <span className={styles["projects__mockup-button"]} />
                </div>
              </div>

              <p className={styles["projects__preview-note"]}>
                {portfolioContent.projectsSection.previewUnavailableLabel}
              </p>

              {/* Mark projects selected for featured areas and verification follow-up. */}
              <div className={styles["projects__badges"]}>
                {project.featured && (
                  <span className={styles["projects__badge"]}>
                    {portfolioContent.projectsSection.featuredLabel}
                  </span>
                )}
                {project.verificationNeeded && (
                  <span className={styles["projects__badge"]}>
                    {portfolioContent.projectsSection.verificationLabel}
                  </span>
                )}
              </div>

              {/* Present the project title and verified summary. */}
              <h3 className={styles["projects__card-title"]}>
                {project.title}
              </h3>
              <p className={styles["projects__summary"]}>{project.summary}</p>

              {/* Display the known technologies or the existing fallback message. */}
              <div className={styles["projects__technologies"]}>
                {project.technologies.length > 0 ? (
                  project.technologies.map((technology) => (
                    <span
                      className={styles["projects__technology"]}
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))
                ) : (
                  <span className={styles["projects__placeholder"]}>
                    {
                      portfolioContent.projectsSection
                        .technologyUnavailableLabel
                    }
                  </span>
                )}
              </div>

              {/* Show only links that are available for this project. */}
              <div className={styles["projects__links"]}>
                {project.caseStudyUrl && (
                  <a
                    href={project.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {portfolioContent.projectsSection.caseStudyLabel}
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {portfolioContent.projectsSection.liveProjectLabel}
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {portfolioContent.projectsSection.sourceCodeLabel}
                  </a>
                )}
                {!project.caseStudyUrl &&
                  !project.liveUrl &&
                  !project.githubUrl && (
                    <span className={styles["projects__placeholder"]}>
                      {portfolioContent.projectsSection.linksUnavailableLabel}
                    </span>
                  )}
              </div>
            </article>
          ))}
        </div>

        {/* Keep the full-showcase route on Home and GitHub discovery on the Projects page. */}
        <footer className={styles["projects__footer"]}>
          <p>{portfolioContent.projectsSection.footerPrompt}</p>
          {isHomeView ? (
            <Link
              className={styles["projects__portfolio-link"]}
              href={portfolioContent.projectsSection.showcaseHref}
            >
              {portfolioContent.projectsSection.openShowcaseLabel}
            </Link>
          ) : (
            <a
              className={styles["projects__portfolio-link"]}
              href={portfolioContent.projectsSection.repositoriesHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {portfolioContent.projectsSection.repositoriesLabel}
            </a>
          )}
          <a
            className={styles["projects__portfolio-link"]}
            href={portfolioRequestUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {portfolioContent.projectsSection.requestPortfolioLabel}
          </a>
        </footer>
      </div>
    </section>
  );
}
