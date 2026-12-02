import type { PortfolioContent } from "@/types/portfolio";

export const portfolioContent = {
  identity: {
    fullName: "Emmanuel Olusoga Akinola",
    displayName: "Emmanuel#804",
    primaryTitle: "Frontend Developer",
    titles: [
      "Frontend Developer",
      "React.js Developer",
      "UI/UX Designer",
      "Graphic Designer",
    ],
    location: "Lagos, Nigeria",
    availability: ["Freelance", "Remote", "Contract", "Full-time"],
  },

  summary:
    "Creative and detail-oriented Frontend Developer, React.js Developer, UI/UX Designer, and Graphic Designer with a multidisciplinary background in software engineering, responsive web development, UI/UX, branding, and visual communication. Experienced in creating responsive and interactive digital experiences with HTML, CSS, JavaScript, and React, while applying design principles such as typography, spacing, hierarchy, composition, color, usability, and consistency. Brings analytical thinking from Industrial Mathematics together with practical software engineering and graphic design experience.",

  heroSummary:
    "Frontend and React.js developer with a background in UI/UX and graphic design. I build responsive, interactive interfaces using HTML, CSS, JavaScript, and React, combining design principles with maintainable implementation. My Industrial Mathematics and software engineering background supports analytical, design-led problem solving.",

  objective:
    "To build a progressive career in frontend and React.js development while leveraging graphic design and UI/UX skills to create responsive, accessible, scalable, and visually refined digital experiences.",

  mission:
    "Create modern, accessible, user-focused digital experiences that help businesses communicate effectively and achieve their goals.",

  vision:
    "Become a trusted software and design professional recognized for impactful digital products and meaningful client relationships.",

  values: [
    "Integrity",
    "Excellence",
    "Creativity",
    "Collaboration",
    "Learning",
    "Reliability",
  ],

  contact: {
    email: "eolusoga2@gmail.com",
    phone: "+2349124416909",
    secondaryPhone: "+2349074395764",
    whatsappNumber: "+2349074395764",
    whatsappUrl: "https://wa.me/2349074395764",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/emmanuel-olusoga",
      },
      {
        label: "X",
        href: "https://x.com/eolusoga2",
      },
      {
        label: "GitHub",
        href: "https://github.com/eolusoga-804",
      },
      {
        label: "Portfolio",
        href: null,
      },
    ],
  },

  resumePath: "/files/emmanuel-olusoga-akinola-resume.pdf",

  aboutSlides: [
    // Describe Emmanuel's combined frontend, design, and visual communication practice.
    {
      title: "Professional Summary",
      body: "I am a frontend developer and visual designer with a multidisciplinary background in software engineering, responsive web development, UI/UX, branding, and graphic design. I build interfaces with HTML, CSS, JavaScript, React, and related tools, bringing careful attention to accessibility, usability, and responsive behavior. My design practice considers typography, spacing, hierarchy, composition, color, and consistency. I also draw on analytical thinking from Industrial Mathematics to approach interface problems methodically, from understanding a user's needs to refining the details of the finished experience.",
    },
    // State the professional direction and the kind of work Emmanuel aims to contribute.
    {
      title: "Career Objective",
      body: "My objective is to build a progressive career in frontend and React development while continuing to apply my UI/UX and graphic design skills. I want to contribute to teams that create responsive, accessible, and maintainable digital products, and to take on work that connects thoughtful design with reliable implementation. As I grow, I aim to deepen my technical expertise, learn from collaborative projects, and deliver interfaces that are clear, useful, and visually considered across devices.",
    },
    // Separate the present mission from the longer-term professional vision.
    {
      title: "Mission and Vision",
      body: "My mission is to create modern, accessible, user-focused digital experiences that help people understand information, complete tasks, and connect with the services they need. I bring development and design together so that an interface is both practical and coherent. My vision is to grow into a trusted software and design professional, contribute to meaningful products, and keep improving through practice, feedback, and collaboration. I want each project to reflect care for its users as well as the goals of the people who build it.",
    },
    // Connect the documented education and practical design experience without adding unsupported claims.
    {
      title: "Background",
      body: "My background combines a B.Sc. in Industrial Mathematics, an Advanced Diploma in Software Engineering from Aptech Computer Education, and practical graphic design experience. Mathematics strengthened my analytical approach to solving problems, while software engineering education gave me a foundation for building digital products. Graphic design experience developed my attention to visual communication, composition, and brand consistency. Together, these areas inform how I work: I consider the structure behind an interface, the way it looks, and how clearly it supports the person using it.",
    },
  ],

  certificates: [
    "Advanced Diploma in Software Engineering (Distinction) — Aptech Computer Education",
    "Graphic Designing with Adobe Graphic Design Software(s) — Yumarib Concept",
    "B.Sc. Industrial Mathematics — Applied & Computational Mathematics Option, Second Class Lower Division",
  ],

  languages: ["English — Professional/Fluent", "Yoruba — Professional/Fluent"],

  // Keep exactly three groups to match the planned Skills section.
  skillsMarquees: [
    {
      title: "Frontend Development",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "TypeScript",
        "Vue.js",
        "Next.js",
        "Angular",
        "jQuery",
        "REST APIs",
        "Bootstrap",
        "Tailwind CSS",
        "Sass",
      ],
    },
    {
      title: "Design",
      items: [
        "UI/UX Design",
        "Wireframing",
        "Prototyping",
        "Figma",
        "Adobe Photoshop",
        "CorelDRAW",
        "Canva",
        "Brand Identity",
        "Typography",
        "Color Theory",
        "Visual Hierarchy",
      ],
    },
    {
      title: "Tools and Foundations",
      items: [
        "Python",
        "Node.js",
        "Git",
        "GitHub",
        "Netlify",
        "Vercel",
        "Visual Studio Code",
        "Responsive Design",
        "Accessibility Awareness",
        "Web Performance",
      ],
    },
  ],

  services: [
    {
      title: "Responsive Website Development",
      description:
        "Create mobile-first website layouts that adapt across phones, tablets, and desktop screens.",
    },
    {
      title: "Frontend Development",
      description:
        "Build interactive interfaces with semantic structure and reusable, component-based UI.",
    },
    {
      title: "UI/UX Design",
      description:
        "Plan user flows, wireframes, and interface layouts with clear hierarchy and usability in mind.",
    },
    {
      title: "Landing Page Design",
      description:
        "Organize page content and visual hierarchy around a clear audience and business goal.",
    },
    {
      title: "Brand Identity Design",
      description:
        "Develop logo, color, and visual identity materials to support consistent brand presentation.",
    },
    {
      title: "Graphic Design",
      description:
        "Create digital and print materials using typography, color, layout, and composition.",
    },
  ],

  projects: [
    {
      title: "VS4 Autos",
      summary: "Mobile mechanic service based in the UK.",
      favorite: true,
      verificationNeeded: true,
      technologies: [],
      caseStudyUrl: null,
      liveUrl: null,
      githubUrl: null,
    },
    {
      title: "SecureFlow Hosting",
      summary: "Web hosting company website concept.",
      favorite: false,
      verificationNeeded: true,
      technologies: [],
      caseStudyUrl: null,
      liveUrl: null,
      githubUrl: null,
    },
    {
      title: "MyForecast",
      summary: "Weather and information interface concept.",
      favorite: false,
      verificationNeeded: true,
      technologies: [],
      caseStudyUrl: null,
      liveUrl: null,
      githubUrl: null,
    },
  ],

  strengths: [
    {
      title: "Creative problem solving",
      description:
        "Brings analytical thinking from Industrial Mathematics together with practical software engineering and graphic design experience.",
    },
    {
      title: "Analytical and critical thinking",
      description:
        "Uses analytical thinking from an Industrial Mathematics background when approaching digital work.",
    },
    {
      title: "Attention to detail",
      description:
        "Applies typography, spacing, hierarchy, composition, color, usability, and consistency to digital experiences.",
    },
    {
      title: "User-centered mindset",
      description:
        "Understands the audience, information needs, goals, and constraints before choosing a structure or visual direction.",
    },
    {
      title: "Effective communication",
      description:
        "Values clear communication, constructive feedback, and collaboration.",
    },
    {
      title: "Adaptability and continuous learning",
      description:
        "Incorporates feedback, adapts to changing requirements, and values continuous learning.",
    },
  ],

  philosophy: [
    {
      title: "People and purpose first",
      description:
        "Understand the audience, information needs, goals, and constraints before choosing a structure or visual direction.",
    },
    {
      title: "Clarity in visual design",
      description:
        "Use typography, spacing, contrast, alignment, and hierarchy to make information easier to understand.",
    },
    {
      title: "Responsive and accessible by default",
      description:
        "Consider different screen sizes, semantic structure, readable content, and keyboard access throughout the work.",
    },
    {
      title: "Maintainable implementation",
      description:
        "Use organized styles, reusable components, and understandable code to make products easier to extend.",
    },
    {
      title: "Performance and quality",
      description:
        "Consider browser behavior, accessibility, performance, and edge cases during development and review.",
    },
  ],

  workflow: [
    {
      number: "01",
      title: "Discover",
      description:
        "Understand requirements, users, constraints, content, goals, and success criteria.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "Organize content, navigation, user journeys, wireframes, and responsive states.",
    },
    {
      number: "03",
      title: "Design",
      description:
        "Develop hierarchy through typography, spacing, color, components, and consistent design rules.",
    },
    {
      number: "04",
      title: "Build",
      description:
        "Translate designs into responsive interfaces with semantic structure and maintainable patterns.",
    },
    {
      number: "05",
      title: "Validate",
      description:
        "Review device and browser behavior, keyboard interaction, accessibility, and performance.",
    },
    {
      number: "06",
      title: "Improve",
      description:
        "Review the finished product, incorporate feedback, deploy, and plan future improvements.",
    },
  ],

  careerTimeline: [
    {
      // Identify this record as education for the About carousel.
      category: "education",
      period: "October 2019 – September 2025",
      title: "B.Sc. Industrial Mathematics",
      organization: "University of Lagos (UNILAG), Akoka, Lagos",
      description:
        "Applied & Computational Mathematics Option; Second Class Lower Division.",
    },
    {
      // Identify this record as education for the About carousel.
      category: "education",
      period: "June 2020 – December 2023",
      title: "Advanced Diploma in Software Engineering (ADSE)",
      organization: "Aptech Computer Education, Lagos",
      description: "Completed with Distinction.",
    },
    {
      // Keep the full work summary grounded in the supplied professional profile.
      category: "experience",
      period: "October 2020 – December 2025",
      title: "Graphic Design Intern / Junior Graphic Designer",
      organization: "Yumarib Concept — Shomolu, Lagos, Nigeria",
      description:
        "Designed digital and print campaign materials, including flyers, brochures, posters, banners, business cards, advertisements, and social media graphics. Collaborated with senior designers on branding, promotional, and web design projects, and produced website banners, icons, illustrations, and other digital assets. Applied typography, color theory, layout, composition, and visual hierarchy. Managed multiple assignments to deadlines, incorporated feedback, and adapted designs to changing requirements. Developed practical experience in client communication, constructive criticism, collaboration, and visual problem-solving.",
    },
    {
      // Retain the ongoing development entry as its own category.
      category: "learning",
      period: "Ongoing",
      title: "Learning and Growing",
      organization: "Independent professional development",
      description:
        "Continuing to develop practical skills across frontend development, UI/UX design, and graphic design through hands-on learning and project work.",
    },
  ],

  // No approved testimonial copy or author photos were supplied.
  testimonials: [] as PortfolioContent["testimonials"],

  // Keep these counts aligned with the profile facts shown below.
  statistics: [
    {
      value: 3,
      label: "Professional areas",
      context: "Frontend development, UI/UX design, and graphic design.",
    },
    {
      value: 2,
      label: "Qualifications",
      context:
        "B.Sc. in Industrial Mathematics and Advanced Diploma in Software Engineering.",
    },
    {
      value: 2,
      label: "Languages",
      context: "English and Yoruba.",
    },
  ],

  // Add answers only when they can be supported by supplied information.
  faqs: [
    {
      question: "What services do you offer?",
      answer:
        "Responsive website development, frontend development, UI/UX design, landing page design, brand identity design, and graphic design.",
    },
    {
      question: "What work arrangements are you available for?",
      answer: "Freelance, remote, contract, and full-time opportunities.",
    },
    {
      question: "Where are you based?",
      answer: "Lagos, Nigeria.",
    },
    {
      question: "How can I discuss a project with you?",
      answer:
        "You can reach me by email at eolusoga2@gmail.com or through the WhatsApp contact button on this page.",
    },
    {
      question: "Can I view or download your CV?",
      answer:
        "Yes. Use the Preview CV button in the Hero section to open the resume viewer, where you can view the PDF, open it in a new tab, or download it.",
    },
    {
      question: "Which projects are featured?",
      answer:
        "The featured projects are VS4 Autos, SecureFlow Hosting, and MyForecast. Project links, technology lists, and additional details are still being confirmed.",
    },
  ],

  seo: {
    title: "Emmanuel Olusoga Akinola | Frontend Developer",
    description:
      "Portfolio of Emmanuel Olusoga Akinola, a frontend developer with experience in React, UI/UX design, and graphic design.",
    canonicalUrl: "https://emmanuel-804.netlify.app",
    pages: {
      projects: {
        title: "Projects | Emmanuel#804",
        description:
          "Selected frontend, UI/UX, and graphic design projects from Emmanuel#804’s portfolio.",
      },
      contact: {
        title: "Contact | Emmanuel#804",
        description:
          "Contact Emmanuel#804 in Lagos, Nigeria about frontend development, UI/UX design, or graphic design.",
      },
    },
    openGraphLocale: "en_NG",
    twitterCreator: "@eolusoga2",
  },

  // Keep the social card's visible copy editable in the shared portfolio config.
  socialPreview: {
    eyebrow: "PORTFOLIO",
    specialties: "React.js · UI/UX design · Graphic design",
    highlights: [
      "Responsive interfaces",
      "User-focused design",
      "Visual communication",
    ],
  },

  contactOutro: {
    eyebrow: "A little spark",
    title: "Got a good idea?",
    message:
      "Big plans, tiny details, or a “what if?”—let’s start with a conversation.",
    actionLabel: "Send the first hello",
    emailSubject: "Let's build something together",
  },

  footer: {
    message:
      "Frontend and React.js development shaped by work in UI/UX and graphic design, supported by an analytical foundation in Industrial Mathematics. I bring structure, visual care, and a steady focus on responsive, accessible experiences—from the first sketch through the details that make a product feel complete.",
    termsLabel: "Terms and Conditions",
    privacyLabel: "Privacy Policy",
    contactLabel: "Contact",
    socialsLabel: "Social profiles",
    legalLabel: "Legal information",
    emailLabel: "Email Emmanuel",
    phoneLabel: "Call Emmanuel at {phone}",
    whatsappLabel: "Message Emmanuel on WhatsApp",
    whatsappTitle: "WhatsApp",
    resumeLabel: "Open résumé PDF in a new tab",
    resumeTitle: "Open résumé",
    whatsappMessage: "Hi Emmanuel, I’d like to discuss a project.",
  },

  loadingScreen: {
    minimumDurationMs: 2200,
    eyebrow: "Portfolio",
    title: "Preparing the experience",
    message: "Loading portfolio content and interface…",
  },

  navigation: {
    brandHref: "/#home",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    panelHeading: "Navigation",
    openLabel: "Open navigation menu",
    closeLabel: "Close navigation menu",
    items: [
      { label: "About", href: "/#about" },
      { label: "Skills", href: "/#skills" },
      { label: "Services", href: "/#services" },
      { label: "Projects", href: "/#projects" },
      { label: "Why Work With Me", href: "/#why-work-with-me" },
      { label: "Development Philosophy", href: "/#development-philosophy" },
      { label: "Workflow", href: "/#workflow" },
      { label: "Statistics", href: "/#statistics" },
      { label: "Career Journey", href: "/#career-journey" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/contact" },
    ],
  },

  contactPage: {
    eyebrow: "Contact",
    title: "Let’s talk about your project",
    intro: "Send a message or contact me through one of the channels below.",
    form: {
      nameLabel: "Name",
      emailLabel: "Email",
      serviceLabel: "Service",
      servicePlaceholder: "Select a service",
      messageLabel: "Message",
      submitLabel: "Prepare email draft",
      notice:
        "Your email app should open with a draft. Send it there to complete your message.",
    },
    details: {
      ariaLabel: "Other contact details",
      emailLabel: "Email",
      phoneLabel: "Phone",
      secondaryPhoneLabel: "Second phone / WhatsApp",
      whatsappLabel: "WhatsApp",
      whatsappAction: "Start a conversation",
      locationLabel: "Location",
      socialsLabel: "Social links",
    },
    emailDraft: {
      subjectPrefix: "Portfolio inquiry from",
      nameLabel: "Name",
      emailLabel: "Email",
      serviceLabel: "Service",
      whatsappMessage: "Hi Emmanuel, I’d like to discuss a project.",
    },
  },

  hero: {
    availabilityPrefix: "Available for",
    roleLead: "I work as a ",
    contactAction: "Contact Me",
    resumePreviewAction: "Preview CV",
    projectsAction: "View Projects",
    cvLabel: "Curriculum Vitae",
    openResumeLabel: "Open in new tab",
    downloadResumeLabel: "Download PDF",
    closeResumeLabel: "Close",
    cvFrameTitlePrefix: "CV preview for",
    typingDelays: {
      deleteCharacterMs: 45,
      completedTitleMs: 1300,
      typeCharacterMs: 85,
    },
  },

  aboutSection: {
    eyebrow: "About Me",
    title: "Design thinking meets frontend development.",
    carouselLabel: "About Emmanuel",
    slidePositionLabel: "{current} of {total}: {title}",
    previousSlideLabel: "Previous slide",
    nextSlideLabel: "Next About slide",
    indicatorGroupLabel: "Choose an About slide",
    indicatorLabel: "Show {title}",
    experienceSlideTitle: "Experience",
    educationSlideTitle: "Education",
    certificatesLanguagesSlideTitle: "Certificates and Languages",
    languageListPrefix: "Languages:",
  },

  skillsSection: {
    eyebrow: "Skills & toolkit",
    title: "The tools behind the work",
    intro:
      "Frontend technologies, design practices, and development tools from my professional background.",
  },

  servicesSection: {
    eyebrow: "What I do",
    title: "Services",
    intro:
      "Support across frontend development, user experience, and visual design.",
    numberDigits: 2,
  },

  projectsSection: {
    eyebrow: "Selected work",
    title: "Projects",
    intro: "A selection of projects from my portfolio.",
    previewUnavailableLabel: "Visual preview not supplied",
    featuredLabel: "Featured",
    verificationLabel: "Details to confirm",
    technologyUnavailableLabel: "Technology details not provided",
    caseStudyLabel: "Case study",
    liveProjectLabel: "Live project",
    sourceCodeLabel: "Source code",
    linksUnavailableLabel: "Project links not provided",
    footerPrompt: "Would you like to see more work?",
    openShowcaseLabel: "Open project showcase",
    requestPortfolioLabel: "Request the full portfolio",
    portfolioRequestMessage: "Hi Emmanuel, please share your full portfolio.",
  },

  whyWorkSection: {
    eyebrow: "Working together",
    title: "Why Work With Me",
    intro:
      "A mix of analytical thinking, design experience, and a focus on useful digital experiences.",
    numberDigits: 2,
    accordionName: "why-work-items",
  },

  philosophySection: {
    eyebrow: "How I work",
    title: "Development Philosophy",
    intro:
      "Purpose, clarity, accessibility, maintainability, and quality guide my approach to digital work.",
    numberDigits: 2,
  },

  workflowSection: {
    eyebrow: "From brief to delivery",
    title: "Workflow",
    introTemplate:
      "A {count}-step process, from understanding requirements to reviewing and improving the finished work.",
  },

  statisticsSection: {
    eyebrow: "At a glance",
    title: "By the numbers",
    numberLocale: "en",
  },

  careerJourneySection: {
    eyebrow: "Education & work",
    title: "Career Journey",
    intro:
      "Education and professional experience from the supplied portfolio history.",
    markerDigits: 2,
  },

  testimonialSection: {
    eyebrow: "Feedback",
    title: "Testimonials",
    emptyTitle: "This space is ready for feedback.",
    emptyMessage:
      "Testimonials will appear here when approved feedback is available.",
    contactAction: "Get in touch",
    contactHref: "/contact",
    carouselLabel: "Client and collaborator testimonials",
    previousLabel: "Previous testimonial",
    nextLabel: "Next testimonial",
    indicatorGroupLabel: "Choose a testimonial",
    indicatorLabelTemplate: "Show testimonial from {author}",
    slidePositionTemplate: "{current} of {total}",
    portraitAltTemplate: "Portrait of {author}",
  },

  faqSection: {
    eyebrow: "Questions",
    title: "Frequently Asked Questions",
    intro: "Details about my services, availability, and portfolio.",
    accordionName: "faq-items",
  },

  // Keep the Home CTA copy and contact destination editable in portfolio content.
  homeCallToActionSection: {
    eyebrow: "Next step",
    title: "Ready to make something useful?",
    message:
      "Have a project, product idea, or design challenge in mind? Let’s talk through what you need and how I can help bring it to life.",
    actionLabel: "Tell me about your project",
    actionHref: "/contact",
  },

  notFoundPage: {
    watermark: "404",
    eyebrow: "Route not found",
    codeLabel: "404 error",
    title: "We couldn’t find that page.",
    message:
      "The address may be incorrect, or the page may have moved. Choose somewhere below to get back on track.",
    navigationLabel: "Where to go next",
    homeLabel: "Back to home",
    homeHref: "/",
    projectsLabel: "Explore projects",
    projectsHref: "/projects",
    contactLabel: "Contact Emmanuel",
    contactHref: "/contact",
    hint: "Check the URL for a typo, or use one of the links above.",
    metadataTitle: "Page Not Found | Emmanuel#804",
    metadataDescription: "The page you requested could not be found.",
  },

  floatingControls: {
    themeStorageKey: "emmanuel804-theme",
    themeLabelTemplate: "Switch to {theme} theme",
    whatsappLabel: "Contact Emmanuel on WhatsApp",
    whatsappMessage: "Hi Emmanuel, I’d like to discuss working with you.",
    backToTopLabelTemplate: "Back to top, {progress}% scrolled",
    backToTopThresholdPercent: 0.5,
  },

  backgroundEffects: {
    ornamentSymbols: ["✦", "◇", "⌘", "⬡", "△", "✧", "◉", "↗", "⌁", "⬟", "▦"],
  },
} satisfies PortfolioContent;
