import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { locations } from '@/app/data/locations'

const AreasSection = () => {
  return (
    <section className="bg-white">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="max-w-3xl mb-12">
          <div className="text-sm font-bold text-[#1a5632] tracking-[0.2em] mb-4">
            AREAS WE COVER
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-5">
            Tree surgeons across Gloucestershire
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Based at Wood Lane, Down Hatherley, and working across the county —
            pick your area for local information, photos and reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {locations.map((location) => (
            <Link
              key={location.slug}
              href={`/${location.slug}`}
              className="group relative rounded-3xl overflow-hidden aspect-[16/10] block bg-green-950"
            >
              <Image
                src={location.image}
                alt={location.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-green-300 mb-1">
                    Tree surgeon in
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white leading-none">
                    {location.name}
                  </div>
                </div>
                <svg
                  className="w-7 h-7 text-green-400 shrink-0 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AreasSection
