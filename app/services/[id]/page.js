import { services } from '@/app/data/services'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

// Next.js 15: `params` is a Promise in both generateMetadata and the page.
export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }))
}

export const dynamicParams = false

export async function generateMetadata({ params }) {
  const { id } = await params
  const service = services.find((s) => s.id === id)
  if (!service) return {}

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.id}` },
    openGraph: {
      title: `${service.metaTitle} | First Arb`,
      description: service.metaDescription,
      url: `https://www.firstarb.co.uk/services/${service.id}`,
      siteName: 'First Arb Tree Services',
      locale: 'en_GB',
      type: 'website',
      images: [{ url: service.image, alt: service.alt }],
    },
  }
}

const areas = [
  ['Cheltenham', '/tree-surgeon-cheltenham'],
  ['Gloucester', '/tree-surgeon-gloucester'],
  ['Tewkesbury', '/tree-surgeon-tewkesbury'],
  ['Stroud', '/tree-surgeon-stroud'],
  ['Cirencester', '/tree-surgeon-cirencester'],
  ['the Cotswolds', '/tree-surgeon-cotswolds'],
]

export default async function ServicePage({ params }) {
  const { id } = await params
  const service = services.find((s) => s.id === id)

  if (!service) {
    notFound()
  }

  const others = services.filter((s) => s.id !== service.id)

  // Schema built only from what is visible on this page.
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.metaDescription,
      url: `https://www.firstarb.co.uk/services/${service.id}`,
      provider: { '@id': 'https://www.firstarb.co.uk/#business' },
      areaServed: ['Cheltenham', 'Gloucester', 'Tewkesbury', 'Stroud', 'Cirencester', 'Cotswolds'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.firstarb.co.uk' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.firstarb.co.uk/services' },
        {
          '@type': 'ListItem',
          position: 3,
          name: service.title,
          item: `https://www.firstarb.co.uk/services/${service.id}`,
        },
      ],
    },
  ]

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <div className="bg-gray-50 pt-[196px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <Link
              href="/services"
              className="inline-flex items-center text-green-600 hover:text-green-700 mb-8"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to Services
            </Link>
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              {service.heading}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-normal text-gray-900 mb-6">About This Service</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {service.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-normal text-gray-900 mb-6">What&apos;s Included</h3>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-normal text-gray-900 mb-6">Common Questions</h3>
                <div className="space-y-6">
                  {service.faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-medium text-gray-900 mb-2">{faq.question}</h4>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-normal text-gray-900 mb-6">Areas We Cover</h3>
                <p className="text-gray-600 leading-relaxed">
                  {areas.map(([area, href], index) => (
                    <span key={href}>
                      <Link href={href} className="text-green-600 hover:text-green-700">
                        Tree surgeon in {area}
                      </Link>
                      {index < areas.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
                <h3 className="text-2xl font-normal text-gray-900 mt-12 mb-6">Other Services</h3>
                <p className="text-gray-600 leading-relaxed">
                  {others.map((other, index) => (
                    <span key={other.id}>
                      <Link href={`/services/${other.id}`} className="text-green-600 hover:text-green-700">
                        {other.title}
                      </Link>
                      {index < others.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div>
              <div className="sticky top-8">
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-8">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="bg-gray-50 rounded-3xl p-8">
                  <h3 className="text-xl font-normal text-gray-900 mb-6">Get a Quote</h3>
                  <p className="text-gray-600 mb-8">
                    Contact us for a free, no-obligation quote. Call{' '}
                    <a href="tel:+441452904720" className="text-green-600 hover:text-green-700 font-medium">
                      01452 904720
                    </a>
                    , or our 24/7 emergency mobile on{' '}
                    <a href="tel:+447821908487" className="text-green-600 hover:text-green-700 font-medium">
                      07821 908487
                    </a>
                    .
                  </p>
                  <Link
                    href="/contact"
                    className="block w-full bg-green-500 text-white text-center px-8 py-4 rounded-full hover:bg-green-600 transition-colors"
                  >
                    Contact Us
                  </Link>
                  <a
                    href="https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full mt-4 border border-green-600 text-green-700 text-center px-8 py-4 rounded-full hover:bg-green-50 transition-colors"
                  >
                    Send a photo on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
