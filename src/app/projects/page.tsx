import { portfolioContent } from "@/content/portfolio";
import { createPageMetadata } from "@/content/metadata";
import Footer from "@/components/Footer/Footer";
import Projects from "@/components/Projects/Projects";
import ProjectsPagePanels from "@/components/ProjectsPagePanels/ProjectsPagePanels";
import styles from "./page.module.css";

export const metadata = createPageMetadata({
  ...portfolioContent.seo.pages.projects,
  pathname: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <main className={styles["projects-page"]} aria-label="Project showcase">
        {/* Render the complete project catalog on its dedicated route. */}
        <Projects view="all" />
        {/* Add the contact and resume panels before the page footer. */}
        <ProjectsPagePanels />
      </main>
      <Footer />
    </>
  );
}
