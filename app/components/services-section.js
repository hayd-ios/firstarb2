import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/app/data/services'

const ServicesSection = () => {
  return (
    <section className="bg-[#071a10]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-sm font-bold text-green-400 tracking-[0.2em] mb-4">
              OUR SERVICES
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Every kind of tree work, done properly
            </h2>
          </div>
          <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
            Felling, crown work, hedges, emergency call-outs and more — assessed
            properly, priced before we start, and cleared up afterwards. Stump
            grinding can be arranged too.
          </p>
        </div>

        {/* Services Grid — large photo cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <Link
              href={`/services/${service.id}`}
              key={service.id}
              className="group relative rounded-3xl overflow-hidden aspect-[3/4] block bg-green-950"
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-2xl font-bold text-white leading-tight mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-200 leading-relaxed line-clamp-3 mb-3">
                  {service.description}
                </p>
                <span className="inline-flex items-center text-green-400 font-semibold text-sm">
                  Learn more
                  <svg
                    className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}

          {/* Wood Chip — sold by the truck load, no detail page */}
          <a
            href="tel:+441452904720"
            className="group relative rounded-3xl overflow-hidden aspect-[3/4] block bg-green-950"
          >
            <Image
              src="/assets/seo/google-08-climber-forst-chipper.jpg"
              alt="First Arb Först chipper producing wood chip during tree work"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="inline-block bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full mb-3">
                £90 a truck load
              </div>
              <h3 className="text-2xl font-bold text-white leading-tight mb-2">
                Wood Chip
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed mb-3">
                Wood chip by the truck load, delivered locally. Ideal for mulching
                beds, paths and chicken runs.
              </p>
              <span className="inline-flex items-center text-green-400 font-semibold text-sm">
                Call 01452 904720
                <svg
                  className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </a>
        </div>

        {/* Protected trees note */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center gap-4 bg-white/5 border border-white/10 rounded-3xl px-8 py-6">
          <p className="text-gray-200 leading-relaxed flex-1">
            <span className="font-bold text-white">Is your tree protected?</span>{' '}
            Many trees in Cheltenham and across Gloucestershire have a Tree
            Preservation Order (TPO) or stand in a conservation area. We handle the
            applications ourselves, free of charge — including submitting the
            planning paperwork.
          </p>
          <Link
            href="/tpo-conservation-area-applications"
            className="inline-flex items-center shrink-0 bg-green-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-green-400 transition-colors"
          >
            About TPO applications
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
