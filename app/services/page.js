import Link from 'next/link'
import { services } from '@/app/data/services'
import ServiceCard from '@/app/components/service-card'

const areas = [
  ['Cheltenham', '/tree-surgeon-cheltenham'],
  ['Gloucester', '/tree-surgeon-gloucester'],
  ['Tewkesbury', '/tree-surgeon-tewkesbury'],
  ['Stroud', '/tree-surgeon-stroud'],
  ['Cirencester', '/tree-surgeon-cirencester'],
  ['the Cotswolds', '/tree-surgeon-cotswolds'],
]

export const metadata = {
  title: "Tree Surgery Services Cheltenham & Gloucester",
  description:
    "Tree removal, crown reduction and thinning, deadwooding, hedge trimming, emergency tree work and site clearance in Cheltenham, Gloucester and across Gloucestershire. Free quotes — 01452 904720.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Tree Surgery Services Cheltenham & Gloucester | First Arb",
    description:
      "Tree removal, crown reduction and thinning, deadwooding, hedge trimming, emergency tree work and site clearance in Cheltenham, Gloucester and across Gloucestershire. Free quotes — 01452 904720.",
    url: "https://www.firstarb.co.uk/services",
    siteName: "First Arb Tree Services",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "First Arb tree surgery work in Gloucestershire" }],
  },
}

export default function ServicesPage() {
  return (
    <main>
      {/* Hero Section */}
      <div className="bg-gray-50 pt-20">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              Tree Surgery Services in Cheltenham &amp; Gloucester
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              NPTC qualified, fully insured with £5 million public liability cover, and a
              registered waste carrier. Free TPO and conservation-area planning applications,
              free no-obligation quotes, and clearing up is part of every job. Stump grinding
              can be arranged. Click through to learn more about each service.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>

      {/* Areas We Cover */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">Areas We Cover</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {areas.map(([area, href], index) => (
                <span key={href}>
                  <Link href={href} className="text-green-600 hover:text-green-700">
                    Tree surgeon in {area}
                  </Link>
                  {index < areas.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}