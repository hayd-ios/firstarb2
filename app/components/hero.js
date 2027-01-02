import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const WHATSAPP_URL =
  "https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"

const Hero = () => {
  return (
    <div className="bg-[#071a10] pt-[196px] md:pt-[300px]">
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[112vh] min-h-[760px] max-h-[1150px] sm:h-[82vh] sm:min-h-[560px] sm:max-h-[860px]">
          <Image
            src="/assets/seo/gloucester-cathedral-climb.jpg"
            alt="First Arb climber in red at the top of a sectioned tree trunk, with Gloucester Cathedral tower behind"
            fill
            className="object-cover object-[28%_10%] sm:object-[42%_10%]"
            priority
          />
          {/* Dark green / black gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-[#071a10]/35 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071a10]/50 via-transparent to-transparent sm:from-[#071a10]/70" />

          <div className="absolute inset-0">
            <div className="max-w-[1600px] mx-auto px-6 sm:px-8 h-full flex flex-col justify-end pb-14 sm:pb-20">
              <div className="max-w-4xl">
                <div className="text-xs sm:text-sm font-bold text-green-400 tracking-[0.25em] mb-5">
                  PROFESSIONAL TREE CARE SERVICES
                </div>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.02] tracking-tight mb-5">
                  Tree Surgeons in Cheltenham &amp; Gloucester
                </h1>
                <p className="text-base sm:text-xl text-gray-200 leading-relaxed max-w-2xl mb-9">
                  Tree removal, crown work, hedges, deadwooding and 24/7 emergency
                  work across Gloucestershire — free, no-obligation quotes.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/quote"
                    className="inline-flex items-center bg-green-500 text-white font-semibold px-8 py-4 rounded-full text-base sm:text-lg hover:bg-green-400 transition-colors shadow-lg shadow-black/30"
                  >
                    Request a Quote
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-white/10 backdrop-blur border-2 border-green-400 text-white font-semibold px-8 py-[14px] rounded-full text-base sm:text-lg hover:bg-green-500/20 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.3-1.8 1.3-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5-.3.6-.6.8-.4 1.1.7 1.2 1.5 2 2.7 2.6.3.2.5.1.7-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.3.6.5 0 .1 0 .7-.2 1.2z" />
                    </svg>
                    Send a photo on WhatsApp
                  </a>
                  <a
                    href="tel:+441452904720"
                    className="inline-flex items-center text-white font-semibold text-base sm:text-lg hover:text-green-300 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Landline: 01452 904720
                  </a>
                  <a
                    href="tel:+447825638314"
                    className="inline-flex items-center text-white font-semibold text-base sm:text-lg hover:text-green-300 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    Nik&rsquo;s mobile: 07825 638314
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hero
