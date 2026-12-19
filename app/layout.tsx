import type { Metadata, Viewport } from "next";
import { Syne, JetBrains_Mono, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { GlobalUI } from "@/components/global-ui";
import { EMAIL } from "@/lib/site";

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });
const chakra = Chakra_Petch({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-chakra", display: "swap" });

const description =
  "ARK Systems LLC builds high-performance websites, web applications, and online stores for businesses across Sterling Heights, MI and beyond. Drone recording and smart home setup are available too.";

const TITLE = "ARK Systems";

// Tells search engines what the business is and where, in the format they read directly.
const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ARK Systems LLC",
  url: "https://ark-techsystems.com",
  email: EMAIL,
  logo: "https://ark-techsystems.com/logo.png",
  image: "https://ark-techsystems.com/logo.png",
  description,
  address: { "@type": "PostalAddress", addressLocality: "Sterling Heights", addressRegion: "MI", addressCountry: "US" },
  areaServed: { "@type": "City", name: "Sterling Heights" },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ark-techsystems.com"),
  title: TITLE,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "ARK Systems",
    title: TITLE,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ARK Systems" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060A0F",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${jetbrains.variable} ${chakra.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
        <GlobalUI />
        {children}
      </body>
    </html>
  );
}
