import type { Metadata } from "next";
import { Suspense } from "react";
import { Marcellus, Figtree } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import HideOnAdmin from "../components/HideOnAdmin";
import { siteUrl } from "../data/site";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const description =
  "Made-to-measure tailoring, school uniforms and our own clothing line at Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nyarumba Outfitters | Tailoring, School Uniforms and Clothing Line",
  description,
  openGraph: {
    siteName: "Nyarumba Outfitters",
    title: "Nyarumba Outfitters",
    description,
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyarumba Outfitters",
    description,
  },
};

const businessListing = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Nyarumba Outfitters",
  description,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/logo.png`,
  telephone: "+254725640405",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Crescent Business Stalls, Uhuru Market, Shop B12",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "07:00",
    closes: "19:00",
  },
  sameAs: [
    "https://www.instagram.com/nyarumba_outfitters",
    "https://www.tiktok.com/@nyarumba_outfitters",
    "https://www.facebook.com/nyarumba_outfitters",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${figtree.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessListing).replace(/</g, "\\u003c"),
          }}
        />
        <Suspense fallback={null}>
          <HideOnAdmin>
            <Header />
          </HideOnAdmin>
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <HideOnAdmin>
            <Footer />
            <WhatsAppButton />
          </HideOnAdmin>
        </Suspense>
      </body>
    </html>
  );
}
