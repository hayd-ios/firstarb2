import Link from "next/link";
import Hero from "./components/hero";
import StatsSection from "./components/stats-section";
import ServicesSection from "./components/services-section";
import TrustSection from "./components/trust-section";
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
        <StatsSection />
        <ServicesSection />
        <div className="bg-white">
          <div className="max-w-[1600px] mx-auto px-8 py-16 text-center">
            <p className="text-lg text-gray-600">
              Based just outside the town and working across it every week — read
              more about our work as a{" "}
              <Link href="/tree-surgeon-cheltenham" className="text-green-600 hover:text-green-700 font-medium">
                tree surgeon in Cheltenham
              </Link>
              .
            </p>
          </div>
        </div>
        <TrustSection />
        <FAQSection />
        <ContactSection />
       </main>
    </div>
  );
}
