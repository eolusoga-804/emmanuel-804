import type { Metadata } from "next";
import Script from "next/script";
import { Google_Sans_Flex, Montserrat, Poppins } from "next/font/google";
import { portfolioContent } from "@/content/portfolio";
import NotFoundPage from "@/components/NotFoundPage/NotFoundPage";
import "./globals.css";

// Keep the global 404 layout consistent with the site's body font.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  weight: "variable",
  adjustFontFallback: false,
});

// Register Montserrat for the shared identity styling.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: "600",
});

// Register Poppins for page headings.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioContent.seo.canonicalUrl),
  title: portfolioContent.notFoundPage.metadataTitle,
  description: portfolioContent.notFoundPage.metadataDescription,
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${googleSansFlex.variable} ${poppins.variable} ${montserrat.variable}`}
    >
      <body>
        {/* Restore the visitor's saved theme before the page becomes interactive. */}
        <Script id="not-found-theme-init" strategy="beforeInteractive">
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
        <NotFoundPage />
      </body>
    </html>
  );
}
