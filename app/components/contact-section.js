import React from 'react'
import Link from 'next/link'

const ContactSection = () => {
  return (
    <>
    {/* Final CTA band */}
    <section className="bg-gradient-to-r from-[#052e16] via-[#14532d] to-[#1a5632]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
              Tell us about your tree
            </h2>
            <p className="text-lg text-green-100/90 leading-relaxed max-w-2xl">
              Free, no-obligation quotes across Gloucestershire. Send us a photo of
              the tree on WhatsApp for the quickest answer, or call us on{' '}
              <a href="tel:+441452904720" className="font-semibold underline underline-offset-2 hover:text-green-200 transition-colors">01452 904720</a>{' '}
              or Nik&rsquo;s mobile{' '}
              <a href="tel:+447825638314" className="font-semibold underline underline-offset-2 hover:text-green-200 transition-colors">07825 638314</a>.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center bg-white text-[#14532d] font-bold px-8 py-4 rounded-full text-lg hover:bg-green-50 transition-colors"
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
              href="https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border-2 border-white/70 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-colors"
            >
              Send a photo on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <div className="bg-white">
      <div className="max-w-[1600px] mx-auto px-8 py-24">
        <div className="flex flex-col gap-16">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="md:w-1/3">
              <div className="text-sm font-bold text-[#1a5632] tracking-[0.2em] mb-4">
                GET IN TOUCH
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Ready to work with us?
              </h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-gray-600 leading-relaxed">
                Contact us for a free, no-obligation quote. Tell us what you have got and
                where you are, and we will arrange a time to come and look.
              </p>
            </div>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Map */}
            <div className="bg-gray-100 rounded-3xl overflow-hidden aspect-square md:aspect-auto">
              <iframe 
                src="https://www.google.com/maps?q=Wood%20Lane%2C%20Down%20Hatherley%2C%20Gloucester%20GL2%209QB&output=embed"
                title="Map showing First Arb at Wood Lane, Down Hatherley, Gloucester" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                className="grayscale"
              ></iframe>
            </div>

            {/* Contact Info */}
            <div className="space-y-12">
              {/* Contact Details */}
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">01452 904720</p>
                    <p className="text-gray-600">
                      Nik&rsquo;s mobile:{' '}
                      <a href="tel:+447825638314" className="hover:text-green-600 transition-colors">
                        07825 638314
                      </a>
                    </p>
                    <p className="text-gray-600">24/7 Emergency: 07821 908487</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">trees@firstarb.co.uk</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">WhatsApp</h3>
                    <p className="text-gray-600">
                      <a
                        href="https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-green-600 transition-colors"
                      >
                        Send us a photo of your tree for a quote
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Location</h3>
                    <p className="text-gray-600">First Arb Tree Services</p>
                    <p className="text-gray-600">Wood Lane, Down Hatherley, Gloucester GL2 9QB</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="font-medium text-gray-900 mb-4">Business Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="text-gray-900">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="text-gray-900">9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="text-gray-900">Emergency Only</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </div>

              {/* Areas Covered */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="font-medium text-gray-900 mb-4">Areas We Cover</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {[
                    ['Cheltenham', '/tree-surgeon-cheltenham'],
                    ['Gloucester', '/tree-surgeon-gloucester'],
                    ['Tewkesbury', '/tree-surgeon-tewkesbury'],
                    ['Stroud', '/tree-surgeon-stroud'],
                    ['Cirencester', '/tree-surgeon-cirencester'],
                    ['The Cotswolds', '/tree-surgeon-cotswolds'],
                  ].map(([area, href]) => (
                    <li key={href}>
                      <Link href={href} className="text-gray-600 hover:text-green-600 transition-colors">
                        Tree surgeon in {area}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default ContactSection