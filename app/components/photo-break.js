import React from 'react'
import Image from 'next/image'

const PhotoBreak = () => {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[480px] sm:h-[560px]">
        <Image
          src="/assets/seo/google-48-ells-crane-lifting-tree-road.jpg"
          alt="A crane lifting a whole tree section clear over a closed road during First Arb tree work"
          fill
          sizes="100vw"
          className="object-cover object-[center_38%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="absolute inset-0">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-8 h-full flex items-center">
            <div className="max-w-2xl">
              <div className="text-sm font-bold text-green-400 tracking-[0.2em] mb-4">
                CONTRACT &amp; COMMERCIAL WORK
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-5">
                Big work, done properly
              </h2>
              <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
                Alongside garden work for homeowners, we work for local councils, the
                NHS, Bupa, schools, parish councils and various property management
                companies — including crane-assisted removals and road closures where
                the job needs them. We are on Cheltenham Borough Council&apos;s list of
                arborists.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PhotoBreak
