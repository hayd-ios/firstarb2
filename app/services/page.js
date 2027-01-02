import Link from 'next/link'
import Image from 'next/image'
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
      <div className="bg-gray-50 pt-[156px] md:pt-[300px]">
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

            {/* Wood Chip — sold by the truck load, no detail page */}
            <div className="group bg-gray-50 rounded-3xl overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/20 transition-colors z-10"></div>
                <Image
                  src="/assets/seo/google-08-climber-forst-chipper.jpg"
                  alt="First Arb Först chipper producing wood chip during tree work"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-normal text-gray-900 mb-4">
                  Wood Chip
                </h2>
                <p className="text-gray-600 mb-6">
                  We sell wood chip by the truck load, delivered locally for £90.
                  Ideal for mulching beds, paths and chicken runs — just give us a
                  ring to arrange a drop.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Truck load, delivered locally — £90
                  </li>
                  <li className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Fresh chip from our own tree work
                  </li>
                  <li className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Mulching beds, paths and chicken runs
                  </li>
                </ul>
                <div className="mt-8">
                  <a
                    href="tel:01452904720"
                    className="flex items-center text-green-600 font-medium hover:text-green-700"
                  >
                    Call 01452 904720
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Protected Trees */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 pb-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">
              Is your tree protected?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              If your tree has a Tree Preservation Order (TPO) or stands in a conservation
              area, it needs the council&apos;s permission before any work is done. We check
              the status of your tree and submit the application for you, free of charge.{' '}
              <Link href="/tpo-conservation-area-applications" className="text-green-600 hover:text-green-700">
                How TPO and conservation area applications work
              </Link>
            </p>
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