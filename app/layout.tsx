import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { RESUME_DATA } from "@/data/resume";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import AntigravityCanvas from "@/components/three/AntigravityCanvas";
import Preloader from "@/components/ui/Preloader";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import DotNav from "@/components/ui/DotNav";
import CommandPalette from "@/components/ui/CommandPalette";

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

export const viewport: Viewport = {
  themeColor: "#07080F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://asif-portfolio-three.vercel.app"),
  title: `${RESUME_DATA.personal.name} | ${RESUME_DATA.personal.title}`,
  description: `${RESUME_DATA.personal.name} — ${RESUME_DATA.personal.title} in ${RESUME_DATA.personal.location}. ${RESUME_DATA.personal.tagline}`,
  keywords: [
    "MD. ASIF IQBAL",
    "Software Engineer",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Nest.js",
    "AI Engineer",
    "Three.js Portfolio",
    "Antigravity Portfolio",
    "Dhaka Bangladesh",
  ],
  authors: [{ name: RESUME_DATA.personal.name, url: RESUME_DATA.personal.social.portfolio }],
  creator: RESUME_DATA.personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://asif-portfolio-three.vercel.app/",
    title: `${RESUME_DATA.personal.name} | ${RESUME_DATA.personal.title}`,
    description: RESUME_DATA.personal.tagline,
    siteName: `${RESUME_DATA.personal.name} Portfolio`,
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 1000,
        alt: RESUME_DATA.personal.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESUME_DATA.personal.name} | ${RESUME_DATA.personal.title}`,
    description: RESUME_DATA.personal.tagline,
    images: ["/profile.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: RESUME_DATA.personal.name,
    jobTitle: RESUME_DATA.personal.title,
    telephone: RESUME_DATA.personal.phone,
    email: RESUME_DATA.personal.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "Bangladesh",
    },
    url: RESUME_DATA.personal.social.portfolio,
    sameAs: [
      RESUME_DATA.personal.social.linkedin,
      RESUME_DATA.personal.social.github,
    ],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Nest.js",
      "MongoDB",
      "Three.js",
      "Tailwind CSS",
      "Google Gemini AI",
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-[#07080F] text-[#F4F6FF] selection:bg-[#7CF2D4]/20 selection:text-[#7CF2D4] relative`}
      >
        {/* Particle Assembly Preloader (Curtain Lift) */}
        <Preloader />

        {/* Top Scroll Progress Bar */}
        <ScrollProgressBar />

        {/* Right-Side Section Dot Navigation */}
        <DotNav />

        {/* Spotlight Command Palette (Cmd+K) */}
        <CommandPalette />

        <SmoothScroll>
          {/* Subtle noise grain */}
          <div className="noise-bg" aria-hidden="true" />

          {/* Interactive Custom Cursor (desktop only) */}
          <CustomCursor />

          {/* Fixed Fullscreen 3D WebGL Canvas */}
          <AntigravityCanvas />

          {/* Glass Navigation Bar */}
          <Navbar />

          {/* Main Sections Flow */}
          <main className="relative z-10 flex flex-col items-center w-full min-h-screen">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
