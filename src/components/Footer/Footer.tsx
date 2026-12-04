"use client";

import { useState, useSyncExternalStore } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faEnvelope,
  faFilePdf,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Footer.module.css";

const mobileFooterQuery = "(max-width: 767px)";

const socialIcons: Record<string, IconDefinition> = {
  LinkedIn: faLinkedin,
  X: faXTwitter,
  GitHub: faGithub,
};

// Subscribe to mobile breakpoint changes for responsive Footer behavior.
function subscribeToMobileFooter(onChange: () => void) {
  const mediaQuery = window.matchMedia(mobileFooterQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

// Read the mobile layout breakpoint in the browser.
function getMobileFooterSnapshot() {
  return window.matchMedia(mobileFooterQuery).matches;
}

// Keep the server and first client render on the expanded layout.
function getServerMobileFooterSnapshot() {
  return false;
}

// Subscribe to no events because the calendar year changes only on a page load.
function subscribeToYear() {
  return () => {};
}

// Read the current year in the browser after hydration.
function getYearSnapshot() {
  return new Date().getFullYear();
}

// Render no year on the server to avoid a server/client date mismatch.
function getServerYearSnapshot() {
  return null;
}

export default function Footer() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const isMobileLayout = useSyncExternalStore(
    subscribeToMobileFooter,
    getMobileFooterSnapshot,
    getServerMobileFooterSnapshot,
  );
  const year = useSyncExternalStore(
    subscribeToYear,
    getYearSnapshot,
    getServerYearSnapshot,
  );

  const { contact, footer } = portfolioContent;
  const phoneHref = contact.phone.replace(/[^\d+]/g, "");
  const secondaryPhoneHref = contact.secondaryPhone.replace(/[^\d+]/g, "");
  const whatsappHref = `${contact.whatsappUrl}?text=${encodeURIComponent(
    footer.whatsappMessage,
  )}`;
  const isMessageVisible = !isMobileLayout || isMessageOpen;
  const messageClassName = isMessageVisible
    ? styles["footer__message-wrap"]
    : `${styles["footer__message-wrap"]} ${styles["footer__message-wrap--collapsed"]}`;

  return (
    <footer className={styles.footer}>
      {/* Keep the animated wordmark decorative behind the Footer content. */}
      <span className={styles["footer__watermark"]} aria-hidden="true">
        {portfolioContent.identity.displayName.toUpperCase()}
      </span>

      <div className={styles["footer__content"]}>
        <div className={styles["footer__intro"]}>
          {/* Use the brand button to toggle the message on mobile screens. */}
          <button
            className={styles["footer__brand"]}
            type="button"
            aria-expanded={isMobileLayout ? isMessageOpen : true}
            aria-controls="footer-message"
            onClick={() => {
              if (isMobileLayout) {
                setIsMessageOpen((isOpen) => !isOpen);
              }
            }}
          >
            {portfolioContent.identity.displayName}
          </button>

          {/* Animate the message wrapper so Footer height follows its content. */}
          <div
            className={messageClassName}
            id="footer-message"
            aria-hidden={!isMessageVisible}
          >
            <div className={styles["footer__message-inner"]}>
              <p className={styles["footer__message"]}>{footer.message}</p>
            </div>
          </div>

          {/* Keep the copyright line visible when the mobile message is closed. */}
          <p className={styles["footer__copyright"]}>
            {/* Render the copyright symbol with an explicit Unicode escape. */}
            {"\u00A9"} {year ? `${year} ` : ""}
            {portfolioContent.identity.fullName}
          </p>
        </div>

        <div className={styles["footer__details"]}>
          {/* Use icon-only links for email, phone, WhatsApp, and the resume. */}
          <nav
            className={styles["footer__contact-icons"]}
            aria-label={footer.contactLabel}
          >
            <a
              className={styles["footer__icon-link"]}
              href={`mailto:${contact.email}`}
              aria-label={footer.emailLabel}
              title={footer.emailLabel}
            >
              <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
            </a>

            <a
              className={styles["footer__icon-link"]}
              href={`tel:${phoneHref}`}
              aria-label={footer.phoneLabel.replace("{phone}", contact.phone)}
              title={footer.phoneLabel.replace("{phone}", contact.phone)}
            >
              <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
            </a>

            <a
              className={styles["footer__icon-link"]}
              href={`tel:${secondaryPhoneHref}`}
              aria-label={footer.phoneLabel.replace(
                "{phone}",
                contact.secondaryPhone,
              )}
              title={footer.phoneLabel.replace(
                "{phone}",
                contact.secondaryPhone,
              )}
            >
              <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
            </a>

            <a
              className={styles["footer__icon-link"]}
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footer.whatsappLabel}
              title={footer.whatsappTitle}
            >
              <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            </a>

            <a
              className={styles["footer__icon-link"]}
              href={portfolioContent.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footer.resumeLabel}
              title={footer.resumeTitle}
            >
              <FontAwesomeIcon icon={faFilePdf} aria-hidden="true" />
            </a>
          </nav>

          {/* Keep social destinations as accessible icon-only links. */}
          <nav
            className={styles["footer__socials"]}
            aria-label={footer.socialsLabel}
          >
            {contact.links.map((link) => {
              if (!link.href) return null;

              const icon = socialIcons[link.label];
              if (!icon) return null;

              return (
                <a
                  className={styles["footer__icon-link"]}
                  href={link.href}
                  key={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <FontAwesomeIcon icon={icon} aria-hidden="true" />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Keep legal labels grouped beneath the Footer content. */}
        <div
          className={styles["footer__legal"]}
          role="group"
          aria-label={footer.legalLabel}
        >
          <span>{footer.termsLabel}</span>
          <span>{footer.privacyLabel}</span>
        </div>
      </div>
    </footer>
  );
}
