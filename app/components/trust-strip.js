import React from 'react'

function Stars() {
  return (
    <span className="inline-flex space-x-0.5" aria-label="Rated 5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 text-amber-400"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </span>
  )
}

const items = [
  {
    big: 'Trading since 2020',
    small: 'Based in Down Hatherley, Gloucester',
  },
  {
    big: 'Rated 5.0 on Google',
    small: 'From 28 Google reviews',
    stars: true,
  },
  {
    big: 'Fully insured',
    small: '£5m public liability cover',
  },
  {
    big: 'Free quotes',
    small: '& free planning applications',
  },
]

const TrustStrip = () => {
  return (
    <section className="bg-[#1a5632]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={index}
              className={`py-8 lg:py-10 px-2 sm:px-6 text-center lg:text-left ${
                index > 0 ? 'border-l border-white/15' : ''
              } ${index >= 2 ? 'border-t border-white/15 lg:border-t-0' : ''} ${
                index === 2 ? 'border-l-0 lg:border-l' : ''
              }`}
            >
              <div className="text-lg sm:text-2xl font-bold text-white leading-tight mb-1.5 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1">
                {item.big}
                {item.stars && <Stars />}
              </div>
              <div className="text-sm sm:text-base text-green-100/85">{item.small}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustStrip
