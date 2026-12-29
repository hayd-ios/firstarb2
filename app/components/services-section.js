import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/app/data/services'

const ServicesSection = () => {
  return (
    <div className="bg-gray-50">
      <div className="max-w-[1600px] mx-auto px-8 py-24">
        <div className="flex flex-col gap-16">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="md:w-1/3">
              <div className="text-sm font-medium text-green-500 tracking-wide mb-4">
                OUR SERVICES
              </div>
              <h2 className="text-3xl md:text-4xl font-normal text-gray-900 leading-tight">
                Comprehensive tree care solutions
              </h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-gray-600 leading-relaxed">
                Tree felling and removal, crown reduction, thinning and lifting,
                deadwooding, hedge trimming, emergency and storm work, site clearance and
                planting. Stump grinding can be arranged too. A lot of our work is in
                Cheltenham, where many trees are protected — we handle Tree Preservation
                Order (TPO) and conservation-area applications ourselves, free of charge,
                including submitting the planning paperwork.
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link 
                href={`/services/${service.id}`} 
                key={index}
                className="group"
              >
                <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-green-500 transition-colors">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-medium text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center text-green-500 font-medium group-hover:text-green-600">
                      Learn more
                      <svg 
                        className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {/* Wood Chip — sold by the truck load, no detail page */}
            <div className="group">
              <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-green-500 transition-colors">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/assets/seo/google-08-climber-forst-chipper.jpg"
                    alt="First Arb Först chipper producing wood chip during tree work"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">
                    Wood Chip
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We sell wood chip by the truck load, delivered locally for £90.
                    Ideal for mulching beds, paths and chicken runs — just give us a
                    ring to arrange a drop.
                  </p>
                  <a
                    href="tel:01452904720"
                    className="flex items-center text-green-500 font-medium hover:text-green-600"
                  >
                    Call 01452 904720
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gray-900 rounded-3xl p-8 md:p-12">
            <div>
              <h3 className="text-2xl md:text-3xl font-normal text-white mb-3">
                Ready to get started?
              </h3>
              <p className="text-gray-400">
                Contact us today for a free consultation and quote.
              </p>
            </div>
            <Link 
              href="/quote"
              className="inline-flex items-center bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors"
            >
              Get a Free Quote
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
        </div>
      </div>
    </div>
  )
}

export default ServicesSection