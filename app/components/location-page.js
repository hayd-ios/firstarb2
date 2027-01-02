import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { locations } from '../data/locations'

const serviceLinks = [
  { href: '/services/tree-removal', title: 'Tree Removal & Felling', description: 'Trees taken down safely, by sectional dismantling where space is tight.' },
  { href: '/services/crown-management', title: 'Crown Management', description: 'Crown reduction, thinning and lifting, plus deadwooding.' },
  { href: '/services/hedge-care', title: 'Hedge & Shrub Care', description: 'Garden hedges and long boundary hedges cut back properly.' },
  { href: '/services/stump-removal', title: 'Stump Removal', description: 'Stump grinding can be arranged if you need the stump taken out too.' },
  { href: '/services/emergency', title: 'Emergency Tree Work', description: 'Storm-damaged or dangerous trees — call 07821 908487, 24/7.' },
  { href: '/services/site-clearance', title: 'Site Clearance', description: 'Vegetation and site clearance for building work or land management.' },
  { href: '/services/tree-surveys', title: 'Tree Surveys & Reports', description: 'Tree condition and safety surveys, written up in a plain-English report.' },
  { href: '/tpo-conservation-area-applications', title: 'TPO & Conservation Areas', description: 'Protected tree? We check its status and handle the council application free.' },
]

export function locationMetadata(location) {
  return {
    title: { absolute: location.title },
    description: location.description,
    alternates: { canonical: `/${location.slug}` },
    openGraph: {
      title: location.title,
      description: location.description,
      url: `https://www.firstarb.co.uk/${location.slug}`,
      siteName: 'First Arb Tree Services',
      locale: 'en_GB',
      type: 'website',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'First Arb Tree Services' }],
    },
  }
}

export default function LocationPage({ location }) {
  const [intro, ...body] = location.paragraphs
  const others = locations.filter((l) => l.key !== location.key)
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: location.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <div className="bg-gray-50 pt-[156px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              {location.h1}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">{intro}</p>
          </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-normal text-gray-900 mb-6">
                Local tree surgery in {location.name}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div>
              <div className="sticky top-8">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-8">
                  <Image src={location.image} alt={location.imageAlt} fill className="object-cover" />
                </div>
                <div className="bg-gray-50 rounded-3xl p-8">
                  <h3 className="text-xl font-normal text-gray-900 mb-6">Get a Free Quote</h3>
                  <p className="text-gray-600 mb-8">
                    Call <a href="tel:+441452904720" className="text-green-600 hover:text-green-700">01452 904720</a> for
                    a free, no-obligation quote in writing. For a dangerous or fallen tree,
                    our 24/7 emergency number is{' '}
                    <a href="tel:+447821908487" className="text-green-600 hover:text-green-700">07821 908487</a>.
                  </p>
                  <Link
                    href="/quote"
                    className="block w-full bg-green-500 text-white text-center px-8 py-4 rounded-full hover:bg-green-600 transition-colors"
                  >
                    Request a Quote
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

      {/* Local Work Gallery (only where a location provides localImages) */}
      {location.localImages && location.localImages.length > 0 && (
        <div className="bg-white">
          <div className="max-w-[1600px] mx-auto px-8 pb-24">
            <h2 className="text-3xl font-normal text-gray-900 mb-12">
              Recent tree work in {location.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {location.localImages.map((img) => (
                <figure key={img.src}>
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4">
                    <Image src={img.src} alt={img.alt} fill className="object-cover" />
                  </div>
                  <figcaption className="text-gray-600">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Services Section */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">
              Tree services in {location.name}
            </h2>
            <p className="text-lg text-gray-600">
              The full range of tree work, from a single garden tree to larger sites.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {serviceLinks.map((service) => (
              <Link key={service.href} href={service.href} className="bg-white rounded-3xl p-8 block">
                <h3 className="text-xl font-medium text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-normal text-gray-900 mb-12">
              Common questions
            </h2>
            <div className="space-y-8">
              {location.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  {faq.link && (
                    <p className="mt-2">
                      <Link href={faq.link.href} className="text-green-600 hover:text-green-700 font-medium">
                        {faq.link.text}
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews (only where a location provides reviews) */}
      {location.reviews && location.reviews.length > 0 && (
        <div className="bg-gray-50">
          <div className="max-w-[1600px] mx-auto px-8 py-24">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-normal text-gray-900 mb-6">
                What {location.name} customers say
              </h2>
              {location.reviewsIntro && (
                <p className="text-lg text-gray-600">{location.reviewsIntro}</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {location.reviews.map((review) => (
                <figure key={review.name} className="bg-white rounded-3xl p-8">
                  <div className="text-amber-500 text-lg mb-4" aria-label="5 stars">★★★★★</div>
                  <blockquote className="text-gray-600 leading-relaxed mb-4">
                    “{review.text}”
                  </blockquote>
                  <figcaption className="font-medium text-gray-900">{review.name}</figcaption>
                </figure>
              ))}
            </div>
            <a
              href="https://g.page/r/CRxb75fUsv96EBM/review"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Read our Google reviews
            </a>
          </div>
        </div>
      )}

      {/* Other Areas + CTA Section */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <h2 className="text-3xl font-normal text-gray-900 mb-6">Other areas we cover</h2>
          <div className="flex flex-wrap gap-4 mb-16">
            {others.map((other) => (
              <Link
                key={other.key}
                href={`/${other.slug}`}
                className="px-6 py-3 rounded-full text-sm font-medium bg-white text-gray-600 hover:bg-gray-200 transition-colors"
              >
                Tree surgeon in {other.name}
              </Link>
            ))}
          </div>
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-normal text-white mb-6">
              Need a tree surgeon in {location.name}?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Call 01452 904720 or email trees@firstarb.co.uk for a free, no-obligation
              quote. Emergency tree work, 24/7: 07821 908487.
            </p>
            <a href="/contact" className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition-colors">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
