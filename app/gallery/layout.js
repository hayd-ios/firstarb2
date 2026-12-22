// The page in this folder is a client component, so its metadata lives here.

export const metadata = {
  title: "Tree Surgery Work in Gloucestershire",
  description:
    "Real First Arb tree surgery work across Cheltenham, Gloucester and Gloucestershire — tree removal, crown work, hedges, emergency work and site clearance.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Tree Surgery Work in Gloucestershire | First Arb",
    description:
      "Real First Arb tree surgery work across Cheltenham, Gloucester and Gloucestershire — tree removal, crown work, hedges, emergency work and site clearance.",
    url: "https://www.firstarb.co.uk/gallery",
    siteName: "First Arb Tree Services",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "First Arb tree surgery work in Gloucestershire" }],
  },
}

export default function Layout({ children }) {
  return children
}
