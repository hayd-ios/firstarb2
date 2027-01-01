import React from 'react'
import Image from 'next/image'

export const metadata = {
  title: "About First Arb Tree Services",
  description:
    "First Arb has been trading since August 2020. Nik Mawdsley, an arborist with 31 years’ experience, runs the business with partner Craig Pascoe. Tree surgeons in Cheltenham and Gloucester.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About First Arb Tree Services | First Arb",
    description:
      "First Arb has been trading since August 2020. Nik Mawdsley, an arborist with 31 years’ experience, runs the business with partner Craig Pascoe. Tree surgeons in Cheltenham and Gloucester.",
    url: "https://www.firstarb.co.uk/about",
    siteName: "First Arb Tree Services",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "First Arb tree surgery work in Gloucestershire" }],
  },
}

const AboutPage = () => {
  const values = [
    {
      title: "Expertise",
      description: "Nik has 31 years' experience as an arborist. We are NPTC qualified and cut properly — back to a suitable growth point, just outside the branch collar, no flush cuts and no stubs left behind.",
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Safety",
      description: "Fully insured with £5 million public liability cover, on Cheltenham Borough Council's tree surgeons list, and used to working on occupied sites, around residents, and to a timetable set by someone else.",
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Cleared Up Properly",
      description: "We are a registered waste carrier, so everything we take away is dealt with properly. When we finish a job, we clear up after ourselves — that is part of the job, not an extra. We also check for nesting birds before we start.",
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      )
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <div className="bg-gray-50 pt-[196px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              About First Arb Tree Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Local tree surgeons based at Wood Lane, Down Hatherley, Gloucester GL2 9QB,
              working across Cheltenham, Gloucester, Tewkesbury, Stroud, Cirencester and
              the Cotswolds.
            </p>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gray-900/10"></div>
              <Image
                src="/assets/img1.jpg"
                alt="First Arb climber chainsawing the top of a trunk in sections, a cut log falling, in front of a modern building"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-normal text-gray-900">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  First Arb has been trading since August 2020. The business is run by Nik
                  Mawdsley, an arborist with 31 years&apos; experience, together with business
                  partner Craig Pascoe. In that time we have built up a steady mix of domestic
                  customers, the NHS, Bupa, schools, parish councils and various property
                  management companies.
                </p>
                <p>
                  We do the full range of tree work: tree felling and removal, crown reduction,
                  crown thinning and crown lifting, deadwooding, hedge trimming, emergency and
                  storm work, site clearance and planting. Stump grinding can be arranged too.
                  We are listed on Cheltenham Borough Council&apos;s tree surgeons page, and we
                  handle Tree Preservation Order (TPO) and conservation-area applications
                  ourselves, free of charge, including submitting the planning paperwork.
                </p>
                <p>
                  If you are not sure what your tree needs, say so when you call. We will come
                  and look, talk it through in plain English, and give you a free,
                  no-obligation quote. Call 01452 904720, or our 24/7 emergency mobile on
                  07821 908487.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">Our Values</h2>
            <p className="text-lg text-gray-600">
              Look at it properly, agree the price before we start, do the work safely, and
              leave the place tidy.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-3xl p-8">
                <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-normal text-white mb-6">
              Ready to work with us?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Contact us today for a free, no-obligation quote — call 01452 904720 or email trees@firstarb.co.uk.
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

export default AboutPage