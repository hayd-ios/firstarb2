import React from 'react'
import Link from 'next/link'

// Evidenced trust points only. No testimonials are quoted here: customers are
// pointed at the real Google reviews instead (count/star rating deliberately
// not stated, so it can never go stale on the page).
const trustPoints = [
  {
    title: "On Cheltenham Borough Council's list",
    text: "First Arb is listed on Cheltenham Borough Council's tree surgeons page. A lot of our work is in Cheltenham, where many trees are protected — if yours is, it does not mean nothing can be done. It means the work needs to be applied for properly, and that is part of what we do.",
  },
  {
    title: "Free planning applications",
    text: "We handle Tree Preservation Order (TPO) and conservation-area applications ourselves, free of charge, including submitting the planning paperwork — and we wait for the decision before starting work.",
  },
  {
    title: "Who we work for",
    text: "Homeowners, the NHS, Bupa, schools, parish councils and various property management companies. Whether it is one tree in a back garden or a full site, the approach is the same: look at it properly, agree the price before we start, do the work safely, and leave the place tidy.",
  },
]

const accreditations = [
    {
      name: "NPTC Qualified",
      icon: (
        <svg className="w-10 h-10 text-[#1a5632]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      name: "£5m Public Liability",
      icon: (
        <svg className="w-10 h-10 text-[#1a5632]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      name: "Registered Waste Carrier",
      icon: (
        <svg className="w-10 h-10 text-[#1a5632]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      )
    },
    {
      name: "Trading Since August 2020",
      icon: (
        <svg className="w-10 h-10 text-[#1a5632]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      )
    }
  ]

const TrustSection = () => {
  return (
    <div className="bg-[#f2f7f3]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col gap-16">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="md:w-1/3">
              <div className="text-sm font-bold text-[#1a5632] tracking-[0.2em] mb-4">
                WHY CHOOSE US
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Trusted by local residents and businesses
              </h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-gray-600 leading-relaxed">
                Nik Mawdsley has 31 years&apos; experience as an arborist, and runs First Arb
                with business partner Craig Pascoe. We are NPTC qualified, fully insured with
                £5 million public liability cover, and a registered waste carrier — so
                everything we take away is dealt with properly. When we finish a job, we
                clear up after ourselves. That is part of the job, not an extra.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mt-6">
                <a
                  href="https://search.google.com/local/writereview?placeid=ChIJE326C6kFcUgRHFvvl9Sy_3o"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a5632] hover:text-green-700 font-semibold"
                >
                  Read our Google reviews
                </a>
                {' '}— real reviews from real customers, on Google rather than quoted here.
              </p>
            </div>
          </div>

          {/* Trust points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustPoints.map((point, index) => (
              <div key={index} className="bg-white border border-[#1a5632]/10 rounded-3xl p-8 relative">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{point.title}</h3>
                <p className="text-gray-600 leading-relaxed">{point.text}</p>
              </div>
            ))}
          </div>

          {/* Accreditations */}
          <div className="border-t border-[#1a5632]/15 pt-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight mb-4">
                Qualified and Insured
              </h3>
              <p className="text-gray-600">
                The paperwork, in plain English
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {accreditations.map((accred, index) => (
                <div key={index} className="flex flex-col items-center">
                <div className="w-20 h-20 bg-white border border-[#1a5632]/10 rounded-full flex items-center justify-center mb-4">
                    {accred.icon}
                </div>
                <div className="text-sm font-medium text-gray-700 text-center">{accred.name}</div>
                </div>
            ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-gradient-to-r from-[#052e16] via-[#14532d] to-[#1a5632] rounded-3xl p-8 md:p-12 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">
                  Need expert tree care?
                </h3>
                <p className="text-green-50">
                  Get in touch for a free, no-obligation quote today — call 01452 904720.
                </p>
              </div>
              <Link href="/contact" className="bg-white text-[#14532d] font-semibold px-8 py-4 rounded-full hover:bg-green-50 transition-colors">
                Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrustSection
