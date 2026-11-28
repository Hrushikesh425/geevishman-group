import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ScrollProgress } from "@/components/scroll-progress";
import { CinematicMotion } from "@/components/cinematic-motion";

export const metadata: Metadata = {
  metadataBase: new URL("https://geevishmangroup.com"),
  title: {
    default: "Geevishman Group | Building Businesses. Empowering Industries.",
    template: "%s | Geevishman Group",
  },
  description: "Geevishman Group is a diversified Indian business group delivering technology, printing, education, agriculture, trade, logistics, engineering, infrastructure, and creative solutions.",
  keywords: ["Geevishman Group", "Indian business group", "IT services", "AI infrastructure", "business solutions", "logistics", "infrastructure"],
  openGraph: {
    title: "Geevishman Group | Building Businesses. Empowering Industries.",
    description: "A future-ready diversified business group delivering practical excellence across industries.",
    url: "https://geevishmangroup.com",
    siteName: "Geevishman Group",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geevishman Group",
    description: "Building businesses. Empowering industries. Creating tomorrow.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/brand/geevishman-icon.png", shortcut: "/brand/geevishman-icon.png", apple: "/brand/geevishman-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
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
