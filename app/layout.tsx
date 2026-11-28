import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ScrollProgress } from "@/components/scroll-progress";
import { CinematicMotion } from "@/components/cinematic-motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const description = "Geevishman Group is a diversified Indian business group delivering technology, printing, education, agriculture, trade, logistics, engineering, infrastructure, and creative solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Building Businesses. Empowering Industries.`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  keywords: ["Geevishman Group", "Indian business group", "IT services", "AI infrastructure", "business solutions", "logistics", "infrastructure"],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} | Building Businesses. Empowering Industries.`,
    description: "A future-ready diversified business group delivering practical excellence across industries.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: "Building businesses. Empowering industries. Creating tomorrow.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/brand/geevishman-icon.png", shortcut: "/brand/geevishman-icon.png", apple: "/brand/geevishman-icon.png" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/geevishman-icon.png`,
      description,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <CinematicMotion>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </CinematicMotion>
      </body>
    </html>
  );
}
