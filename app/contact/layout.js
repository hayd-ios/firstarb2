// The page in this folder is a client component, so its metadata lives here.

export const metadata = {
  title: "Contact First Arb Tree Services",
  description:
    "Contact First Arb, tree surgeons in Cheltenham and Gloucester. Free, no-obligation quotes — call 01452 904720, 24/7 emergency mobile 07821 908487, or email trees@firstarb.co.uk.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact First Arb Tree Services | First Arb",
    description:
      "Contact First Arb, tree surgeons in Cheltenham and Gloucester. Free, no-obligation quotes — call 01452 904720, 24/7 emergency mobile 07821 908487, or email trees@firstarb.co.uk.",
    url: "https://www.firstarb.co.uk/contact",
    siteName: "First Arb Tree Services",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "First Arb tree surgery work in Gloucestershire" }],
  },
}

export default function Layout({ children }) {
  return children
}
