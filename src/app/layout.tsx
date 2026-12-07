import Script from "next/script";
import { portfolioContent } from "@/content/portfolio";
import { createPageMetadata } from "@/content/metadata";
import { Google_Sans_Flex, Montserrat, Poppins } from "next/font/google";
import LoadingScreen from "@/components/LoadingScreen/LoadingScreen";
import BackgroundEffects from "@/components/BackgroundEffects/BackgroundEffects";
import FloatingControls from "@/components/FloatingControls/FloatingControls";
import SiteNavigation from "@/components/SiteNavigation/SiteNavigation";
import WebsiteGuide from "@/components/WebsiteGuide/WebsiteGuide";

import "aos/dist/aos.css";
import AOSProvider from "@/components/AOSProvider/AOSProvider";

import "./globals.css";

// Skip fallback-metric lookup because Next.js has no metrics for this font.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  weight: "variable",
  adjustFontFallback: false,
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Load Montserrat at weight 600 for the name in the About section.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: "600",
});

export const metadata = createPageMetadata();

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioContent.identity.fullName,
  url: portfolioContent.seo.canonicalUrl,
  jobTitle: portfolioContent.identity.primaryTitle,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: portfolioContent.contact.links.flatMap((link) =>
    link.href ? [link.href] : [],
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Let Next.js manage smooth scrolling during route transitions.
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${googleSansFlex.variable} ${poppins.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {`// Read the visitor's local hour to select a first-visit theme.
          const localHour = new Date().getHours();
          const timeBasedTheme =
            localHour >= 18 || localHour < 6 ? "dark" : "light";

          try {
            // Keep an explicit saved theme choice as the priority.
            const savedTheme = localStorage.getItem("${portfolioContent.floatingControls.themeStorageKey}");
            const selectedTheme =
              savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : timeBasedTheme;

            // Apply the saved or time-based theme before the page hydrates.
            document.documentElement.dataset.theme = selectedTheme;
          } catch {
            // Use local time when browser storage is unavailable.
            document.documentElement.dataset.theme = timeBasedTheme;
          }`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <LoadingScreen />
        <AOSProvider />
        <div className="site-shell">
          <BackgroundEffects />
          <div className="site-shell__content">
            <SiteNavigation />
            {children}
          </div>
          <FloatingControls />
          {/* Keep the site guide available above the shared page content. */}
          <WebsiteGuide />
        </div>
      </body>
    </html>
  );
}
