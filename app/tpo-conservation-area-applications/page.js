import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'TPO & Conservation Area Tree Work Gloucestershire',
  description:
    'Tree work on protected trees in Cheltenham, Gloucester and across Gloucestershire. First Arb checks the status of your tree and submits TPO and conservation-area applications free of charge. Call 01452 904720.',
  alternates: { canonical: '/tpo-conservation-area-applications' },
  openGraph: {
    title: 'TPO & Conservation Area Tree Work Gloucestershire | First Arb',
    description:
      'Tree work on protected trees in Cheltenham, Gloucester and across Gloucestershire. First Arb checks the status of your tree and submits TPO and conservation-area applications free of charge. Call 01452 904720.',
    url: 'https://www.firstarb.co.uk/tpo-conservation-area-applications',
    siteName: 'First Arb Tree Services',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'First Arb Tree Services' }],
  },
}

const WHATSAPP_URL =
  "https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"

const councilChecks = [
  {
    name: 'Cheltenham Borough Council',
    label: 'TPO and conservation area map',
    href: 'https://experience.arcgis.com/experience/fe180861b652496e9b38417975b58d13/page/Page/',
    note: 'Search the council\u2019s online map for protected trees and conservation areas in Cheltenham.',
  },
  {
    name: 'Gloucester City Council',
    label: 'Protected trees advice',
    href: 'https://www.gloucester.gov.uk/environment-waste-recycling/nature-and-conservation/trees-hedges/tree-preservation-orders-tpo/',
    note: 'Gloucester has no online TPO map — the council confirms whether a tree is protected on request. Its advice page explains how.',
  },
  {
    name: 'Stroud District Council',
    label: 'TPO map',
    href: 'https://stroud.maps.arcgis.com/apps/webappviewer/index.html?id=f0a09333db6b43e592288452e6969147',
    note: 'Search the council\u2019s online map for tree preservation orders in the Stroud district.',
  },
  {
    name: 'Tewkesbury Borough Council',
    label: 'TPO map',
    href: 'https://experience.arcgis.com/experience/884f8587e29442d9b6ec5693a3e0ac52',
    note: 'Search the council\u2019s online map for tree preservation orders in the Tewkesbury borough.',
  },
  {
    name: 'Cotswold District Council',
    label: 'Protected tree search',
    href: 'https://www.cotswold.gov.uk/planning-and-building/tree-works-and-preservation/tree-preservation-orders/tpo-map/',
    note: 'Search for protected trees in the Cotswolds on the council\u2019s website.',
  },
]

const faqs = [
  {
    question: 'How do I know if my tree is protected?',
    answer:
      'Check your council\u2019s TPO map using the links above, or ask the council to confirm. Gloucester City Council has no online map and confirms protection on request. If you would rather not deal with it, we check the status of your tree when we come out to quote, free of charge.',
  },
  {
    question: 'Does it cost anything to apply?',
    answer:
      'No. There is no council fee for a tree work application, and we prepare and submit the application for you free of charge as part of our service.',
  },
  {
    question: 'How long does permission take?',
    answer:
      'Councils usually decide TPO applications within eight weeks. For trees in a conservation area, the council has six weeks from your written notice to respond. We will tell you which applies to your tree and keep you updated.',
  },
  {
    question: 'Do I need consent just to prune a protected tree?',
    answer:
      'Yes. A TPO covers pruning as well as felling — crown reduction, thinning and even removing large dead branches can all need consent first. The same goes for most work on a tree in a conservation area.',
  },
  {
    question: 'What happens if I cut a protected tree without permission?',
    answer:
      'It is a criminal offence. You can be prosecuted and fined, and you may be required to plant a replacement tree. It is simply not worth the risk — the application is free and we handle it for you.',
  },
  {
    question: 'My protected tree is dangerous. Do I still have to wait?',
    answer:
      'No. Work to make a dangerous tree safe is allowed straight away, but the council must be told in writing — as soon as possible afterwards where the danger is immediate, and at least five working days before the work for a dead tree. Call our 24/7 emergency number, 07821 908487, and we will advise.',
  },
]

const areas = [
  ['Cheltenham', '/tree-surgeon-cheltenham'],
  ['Gloucester', '/tree-surgeon-gloucester'],
  ['Tewkesbury', '/tree-surgeon-tewkesbury'],
  ['Stroud', '/tree-surgeon-stroud'],
  ['Cirencester', '/tree-surgeon-cirencester'],
  ['the Cotswolds', '/tree-surgeon-cotswolds'],
]

const relatedServices = [
  ['Tree Removal & Felling', '/services/tree-removal'],
  ['Crown Management', '/services/crown-management'],
  ['Tree Surveys & Reports', '/services/tree-surveys'],
  ['Emergency Tree Work', '/services/emergency'],
]

