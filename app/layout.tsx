import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const instrument = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rl-construction.vercel.app"),
  title: "R L Construction & Property Maintenance · Yeovil",
  description:
    "Fencing, brickwork, patios, driveways and property maintenance in Yeovil and South Somerset. Call 07808 905661.",
  openGraph: {
    title: "R L Construction & Property Maintenance · Yeovil",
    description:
      "Fencing, brickwork, patios, driveways and property maintenance in Yeovil and South Somerset. Call 07808 905661.",
    type: "website",
    locale: "en_GB",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://rl-construction.vercel.app/#business",
  name: "R L Construction & Property Maintenance",
  description:
    "Fencing, brickwork, patios, driveways and property maintenance in Yeovil and South Somerset.",
  telephone: "+44 7808 905661",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shepherd Ct",
    addressLocality: "Yeovil",
    postalCode: "BA21 3FZ",
    addressRegion: "Somerset",
    addressCountry: "GB",
  },
  areaServed: "Yeovil and South Somerset",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${instrument.variable} ${GeistSans.variable}`}>
      <body className="bg-limewash text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
