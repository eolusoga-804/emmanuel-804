"use client";

import { useState, type FormEvent } from "react";
import { portfolioContent } from "@/content/portfolio";
import styles from "./Contact.module.css";

type FieldName = "name" | "email" | "service" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

type FormNotice = {
  tone: "error" | "success";
};

export default function Contact() {
  const { contactPage } = portfolioContent;
  const { contact } = portfolioContent;
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formNotice, setFormNotice] = useState<FormNotice | null>(null);

  // Prepare direct phone and WhatsApp links from the centralized contact data.
  const phoneHref = contact.phone.replace(/[^\d+]/g, "");
  const secondaryPhoneHref = contact.secondaryPhone.replace(/[^\d+]/g, "");
  const whatsappHref = `${contact.whatsappUrl}?text=${encodeURIComponent(
    contactPage.emailDraft.whatsappMessage,
  )}`;

  // Validate one field using the editable contact form rules.
  function validateField(field: FieldName, value: string) {
    const cleanValue = value.trim();

    if (field === "name" && !cleanValue) {
      return contactPage.form.validation.nameRequired;
    }

    if (field === "email" && !cleanValue) {
      return contactPage.form.validation.emailRequired;
    }

    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanValue)) {
      return contactPage.form.validation.emailInvalid;
    }

    if (field === "service" && !cleanValue) {
      return contactPage.form.validation.serviceRequired;
    }

    if (field === "message" && !cleanValue) {
      return contactPage.form.validation.messageRequired;
    }

    if (
      field === "message" &&
      cleanValue.length < contactPage.form.validation.messageMinimumLength
    ) {
      return contactPage.form.validation.messageTooShort;
    }

    return "";
  }

  // Update an existing field error as the visitor corrects that value.
  function handleFieldChange(field: FieldName, value: string) {
    setFieldErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;

      const nextErrors = { ...currentErrors };
      const nextError = validateField(field, value);

      if (nextError) {
        nextErrors[field] = nextError;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });

    // Clear the popup when the visitor resumes editing the form.
    setFormNotice(null);
  }

  // Validate the field when the visitor leaves it.
  function handleFieldBlur(field: FieldName, value: string) {
    const error = validateField(field, value);

    setFieldErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };

      if (error) {
        nextErrors[field] = error;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  }

  // Check all inputs before building a draft addressed to Emmanuel.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    const nameError = validateField("name", name);
    const emailError = validateField("email", email);
    const serviceError = validateField("service", service);
    const messageError = validateField("message", message);

    if (nameError) nextErrors.name = nameError;
    if (emailError) nextErrors.email = emailError;
    if (serviceError) nextErrors.service = serviceError;
    if (messageError) nextErrors.message = messageError;

    setFieldErrors(nextErrors);

    const firstInvalidField = (
      ["name", "email", "service", "message"] as const
    ).find((field) => nextErrors[field]);

    if (firstInvalidField) {
      // Focus the first invalid input and announce the validation alert.
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      setFormNotice({ tone: "error" });
      return;
    }

    // Encode the validated project details into an email draft.
    const subject = encodeURIComponent(
      `${contactPage.emailDraft.subjectPrefix} ${name}`,
    );
    const body = encodeURIComponent(
      `${contactPage.emailDraft.nameLabel}: ${name}\n${contactPage.emailDraft.emailLabel}: ${email}\n${contactPage.emailDraft.serviceLabel}: ${service}\n\n${message}`,
    );

    // Show the success message before opening the visitor's email app.
    setFormNotice({ tone: "success" });
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  // Associate each inline error with its corresponding form control.
  const fieldDescription = (field: FieldName) =>
    fieldErrors[field] ? `contact-${field}-error` : undefined;

  return (
    <section
      className={styles.contact}
      id="contact"
      data-section-spacing="standard"
      aria-labelledby="contact-title"
    >
      <div className={styles["contact__content"]}>
        {/* Introduce the contact page with the site's shared heading treatment. */}
        <header
          className={styles["contact__header"]}
          data-aos="zoom-in"
          suppressHydrationWarning
        >
          <p className={styles["contact__eyebrow"]}>{contactPage.eyebrow}</p>
          <h2 className={styles["contact__title"]} id="contact-title">
            {contactPage.title}
          </h2>
          <p className={styles["contact__intro"]}>{contactPage.intro}</p>
        </header>

        <div className={styles["contact__layout"]}>
          {/* Disable browser-native popups and use custom field-level validation. */}
          <form
            className={styles["contact__form"]}
            noValidate
            onSubmit={handleSubmit}
          >
            <div className={styles["contact__field"]}>
              <label
                className={styles["contact__label"]}
                htmlFor="contact-name"
              >
                {contactPage.form.nameLabel}
              </label>
              <input
                className={styles["contact__input"]}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldDescription("name")}
                onBlur={(event) =>
                  handleFieldBlur("name", event.currentTarget.value)
                }
                onChange={(event) =>
                  handleFieldChange("name", event.currentTarget.value)
                }
              />
              {fieldErrors.name && (
                <p
                  className={styles["contact__field-error"]}
                  id="contact-name-error"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className={styles["contact__field"]}>
              <label
                className={styles["contact__label"]}
                htmlFor="contact-email"
              >
                {contactPage.form.emailLabel}
              </label>
              <input
                className={styles["contact__input"]}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldDescription("email")}
                onBlur={(event) =>
                  handleFieldBlur("email", event.currentTarget.value)
                }
                onChange={(event) =>
                  handleFieldChange("email", event.currentTarget.value)
                }
              />
              {fieldErrors.email && (
                <p
                  className={styles["contact__field-error"]}
                  id="contact-email-error"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div className={styles["contact__field"]}>
              <label
                className={styles["contact__label"]}
                htmlFor="contact-service"
              >
                {contactPage.form.serviceLabel}
              </label>
              <select
                className={styles["contact__input"]}
                id="contact-service"
                name="service"
                required
                defaultValue=""
                aria-invalid={Boolean(fieldErrors.service)}
                aria-describedby={fieldDescription("service")}
                onBlur={(event) =>
                  handleFieldBlur("service", event.currentTarget.value)
                }
                onChange={(event) =>
                  handleFieldChange("service", event.currentTarget.value)
                }
              >
                <option value="" disabled>
                  {contactPage.form.servicePlaceholder}
                </option>
                {portfolioContent.services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
              {fieldErrors.service && (
                <p
                  className={styles["contact__field-error"]}
                  id="contact-service-error"
                >
                  {fieldErrors.service}
                </p>
              )}
            </div>

            <div className={styles["contact__field"]}>
              <label
                className={styles["contact__label"]}
                htmlFor="contact-message"
              >
                {contactPage.form.messageLabel}
              </label>
              <textarea
                className={styles["contact__textarea"]}
                id="contact-message"
                name="message"
                rows={5}
                required
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldDescription("message")}
                onBlur={(event) =>
                  handleFieldBlur("message", event.currentTarget.value)
                }
                onChange={(event) =>
                  handleFieldChange("message", event.currentTarget.value)
                }
              />
              {fieldErrors.message && (
                <p
                  className={styles["contact__field-error"]}
                  id="contact-message-error"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <button className={styles["contact__submit"]} type="submit">
              {contactPage.form.submitLabel}
            </button>
          </form>

          {/* Keep the existing direct contact details beside the form. */}
          <aside
            className={styles["contact__details"]}
            aria-label={contactPage.details.ariaLabel}
            data-aos="zoom-in"
            suppressHydrationWarning
          >
            <a
              className={styles["contact__link"]}
              href={`mailto:${contact.email}`}
            >
              <span className={styles["contact__link-label"]}>
                {contactPage.details.emailLabel}
              </span>
              <span>{contact.email}</span>
            </a>

            <a className={styles["contact__link"]} href={`tel:${phoneHref}`}>
              <span className={styles["contact__link-label"]}>
                {contactPage.details.phoneLabel}
              </span>
              <span>{contact.phone}</span>
            </a>

            <a
              className={styles["contact__link"]}
              href={`tel:${secondaryPhoneHref}`}
            >
              <span className={styles["contact__link-label"]}>
                {contactPage.details.secondaryPhoneLabel}
              </span>
              <span>{contact.secondaryPhone}</span>
            </a>

            <a
              className={styles["contact__link"]}
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles["contact__link-label"]}>
                {contactPage.details.whatsappLabel}
              </span>
              <span>{contactPage.details.whatsappAction}</span>
            </a>

            <div className={styles["contact__location"]}>
              <span className={styles["contact__link-label"]}>
                {contactPage.details.locationLabel}
              </span>
              <span>{portfolioContent.identity.location}</span>
            </div>

            <nav
              className={styles["contact__socials"]}
              aria-label={contactPage.details.socialsLabel}
            >
              {contact.links.map((link) =>
                link.href ? (
                  <a
                    className={styles["contact__social-link"]}
                    href={link.href}
                    key={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ) : null,
              )}
            </nav>
          </aside>
        </div>

        {/* Announce custom validation or email-draft feedback in a floating alert. */}
        {formNotice && (
          <aside
            className={`${styles["contact__alert"]} ${
              formNotice.tone === "error"
                ? styles["contact__alert--error"]
                : styles["contact__alert--success"]
            }`}
            role={formNotice.tone === "error" ? "alert" : "status"}
            aria-live={formNotice.tone === "error" ? "assertive" : "polite"}
            aria-atomic="true"
          >
            <div>
              <h3 className={styles["contact__alert-title"]}>
                {formNotice.tone === "error"
                  ? contactPage.form.popup.errorTitle
                  : contactPage.form.popup.successTitle}
              </h3>
              <p className={styles["contact__alert-message"]}>
                {formNotice.tone === "error"
                  ? contactPage.form.popup.errorMessage
                  : contactPage.form.notice}
              </p>
            </div>
            <button
              className={styles["contact__alert-close"]}
              type="button"
              aria-label={contactPage.form.popup.dismissLabel}
              onClick={() => setFormNotice(null)}
            >
              ×
            </button>
          </aside>
        )}
      </div>
    </section>
  );
}
