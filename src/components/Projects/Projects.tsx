"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  faArrowDownZA,
  faArrowUpAZ,
  faArrowUpRightFromSquare,
  faBolt,
  faCloudArrowDown,
  faCode,
  faDatabase,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import {
  faCss3Alt,
  faHtml5,
  faJs,
  faReact,
  faTypescript,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Project } from "@/types/portfolio";
import { portfolioContent } from "@/content/portfolio";
import Image from "next/image";
import styles from "./Projects.module.css";

type ProjectsProps = {
  view: "home" | "all";
};

type SortDirection = "ascending" | "descending";

// Derive a stable hue from a project title so each card keeps its own color.
function getProjectHue(title: string): number {
  return Array.from(title).reduce(
    (hue, character) => (hue * 31 + character.charCodeAt(0)) % 360,
    0,
  );
}

// Match common project technologies with recognizable Font Awesome symbols.
const technologyIcons: Record<string, IconDefinition> = {
  HTML: faHtml5,
  CSS: faCss3Alt,
  JavaScript: faJs,
  React: faReact,
  TypeScript: faTypescript,
  Vite: faBolt,
  "REST APIs": faCloudArrowDown,
  "Local Storage": faDatabase,
};

export default function Projects({ view }: ProjectsProps) {
  const isHomeView = view === "home";
  const allProjects = portfolioContent.projects;
  const featuredProjects = allProjects.filter((project) => project.featured);
  const homeProjects = isHomeView ? featuredProjects : allProjects;
  const [selectedTechnology, setSelectedTechnology] = useState<string | null>(
    null,
  );
  const [sortDirection, setSortDirection] =
    useState<SortDirection>("ascending");

  // Count technology use so filter choices reflect the actual project catalog.
  const technologyCounts = allProjects.reduce((counts, project) => {
    project.technologies.forEach((technology) => {
      counts.set(technology, (counts.get(technology) ?? 0) + 1);
    });
    return counts;
  }, new Map<string, number>());

  // Show the eight most-used technologies, with alphabetical ties for stability.
  const popularTechnologies = Array.from(technologyCounts.entries())
    .sort(
      ([leftName, leftCount], [rightName, rightCount]) =>
        rightCount - leftCount || leftName.localeCompare(rightName),
    )
    .slice(0, 8)
    .map(([technology]) => technology);

  // Filter and sort a new array without mutating the central project content.
  const filteredCatalogProjects = allProjects
    .filter(
      (project) =>
        selectedTechnology === null ||
        project.technologies.includes(selectedTechnology),
    )
    .sort((left, right) => {
      const comparison = left.title.localeCompare(right.title);
      return sortDirection === "ascending" ? comparison : -comparison;
    });

  const portfolioRequestUrl = `${
    portfolioContent.contact.whatsappUrl
  }?text=${encodeURIComponent(
    portfolioContent.projectsSection.portfolioRequestMessage,
  )}`;

  // Render a project card and use its index for Home-only entrance effects.
  const renderProjectCard = (project: Project, index: number) => (
    /* Animate Home featured cards in a repeating left, down, right sequence. */
    <article
      className={styles["projects__card"]}
      key={project.title}
      style={{ "--project-hue": getProjectHue(project.title) } as CSSProperties}
      data-aos={
        isHomeView
          ? ["fade-left", "fade-down", "fade-right"][index % 3]
          : undefined
      }
      data-aos-delay={isHomeView ? index * 500 : undefined}
      suppressHydrationWarning={isHomeView}
    >
      {/* Render an optimized screenshot when available, otherwise keep the browser mockup. */}
      <div className={styles["projects__mockup"]} aria-hidden="true">
        {project.image ? (
          <Image
            className={styles["projects__preview-image"]}
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 620px) 88vw, (max-width: 900px) 42vw, 24vw"
            loading="lazy"
          />
        ) : (
          <>
            {/* Preserve the mock browser preview for projects without screenshots. */}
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
          </>
        )}
      </div>

      {/* Show preview status only when a project still uses the placeholder. */}
      {!project.image && (
        <p className={styles["projects__preview-note"]}>
          {portfolioContent.projectsSection.previewUnavailableLabel}
        </p>
      )}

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

      {/* Present the project title and summary. */}
      <h3 className={styles["projects__card-title"]}>{project.title}</h3>
      <p className={styles["projects__summary"]}>{project.summary}</p>

      {/* Display known technologies or the existing fallback message. */}
      <div className={styles["projects__technologies"]}>
        {project.technologies.length > 0 ? (
          project.technologies.map((technology) => (
            <span className={styles["projects__technology"]} key={technology}>
              {technology}
            </span>
          ))
        ) : (
          <span className={styles["projects__placeholder"]}>
            {portfolioContent.projectsSection.technologyUnavailableLabel}
          </span>
        )}
      </div>

      {/* Show only links available for this project. */}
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
        {/* Keep external project actions recognizable and accessible as icon links. */}
        {project.liveUrl && (
          <a
            className={styles["projects__icon-link"]}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={portfolioContent.projectsSection.liveProjectLabel}
            title={portfolioContent.projectsSection.liveProjectLabel}
          >
            <FontAwesomeIcon
              icon={faArrowUpRightFromSquare}
              aria-hidden="true"
            />
          </a>
        )}
        {project.githubUrl && (
          <a
            className={styles["projects__icon-link"]}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={portfolioContent.projectsSection.sourceCodeLabel}
            title={portfolioContent.projectsSection.sourceCodeLabel}
          >
            <FontAwesomeIcon
              icon={faArrowUpRightFromSquare}
              aria-hidden="true"
            />
          </a>
        )}
        {!project.caseStudyUrl && !project.liveUrl && !project.githubUrl && (
          <span className={styles["projects__placeholder"]}>
            {portfolioContent.projectsSection.linksUnavailableLabel}
          </span>
        )}
      </div>
    </article>
  );

  return (
    <section
      className={styles.projects}
      id="projects"
      data-section-spacing="standard"
      aria-labelledby="projects-title"
    >
      <div className={styles["projects__content"]}>
        {/* Introduce the selected project view with the shared heading treatment. */}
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

        {isHomeView ? (
          /* Limit the Home page to the manually selected featured projects. */
          <div className={styles["projects__grid"]}>
            {homeProjects.map(renderProjectCard)}
          </div>
        ) : (
          <>
            {/* Lead the dedicated page with featured projects. */}
            <section
              className={styles["projects__featured-section"]}
              aria-labelledby="projects-featured-title"
            >
              {/* Apply the shared zoom-in effect to the featured-projects heading. */}
              <h3
                className={styles["projects__section-title"]}
                id="projects-featured-title"
                data-aos="zoom-in"
                suppressHydrationWarning
              >
                {portfolioContent.projectsSection.featuredSectionTitle}
              </h3>
              <div className={styles["projects__featured-grid"]}>
                {featuredProjects.map(renderProjectCard)}
              </div>
            </section>

            {/* Provide filters and sorting for the complete project catalog. */}
            <section
              className={styles["projects__catalog"]}
              aria-labelledby="projects-catalog-title"
            >
              {/* Apply the shared zoom-in effect to the project-catalog heading. */}
              <h3
                className={styles["projects__section-title"]}
                id="projects-catalog-title"
                data-aos="zoom-in"
                suppressHydrationWarning
              >
                {portfolioContent.projectsSection.catalogSectionTitle}
              </h3>

              <div className={styles["projects__catalog-controls"]}>
                <div
                  className={styles["projects__filter-group"]}
                  role="group"
                  aria-label={
                    portfolioContent.projectsSection.technologyFiltersLabel
                  }
                >
                  <button
                    className={`${styles["projects__filter-button"]} ${
                      selectedTechnology === null
                        ? styles["projects__filter-button--active"]
                        : ""
                    }`}
                    type="button"
                    aria-pressed={selectedTechnology === null}
                    onClick={() => setSelectedTechnology(null)}
                  >
                    <FontAwesomeIcon icon={faLayerGroup} aria-hidden="true" />
                    <span>
                      {portfolioContent.projectsSection.allTechnologiesLabel}
                    </span>
                  </button>

                  {popularTechnologies.map((technology) => (
                    <button
                      className={`${styles["projects__filter-button"]} ${
                        selectedTechnology === technology
                          ? styles["projects__filter-button--active"]
                          : ""
                      }`}
                      key={technology}
                      type="button"
                      aria-pressed={selectedTechnology === technology}
                      onClick={() => setSelectedTechnology(technology)}
                    >
                      <FontAwesomeIcon
                        icon={technologyIcons[technology] ?? faCode}
                        aria-hidden="true"
                      />
                      <span>{technology}</span>
                    </button>
                  ))}
                </div>

                {/* Toggle alphabetical order and announce the next sort action. */}
                <button
                  className={styles["projects__sort-button"]}
                  type="button"
                  aria-label={
                    sortDirection === "ascending"
                      ? portfolioContent.projectsSection.sortDescendingLabel
                      : portfolioContent.projectsSection.sortAscendingLabel
                  }
                  onClick={() =>
                    setSortDirection((direction) =>
                      direction === "ascending" ? "descending" : "ascending",
                    )
                  }
                >
                  {/* Show the configured number without adding noise to the accessible label. */}
                  <span
                    className={styles["projects__sort-number"]}
                    aria-hidden="true"
                  >
                    {portfolioContent.projectsSection.sortControlNumber}
                  </span>
                  <FontAwesomeIcon
                    icon={
                      sortDirection === "ascending"
                        ? faArrowUpAZ
                        : faArrowDownZA
                    }
                    aria-hidden="true"
                  />
                  <span>
                    {sortDirection === "ascending"
                      ? portfolioContent.projectsSection.sortAscendingLabel
                      : portfolioContent.projectsSection.sortDescendingLabel}
                  </span>
                </button>
              </div>

              {filteredCatalogProjects.length > 0 ? (
                <div className={styles["projects__grid"]}>
                  {filteredCatalogProjects.map(renderProjectCard)}
                </div>
              ) : (
                <p className={styles["projects__empty"]} role="status">
                  {portfolioContent.projectsSection.emptyFilterMessage}
                </p>
              )}
            </section>
          </>
        )}

        {/* Keep Home navigation and the Projects page repository link distinct. */}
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
