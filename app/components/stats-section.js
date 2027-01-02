import React from 'react'

const features = [
  {
    title: 'Fully Insured',
    text: 'NPTC qualified and fully insured, with £5 million public liability cover on every job.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
  },
  {
    title: '24/7 Emergency Work',
    text: 'Storm damage or a dangerous tree? Our emergency mobile is 07821 908487, day or night.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    ),
  },
  {
    title: 'Cleared Up Properly',
    text: 'Registered waste carrier, so everything we take away is dealt with properly. Clearing up is part of the job, not an extra.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
    ),
  },
]

const StatsSection = () => {
  return (
    <section className="bg-white">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <div className="max-w-3xl mb-12">
          <div className="text-sm font-bold text-[#1a5632] tracking-[0.2em] mb-4">
            FIRST ARB TREE SERVICES
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-5">
            Local tree surgeons, based in Down Hatherley
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            First Arb is run by Nik Mawdsley, an arborist with 31 years&apos; experience,
            together with business partner Craig Pascoe. We work across Cheltenham,
            Gloucester, Tewkesbury, Stroud, Cirencester and the Cotswolds — for
            homeowners, the NHS, Bupa, schools, parish councils and various property
            management companies. Not sure what your tree needs? We will come and look,
            talk it through in plain English, and give you a free, no-obligation quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#f2f7f3] border border-[#1a5632]/10 rounded-3xl p-8"
            >
              <svg
                className="w-11 h-11 text-[#1a5632] mb-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {feature.icon}
              </svg>
              <h3 className="text-xl font-bold text-gray-900 mb-2.5">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
