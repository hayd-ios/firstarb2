import Hero from "./components/hero";
import TrustStrip from "./components/trust-strip";
import StatsSection from "./components/stats-section";
import ServicesSection from "./components/services-section";
import PhotoBreak from "./components/photo-break";
import TrustSection from "./components/trust-section";
import ReviewsSection from "./components/reviews-section";
import AreasSection from "./components/areas-section";
import BlogSection from "./components/blog-section";
import FAQSection from "./components/faq-section";
import ContactSection from "./components/contact-section";

export const metadata = {
  // Absolute, so the root "%s | First Arb" template is not applied twice.
  title: { absolute: "Tree Surgeon Cheltenham & Gloucester | First Arb" },
  description:
    "Local tree surgeons in Cheltenham and Gloucester. Tree removal, crown work, hedges, deadwooding and emergency work. Free quotes — call 01452 904720.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tree Surgeon Cheltenham & Gloucester | First Arb",
    description:
      "Local tree surgeons in Cheltenham and Gloucester. Tree removal, crown work, hedges, deadwooding and emergency work. Free quotes — call 01452 904720.",
    url: "https://www.firstarb.co.uk",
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
};

export default function Home() {
  return (
    <div className="">
      <main className="">
        <Hero />
        <TrustStrip />
        <StatsSection />
        <ServicesSection />
        <PhotoBreak />
        <TrustSection />
        <ReviewsSection />
        <AreasSection />
        <BlogSection />
        <FAQSection />
        <ContactSection />
       </main>
    </div>
  );
}
