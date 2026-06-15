import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Raleway } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AIAgent } from "@/components/layout/AIAgent";
import { site } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#15191D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} | Architecture & Project Delivery Practice in Abuja, Nigeria`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.legalName,
  category: "business",
  creator: site.legalName,
  publisher: site.legalName,
  keywords: [
    "architecture firm in Abuja",
    "architectural design Abuja",
    "physical planning Nigeria",
    "project management and contract administration Abuja",
    "interior architecture Abuja",
    "campus and institutional planning Nigeria",
    "design and project delivery practice",
    "P4 Studio Limited",
  ],
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: site.legalName,
    title: `${site.shortName} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} | ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.legalName,
  alternateName: site.shortName,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  slogan: site.tagline,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/opengraph-image.png`,
  priceRange: "₦₦",
  currenciesAccepted: "NGN",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Kurudu, Abuja",
    addressRegion: site.address.region,
    addressCountry: "NG",
  },
  areaServed: site.serviceAreas.map((a) => ({ "@type": "City", name: a })),
  sameAs: [
    site.socials.instagram,
    site.socials.facebook,
    site.socials.tiktok,
    site.socials.youtube,
  ],
  knowsAbout: [
    "Architectural Design",
    "Physical Planning",
    "Project Management",
    "Contract Administration",
    "Interior Architecture",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${raleway.variable} ${inter.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <AIAgent />
      </body>
    </html>
  );
}
