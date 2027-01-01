import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <div className="bg-gray-50 pt-[196px] md:pt-[300px]">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="relative w-full aspect-[4/3] sm:aspect-[21/9] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-900">
          <Image 
            src="/assets/hero.jpg" 
            alt="First Arb climber on ropes high between tall bare trees, seen from below" 
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 max-w-[1600px] mx-auto">
            <div className="h-full flex flex-col justify-center px-6 sm:px-12">
              <div className="max-w-3xl">
                <div className="text-xs sm:text-sm font-medium text-green-400 tracking-wide mb-4">
                  PROFESSIONAL TREE CARE SERVICES
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-[4.5rem] font-normal text-white mb-4 sm:mb-6 leading-[1.1] tracking-[-0.02em]">
                  Tree Surgeons in Cheltenham &amp; Gloucester
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 leading-relaxed max-w-2xl">
                  A better way to care for your trees. Tree removal, crown work, hedges,
                  deadwooding and 24/7 emergency work across Gloucestershire — free,
                  no-obligation quotes.
                </p>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link
                    href="/quote"
                    className="inline-flex items-center text-white border-b-2 border-green-400 hover:border-green-500 pb-1 transition-colors group w-fit"
                  >
                    <span className="text-sm sm:text-base md:text-lg">Request a Quote</span>
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <a
                    href="https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-white border-b-2 border-green-400 hover:border-green-500 pb-1 transition-colors w-fit"
                  >
                    <span className="text-sm sm:text-base md:text-lg">Send a photo on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero