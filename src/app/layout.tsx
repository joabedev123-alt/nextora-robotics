import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import { isOfficialUrl, siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space",
});

const title = "Industrial Automation & Robotics Integration | Nextora Robotics";
const description =
  "Florida-based industrial automation and engineering services for U.S. manufacturers. Explore robotics integration, PLC programming, machine vision, and smart manufacturing.";

const indexable =
  process.env.NEXT_PUBLIC_SITE_ENV === "production" && isOfficialUrl(siteConfig.officialUrl);

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  maximumScale: 5,
  themeColor: "#0C1728",
};

export const metadata: Metadata = {
  title,
  description,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  ...(isOfficialUrl(siteConfig.officialUrl)
    ? {
        metadataBase: new URL(siteConfig.officialUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title,
    description,
    locale: "en_US",
    type: "website",
    siteName: siteConfig.name,
    ...(isOfficialUrl(siteConfig.officialUrl) ? { url: siteConfig.officialUrl } : {}),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <link rel="preload" as="image" href="/images/hero-desktop.webp" media="(min-width: 768px)" />
        <link rel="preload" as="image" href="/images/hero-mobile.webp" media="(max-width: 767px)" />
        {children}
      </body>
    </html>
  );
}
