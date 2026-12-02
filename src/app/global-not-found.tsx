import type { Metadata } from "next";
import { Google_Sans_Flex, Montserrat, Poppins } from "next/font/google";
import { portfolioContent } from "@/content/portfolio";
import NotFoundPage from "@/components/NotFoundPage/NotFoundPage";
import "./globals.css";

// Keep the global not-found layout on the same font fallback configuration.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  weight: "variable",
  adjustFontFallback: false,
});

// Register the same About display font in the global not-found layout.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: "600",
});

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
      className={`${googleSansFlex.variable} ${poppins.variable} ${montserrat.variable}`}
    >
      <body>
        <NotFoundPage />
      </body>
    </html>
  );
}
