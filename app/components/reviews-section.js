import React from 'react'
import Link from 'next/link'

// Three real Google reviews, word for word as they appear on Google —
// the same texts as the /reviews page (PR #21).
const featuredReviews = [
  {
    name: 'Robin McKinnon',
    text: 'I have used First Arb a few times now both for a couple of commercial properties I look after and for my own garden. Always reliable and great service, competitive prices and they leave the site tidy. Highly recommended.',
  },
  {
    name: 'Tim Mahon',
    text: 'In an age of too many slipshod or cowboy contractors, it is TRULY a joy to find a professional who is reliable, knowledgeable, fair priced and does a GREAT job. From first enquiry to final clean up, Nik was helpful, friendly and efficient. Our ash tree is 60 years old and we wanted to preserve it for many years to come, Nik assessed the situation and pruned with expertise and care. The job took just 3 hours and everything was left tidy. Would recommend 100%!',
  },
  {
    name: 'Frances Hackett',
    text: 'A fantastic job First Arb! Nik and Craig are extremely knowledgeable, confident and professional, they did a fantastic job removing several large trees and then cleared up afterwards. We would not hesitate to recommend them to anyone.',
  },
]

function Stars() {
  return (
    <div className="flex space-x-1 mb-5" aria-label="Rated 5 out of 5 stars">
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
    </div>
  )
}

const ReviewsSection = () => {
  return (
    <section className="bg-gradient-to-b from-[#14532d] to-[#052e16]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="text-sm font-bold text-green-300 tracking-[0.2em] mb-4">
              GOOGLE REVIEWS
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Rated 5.0 out of 5 by our customers
            </h2>
          </div>
          <Link
            href="/reviews"
            className="inline-flex items-center shrink-0 text-white font-semibold border-b-2 border-green-400 pb-1 hover:text-green-300 transition-colors"
          >
            Read all 28 reviews
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredReviews.map((review) => (
            <figure
              key={review.name}
              className="bg-white rounded-3xl p-8 flex flex-col shadow-xl shadow-black/20"
            >
              <Stars />
              <blockquote className="text-gray-700 leading-relaxed mb-6 flex-1">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption>
                <div className="font-bold text-gray-900">{review.name}</div>
                <div className="text-sm text-gray-500">Google review</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection
