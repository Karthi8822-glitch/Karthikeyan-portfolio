import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_INFO } from "@/data/portfolio";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://karthikeyan-portfolio.vercel.app"
  ),
  title: {
    default: "Karthikeyan R. — Aspiring Data Engineer & Full Stack Developer",
    template: "%s | KARTHIKEYAN®",
  },
  description:
    "Portfolio of Karthikeyan R., an Electronics and Communication Engineering student exploring data engineering, software development and full stack web experiences.",
  keywords: [
    "Karthikeyan R",
    "Aspiring Data Engineer",
    "Full Stack Developer",
    "SNS College of Technology",
    "Coimbatore",
    "SQL",
    "Python",
    "NEXUS Smart Blind Stick",
    "QueryTrail",
    "ETL Pipeline",
    "SQLite",
    "BREW & BEAN",
    "E-Commerce Web Development",
  ],
  authors: [{ name: SITE_INFO.fullName }],
  creator: SITE_INFO.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Karthikeyan R. — Aspiring Data Engineer & Full Stack Developer",
    description:
      "Portfolio of Karthikeyan R., an Electronics and Communication Engineering student exploring data engineering, software development and full stack web experiences.",
    siteName: SITE_INFO.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthikeyan R. — Aspiring Data Engineer & Full Stack Developer",
    description:
      "Portfolio of Karthikeyan R., an Electronics and Communication Engineering student exploring data engineering, software development and full stack web experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_INFO.legalName,
    alternateName: SITE_INFO.brand,
    jobTitle: SITE_INFO.role,
    email: `mailto:${SITE_INFO.email}`,
    telephone: SITE_INFO.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "SNS College of Technology",
    },
    sameAs: [SITE_INFO.linkedin, SITE_INFO.github],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div aria-hidden="true" className="film-grain" />
        <Preloader />
        <SmoothScroll />
        <CustomCursor />
        <Navbar />
        <main id="main-content">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
