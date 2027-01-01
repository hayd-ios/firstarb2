'use client'
import React, { useState } from 'react'
import Image from 'next/image'

// Real First Arb work photos. Captions describe what each photo shows only —
// no locations or clients are claimed.
const galleryItems = [
  { id: 'climber-high', image: '/assets/seo/climber-high-in-bare-tree.jpg', title: 'High in the crown', description: 'A climber roped high in a tall bare tree.', alt: 'First Arb climber roped high in a tall bare tree' },
  { id: 'section-felling', image: '/assets/seo/section-felling-tall-tree.jpg', title: 'Sectional dismantling', description: 'Taking a tall tree down in sections, in a controlled way.', alt: 'First Arb climber sectional dismantling a tall tree, with a cut section falling' },
  { id: 'large-trunk', image: '/assets/seo/felling-large-trunk-garden.jpg', title: 'Large tree felled', description: 'A large trunk down in a garden, logs cut and stacked.', alt: 'First Arb worker on top of a large felled trunk in a garden, with cut logs stacked nearby' },
  { id: 'crown-conifer', image: '/assets/seo/crown-work-conifer-from-cherry-picker.jpg', title: 'Crown work', description: 'Working in the top of a dense conifer, seen from a cherry picker.', alt: 'First Arb climber working in the top of a dense conifer, seen from a MEWP (cherry picker)' },
  { id: 'cathedral', image: '/assets/seo/google-09-climber-gloucester-cathedral.jpg', title: 'Top of the pole', description: 'A climber at the top of a tall bare pole, a cathedral tower behind.', alt: 'First Arb climber in red atop a tall bare pole with a cathedral tower in the background' },
  { id: 'aerial-canopy', image: '/assets/seo/google-13-aerial-climber-canopy.jpg', title: 'In the canopy', description: 'An aerial view of a climber working in a dense green crown.', alt: 'Aerial view of a First Arb climber with a white helmet working in a dense green tree crown' },
  { id: 'hedge', image: '/assets/seo/hedge-trimming-tall-conifer.jpg', title: 'Hedge trimming', description: 'Trimming the top of a tall conifer hedge.', alt: 'First Arb worker trimming the top of a tall conifer hedge' },
  { id: 'cherry-picker', image: '/assets/seo/google-23-cherry-picker-round-tree.jpg', title: 'Cherry picker work', description: 'Trimming a huge round tree from a cherry picker.', alt: 'A First Arb worker on a red MEWP (cherry picker) trimming a huge round tree in a tidy garden' },
  { id: 'silhouette', image: '/assets/seo/google-14-climber-silhouette.jpg', title: 'Out on a limb', description: 'A climber silhouetted on a bare branch.', alt: 'A First Arb climber silhouetted on a bare branch under a cloudy sky' },
  { id: 'rainbow', image: '/assets/seo/google-01-climber-rainbow.jpg', title: 'Winter climbing', description: 'Roped high in a bare winter tree, a faint rainbow behind.', alt: 'A climber roped high in a tall bare winter tree, with a faint rainbow in the sky behind' },
  { id: 'view-from-tree', image: '/assets/seo/view-from-tree-over-houses.jpg', title: 'The office view', description: 'The view from high in a tree, over houses and gardens.', alt: 'View from high in a tree over houses and gardens' },
  { id: 'chipper-winter', image: '/assets/seo/chipper-roadside-winter.jpg', title: 'Clearing up', description: 'Chipper truck and chipper at work beside a country road in winter.', alt: 'First Arb chipper truck and chipper at work beside a country road in winter' },
]

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <main>
      {/* Hero Section */}
      <div className="bg-gray-50 pt-[196px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              Tree Surgery Work in Gloucestershire
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Real photos from real jobs — climbing, sectional dismantling, crown
              work, hedges and clearing up properly afterwards. No stock photos.
            </p>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4">
                  <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/10 transition-colors z-10"></div>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h2 className="text-lg font-medium text-gray-900 mb-2">{item.title}</h2>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center mt-24">
            <h2 className="text-3xl font-normal text-white mb-6">
              Got a tree that needs attention?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Call 01452 904720 for a free, no-obligation quote. Emergency tree
              work, 24/7: 07821 908487.
            </p>
            <a href="/quote" className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition-colors">
              Request a Quote
            </a>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-gray-900/90 z-50 flex items-center justify-center p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src={selectedImage.image}
                alt={selectedImage.alt}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 text-white">
              <h3 className="text-xl font-medium mb-2">{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default GalleryPage
