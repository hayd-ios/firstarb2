// The page in this folder is a client component, so its metadata lives here.

export const metadata = {
  title: "Free Tree Surgery Quote",
  description:
    "Ask First Arb for a free, no-obligation tree surgery quote in Cheltenham, Gloucester, Tewkesbury, Stroud, Cirencester or the Cotswolds. We come and look, then agree the price before any work starts.",
  alternates: { canonical: "/quote" },
  openGraph: {
    title: "Free Tree Surgery Quote | First Arb",
    description:
      "Ask First Arb for a free, no-obligation tree surgery quote in Cheltenham, Gloucester, Tewkesbury, Stroud, Cirencester or the Cotswolds. We come and look, then agree the price before any work starts.",
    url: "https://www.firstarb.co.uk/quote",
    siteName: "First Arb Tree Services",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "First Arb tree surgery work in Gloucestershire" }],
  },
}

export default function Layout({ children }) {
  return children
}
