export type SkillGroup = {
  title: string;
  items: string[];
};

export type Service = {
  title: string;
  description: string;
};

export type Project = {
  title: string;
  summary: string;
  // Set this to true to show the project in featured sections; omit it otherwise.
  featured?: boolean;
  verificationNeeded: boolean;
  technologies: string[];
  caseStudyUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  // Store an optional local screenshot for the project card preview.
  image?: string;
};

export type ContactLink = {
  label: string;
  href: string | null;
};

export type TimelineEntry = {
  period: string;
  title: string;
  organization: string;
  description: string;
};

// Classify each shared career record for the page views that use it.
export type CareerCategory = "education" | "experience" | "learning";

// Add a category while retaining the common timeline fields.
export type CareerTimelineEntry = TimelineEntry & {
  category: CareerCategory;
};

export type Testimonial = {
  author: string;
  role: string;
  organization: string;
  quote: string;
  image: string | null;
};

// Allow profile statistics to use a fixed value or a live project count.
export type Statistic =
  | {
      value: number;
      source?: never;
      label: string;
      context: string;
    }
  | {
      value?: never;
      source: "projects";
      label: string;
      context: string;
    };

export type FAQ = {
  question: string;
  answer: string;
};

export type PortfolioContent = {
  identity: {
    fullName: string;
    displayName: string;
    primaryTitle: string;
    titles: string[];
    location: string;
    availability: string[];
  };
  summary: string;
  heroSummary: string;
  objective: string;
  mission: string;
  vision: string;
  values: string[];
  contact: {
    email: string;
    phone: string;
    secondaryPhone: string;
    whatsappNumber: string;
    whatsappUrl: string;
    links: ContactLink[];
  };
  resumePath: string;
  aboutSlides: {
    title: string;
    body: string;
  }[];
  certificates: string[];
  languages: string[];
  skillsMarquees: [SkillGroup, SkillGroup, SkillGroup];
  services: Service[];
  projects: Project[];
  strengths: {
    title: string;
    description: string;
  }[];
  philosophy: {
    title: string;
    description: string;
  }[];
  workflow: {
    number: string;
    title: string;
    description: string;
  }[];
  careerTimeline: CareerTimelineEntry[];
  testimonials: Testimonial[];
  statistics: Statistic[];
  faqs: FAQ[];
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
    pages: {
      projects: {
        title: string;
        description: string;
      };
      contact: {
        title: string;
        description: string;
      };
    };
    openGraphLocale: string;
    twitterCreator: string;
  };
  // Store the social card's editable copy alongside the rest of the portfolio content.
  socialPreview: {
    eyebrow: string;
    specialties: string;
    highlights: string[];
  };
  contactOutro: {
    eyebrow: string;
    title: string;
    message: string;
    actionLabel: string;
    emailSubject: string;
  };
  footer: {
    message: string;
    termsLabel: string;
    privacyLabel: string;
    contactLabel: string;
    socialsLabel: string;
    legalLabel: string;
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    whatsappTitle: string;
    resumeLabel: string;
    resumeTitle: string;
    whatsappMessage: string;
  };
  loadingScreen: {
    minimumDurationMs: number;
    eyebrow: string;
    title: string;
    message: string;
  };
  navigation: {
    brandHref: string;
    mainLabel: string;
    mobileLabel: string;
    panelHeading: string;
    openLabel: string;
    closeLabel: string;
    // Keep a shorter link set for the single-line desktop navigation.
    desktopItems: {
      label: string;
      href: string;
    }[];
    items: {
      label: string;
      href: string;
    }[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    intro: string;
    form: {
      nameLabel: string;
      emailLabel: string;
      serviceLabel: string;
      servicePlaceholder: string;
      messageLabel: string;
      submitLabel: string;
      notice: string;
      // Define custom messages for validation of each contact form field.
      validation: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        serviceRequired: string;
        messageRequired: string;
        messageTooShort: string;
        messageMinimumLength: number;
      };
      // Define accessible titles and controls for the custom form alert.
      popup: {
        successTitle: string;
        dismissLabel: string;
      };
    };
    details: {
      ariaLabel: string;
      emailLabel: string;
      phoneLabel: string;
      secondaryPhoneLabel: string;
      whatsappLabel: string;
      whatsappAction: string;
      locationLabel: string;
      socialsLabel: string;
    };
    emailDraft: {
      subjectPrefix: string;
      nameLabel: string;
      emailLabel: string;
      serviceLabel: string;
      whatsappMessage: string;
    };
  };
  hero: {
    availabilityPrefix: string;
    roleLead: string;
    contactAction: string;
    resumePreviewAction: string;
    projectsAction: string;
    cvLabel: string;
    openResumeLabel: string;
    downloadResumeLabel: string;
    closeResumeLabel: string;
    cvFrameTitlePrefix: string;
    typingDelays: {
      deleteCharacterMs: number;
      completedTitleMs: number;
      typeCharacterMs: number;
    };
  };
  aboutSection: {
    eyebrow: string;
    title: string;
    carouselLabel: string;
    slidePositionLabel: string;
    previousSlideLabel: string;
    nextSlideLabel: string;
    indicatorGroupLabel: string;
    indicatorLabel: string;
    experienceSlideTitle: string;
    educationSlideTitle: string;
    certificatesLanguagesSlideTitle: string;
    languageListPrefix: string;
    // Configure how many digits the carousel slide counter displays.
    slideCounterDigits: number;
  };
  skillsSection: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    intro: string;
    numberDigits: number;
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    intro: string;
    previewUnavailableLabel: string;
    featuredLabel: string;
    verificationLabel: string;
    technologyUnavailableLabel: string;
    caseStudyLabel: string;
    liveProjectLabel: string;
    sourceCodeLabel: string;
    linksUnavailableLabel: string;
    footerPrompt: string;
    openShowcaseLabel: string;
    requestPortfolioLabel: string;
    portfolioRequestMessage: string;
    // Store the Home showcase route and the public GitHub repositories destination.
    showcaseHref: string;
    repositoriesLabel: string;
    repositoriesHref: string;
    // Provide editable headings for the featured row and full project catalog.
    featuredSectionTitle: string;
    catalogSectionTitle: string;
    // Provide accessible labels and feedback for the project catalog controls.
    technologyFiltersLabel: string;
    allTechnologiesLabel: string;
    sortAscendingLabel: string;
    sortDescendingLabel: string;
    emptyFilterMessage: string;
    // Store the visible number shown beside the catalog sort action.
    sortControlNumber: string;
  };
  // Define the two closing panels on the dedicated Projects page.
  projectsPagePanels: {
    contactEyebrow: string;
    contactTitle: string;
    contactMessage: string;
    contactActionLabel: string;
    contactActionHref: string;
    resumeEyebrow: string;
    resumeTitle: string;
    resumeMessage: string;
    resumeActionLabel: string;
  };
  whyWorkSection: {
    eyebrow: string;
    title: string;
    intro: string;
    numberDigits: number;
    accordionName: string;
  };
  philosophySection: {
    eyebrow: string;
    title: string;
    intro: string;
    numberDigits: number;
  };
  workflowSection: {
    eyebrow: string;
    title: string;
    introTemplate: string;
  };
  statisticsSection: {
    eyebrow: string;
    title: string;
    numberLocale: string;
  };
  careerJourneySection: {
    eyebrow: string;
    title: string;
    intro: string;
    markerDigits: number;
  };
  testimonialSection: {
    eyebrow: string;
    title: string;
    emptyTitle: string;
    emptyMessage: string;
    contactAction: string;
    contactHref: string;
    carouselLabel: string;
    previousLabel: string;
    nextLabel: string;
    indicatorGroupLabel: string;
    indicatorLabelTemplate: string;
    slidePositionTemplate: string;
    portraitAltTemplate: string;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    intro: string;
    accordionName: string;
  };
  // Define the Home CTA content and its destination in one typed section.
  homeCallToActionSection: {
    eyebrow: string;
    title: string;
    message: string;
    actionLabel: string;
    actionHref: string;
  };
  notFoundPage: {
    watermark: string;
    eyebrow: string;
    codeLabel: string;
    title: string;
    message: string;
    navigationLabel: string;
    homeLabel: string;
    homeHref: string;
    projectsLabel: string;
    projectsHref: string;
    contactLabel: string;
    contactHref: string;
    hint: string;
    metadataTitle: string;
    metadataDescription: string;
  };
  floatingControls: {
    themeStorageKey: string;
    themeLabelTemplate: string;
    whatsappLabel: string;
    whatsappMessage: string;
    backToTopLabelTemplate: string;
    backToTopThresholdPercent: number;
  };
  backgroundEffects: {
    ornamentSymbols: string[];
  };
};
