import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// No canonical here on purpose: Next.js metadata merging would make every
// page inherit it. Each route sets its own title, description and canonical.
export const metadata = {
  metadataBase: new URL("https://www.firstarb.co.uk"),
  title: {
    default: "Tree Surgeon Cheltenham & Gloucester | First Arb",
    template: "%s | First Arb",
  },
  description:
    "Local tree surgeons in Cheltenham and Gloucester. Tree removal, crown work, hedges, deadwooding and emergency work. Free quotes — call 01452 904720.",
  authors: [{ name: "First Arb Tree Services" }],
  creator: "First Arb Tree Services",
  publisher: "First Arb Tree Services",
  openGraph: {
    title: "Tree Surgeon Cheltenham & Gloucester | First Arb",
    description:
      "Local tree surgeons in Cheltenham and Gloucester. Tree removal, crown work, hedges, deadwooding and emergency work. Free quotes — call 01452 904720.",
    siteName: "First Arb Tree Services",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "First Arb tree surgery work in Gloucestershire",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tree Surgeon Cheltenham & Gloucester | First Arb",
    description:
      "Local tree surgeons in Cheltenham and Gloucester. Tree removal, crown work, hedges, deadwooding and emergency work. Free quotes — call 01452 904720.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "x_VunEnlIEUy8upPQHM12s-_GfmmjwwtwdNwGxg9x7k",
  },
};

// LocalBusiness schema. Deliberately no aggregateRating (self-serving review
// markup), no geo coordinates until taken from the actual Google Business
// Profile pin, and no opening hours until one set of hours is settled.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.firstarb.co.uk/#business",
  name: "First Arb Tree Services",
  url: "https://www.firstarb.co.uk",
  image: "https://www.firstarb.co.uk/og-image.jpg",
  telephone: "+441452904720",
  email: "trees@firstarb.co.uk",
  foundingDate: "2020-08",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Wood Lane Nursery, Wood Lane, Down Hatherley",
    addressLocality: "Gloucester",
    postalCode: "GL2 9QB",
    addressCountry: "GB",
  },
  areaServed: [
    "Cheltenham",
    "Gloucester",
    "Tewkesbury",
    "Stroud",
    "Cirencester",
    "Cotswolds",
  ],
  priceRange: "££",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <Navbar />
        {children}
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0GR3N4PCCQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0GR3N4PCCQ');
          `}
        </Script>
      </body>
    </html>
  );
}
