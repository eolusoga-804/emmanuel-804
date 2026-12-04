"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioContent } from "@/content/portfolio";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import styles from "./SiteNavigation.module.css";

export default function SiteNavigation() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstPanelLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 24);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  // Prevent the page behind the mobile navigation panel from scrolling.
  useEffect(() => {
    if (!isPanelOpen) return;

    const previousRootOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const mobilePanelQuery = window.matchMedia("(max-width: 959px)");

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Close the panel if the viewport changes to the desktop navigation layout.
    const closePanelOnDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setIsPanelOpen(false);
      }
    };

    mobilePanelQuery.addEventListener("change", closePanelOnDesktop);

    // Restore both elements' previous scrolling styles when the panel closes.
    return () => {
      document.documentElement.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      mobilePanelQuery.removeEventListener("change", closePanelOnDesktop);
    };
  }, [isPanelOpen]);

  useEffect(() => {
    if (!isPanelOpen) return;

    firstPanelLinkRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPanelOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;

      if (
        target instanceof Node &&
        !panelRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setIsPanelOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [isPanelOpen]);

  const closePanel = () => setIsPanelOpen(false);

  return (
    <>
      <header className={styles["site-nav"]}>
        <div
          className={`${styles["site-nav__bar"]} ${
            isScrolled ? styles["site-nav__bar--compact"] : ""
          }`}
        >
          {/* Use client-side navigation to preserve the saved theme across route changes. */}
          <Link
            className={styles["site-nav__brand"]}
            href={portfolioContent.navigation.brandHref}
            onClick={closePanel}
          >
            {portfolioContent.identity.displayName.toUpperCase()}
          </Link>
          <nav
            className={styles["site-nav__desktop"]}
            aria-label={portfolioContent.navigation.mainLabel}
          >
            <ul className={styles["site-nav__list"]}>
              {/* Use the shorter configured list so desktop links stay on one line. */}
              {portfolioContent.navigation.desktopItems.map((item) => (
                <li key={item.href}>
                  {/* Keep section and page navigation in the existing themed document. */}
                  <Link className={styles["site-nav__link"]} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            className={styles["site-nav__menu-button"]}
            type="button"
            aria-label={
              isPanelOpen
                ? portfolioContent.navigation.closeLabel
                : portfolioContent.navigation.openLabel
            }
            aria-expanded={isPanelOpen}
            aria-controls="site-navigation-panel"
            onClick={() => setIsPanelOpen((open) => !open)}
          >
            {/* Show a solid icon for the current menu state. */}
            <FontAwesomeIcon
              icon={isPanelOpen ? faXmark : faBars}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {isPanelOpen && (
        <>
          <div className={styles["site-nav__backdrop"]} aria-hidden="true" />

          <aside
            ref={panelRef}
            id="site-navigation-panel"
            className={styles["site-nav__panel"]}
            aria-label={portfolioContent.navigation.panelHeading}
          >
            <div className={styles["site-nav__panel-heading"]}>
              <span>{portfolioContent.navigation.panelHeading}</span>
              <button
                className={styles["site-nav__close-button"]}
                type="button"
                aria-label={portfolioContent.navigation.closeLabel}
                onClick={closePanel}
              >
                {/* Use the same close icon inside the open navigation panel. */}
                <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label={portfolioContent.navigation.mobileLabel}>
              <ul className={styles["site-nav__panel-list"]}>
                {/* Focus the first navigation destination when the panel opens. */}
                {portfolioContent.navigation.items.map((item, index) => (
                  <li key={item.href}>
                    {/* Keep mobile navigation client-side while closing the panel on selection. */}
                    <Link
                      ref={index === 0 ? firstPanelLinkRef : undefined}
                      className={styles["site-nav__panel-link"]}
                      href={item.href}
                      onClick={closePanel}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