export default function TpoPage() {
  // Schema built only from what is visible on this page.
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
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
        {
          '@type': 'ListItem',
          position: 2,
          name: 'TPO & Conservation Area Applications',
          item: 'https://www.firstarb.co.uk/tpo-conservation-area-applications',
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
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              TPO &amp; Conservation Area Tree Work in Gloucestershire
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Many trees in Cheltenham, Gloucester and across Gloucestershire are protected
              by a Tree Preservation Order (TPO) or stand in a conservation area. Working on
              one without permission is an offence — but the permission itself is free, and
              First Arb handles the whole application for you at no charge.
            </p>
          </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-normal text-gray-900 mb-6">
                Tree preservation orders (TPOs)
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A TPO is an order made by the local council to protect a tree, a group of
                  trees or a woodland that adds to the character of an area. If your tree has
                  a TPO on it, you must have the council&apos;s written consent before it is
                  cut down, pruned, topped or lopped — and that includes most crown work, not
                  just felling.
                </p>
                <p>
                  Consent is applied for through a tree work application to the council,
                  describing exactly what work is proposed and why. Councils usually decide
                  within eight weeks. There is no fee for the application. Working on a
                  protected tree without consent is a criminal offence, even if the work
                  itself is good for the tree.
                </p>
              </div>

              <h2 className="text-3xl font-normal text-gray-900 mt-12 mb-6">
                Trees in conservation areas
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Conservation areas protect trees in a different way. A tree standing in a
                  conservation area with a trunk diameter of more than 75mm (about the size
                  of a small fist) measured at 1.5 metres above the ground is protected, even
                  if it has no TPO of its own.
                </p>
                <p>
                  Before working on one of these trees you must give the council six
                  weeks&apos; written notice of what you intend to do. During those six weeks
                  the council can either let the work go ahead or protect the tree with a
                  TPO. If you hear nothing, the work can go ahead once the six weeks are up.
                </p>
              </div>

              <h2 className="text-3xl font-normal text-gray-900 mt-12 mb-6">
                Dead and dangerous trees
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  There are exceptions for trees that are dead or an immediate danger. Work
                  to make a dangerous tree safe can go ahead, but the council must be told in
                  writing — as soon as possible afterwards where the danger is immediate, and
                  at least five working days before the work for a dead tree. A replacement
                  tree usually has to be planted. If you are not sure whether your tree
                  counts, ask us before anything is cut.
                </p>
              </div>

              <h2 className="text-3xl font-normal text-gray-900 mt-12 mb-6">
                How First Arb helps
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Protected-tree paperwork puts a lot of people off work their tree genuinely
                  needs. It should not. When you ask us for a quote, we check whether your
                  tree is protected, tell you plainly what permission is needed, and prepare
                  and submit the application for you — free of charge, whether or not you go
                  ahead with us afterwards.
                </p>
                <p>
                  The application describes the proposed work in the terms councils expect,
                  following British Standard BS 3998, with reductions specified in metres.
                  Once consent comes through, we carry out the work exactly as approved. We
                  do this regularly for homeowners, and also for various property management
                  companies, schools, parish councils, the NHS and Bupa. First Arb is on
                  Cheltenham Borough Council&apos;s list of arborists, is NPTC qualified and
                  fully insured, with £5 million public liability cover.
                </p>
                <p>
                  We cover Cheltenham, Gloucester, Stroud, Tewkesbury and the Cotswolds —
                  the five councils whose application systems we deal with day to day are
                  listed below.
                </p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-normal text-gray-900 mb-6">Related services</h3>
                <p className="text-gray-600 leading-relaxed">
                  {relatedServices.map(([title, href], index) => (
                    <span key={href}>
                      <Link href={href} className="text-green-600 hover:text-green-700">
                        {title}
                      </Link>
                      {index < relatedServices.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
                <p className="text-gray-600 leading-relaxed mt-6">
                  Read more:{' '}
                  <Link
                    href="/blog/do-i-need-permission-to-cut-down-a-tree-in-cheltenham"
                    className="text-green-600 hover:text-green-700"
                  >
                    Do I need permission to cut down a tree in Cheltenham?
                  </Link>
                </p>
                <h3 className="text-2xl font-normal text-gray-900 mt-12 mb-6">Areas We Cover</h3>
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
              </div>
            </div>

            <div>
              <div className="sticky top-8">
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-8">
                  <Image
                    src="/assets/seo/google-09-climber-gloucester-cathedral.jpg"
                    alt="First Arb climber working high in the canopy of a large tree"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="bg-gray-50 rounded-3xl p-8">
                  <h3 className="text-xl font-normal text-gray-900 mb-6">Get a Quote</h3>
                  <p className="text-gray-600 mb-8">
                    Not sure if your tree is protected? Call{' '}
                    <a href="tel:+441452904720" className="text-green-600 hover:text-green-700 font-medium">
                      01452 904720
                    </a>{' '}
                    and we will check for you. We submit TPO and conservation-area
                    applications free of charge.
                  </p>
                  <Link
                    href="/quote"
                    className="block w-full bg-green-500 text-white text-center px-8 py-4 rounded-full hover:bg-green-600 transition-colors"
                  >
                    Request a Quote
                  </Link>
                  <a
                    href={WHATSAPP_URL}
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

      {/* Check Your Tree Section */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">
              Check whether your tree is protected
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Each council publishes its own protected-tree information. Find your council
              below and search its map or advice page — the links open on the council&apos;s
              own website. If you would rather we checked for you, call{' '}
              <a href="tel:+441452904720" className="text-green-600 hover:text-green-700">
                01452 904720
              </a>{' '}
              and we will do it as part of your free quote.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {councilChecks.map((council) => (
              <div key={council.name} className="bg-white rounded-3xl p-8">
                <h3 className="text-xl font-medium text-gray-900 mb-4">{council.name}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{council.note}</p>
                <a
                  href={council.href}
                  target="_blank"
                  rel="noopener"
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  {council.label} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-normal text-gray-900 mb-12">Common questions</h2>
            <div className="space-y-8">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-normal text-white mb-6">
              Protected tree? We handle the application free.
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
