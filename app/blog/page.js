import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts } from '../data/blog'

export const metadata = {
  // Absolute, so a title template in the root layout cannot double up the brand.
  title: { absolute: 'Tree Surgery Advice & Real Jobs | First Arb Tree Services' },
  description:
    'Straight answers from First Arb, tree surgeons in Cheltenham and Gloucester: what tree removal and hedge cutting cost, what a crown reduction is, tree preservation orders and conservation areas, and what to do when a storm brings a tree down.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Tree Surgery Advice & Real Jobs | First Arb Tree Services',
    description:
      'Straight answers from First Arb, tree surgeons in Cheltenham and Gloucester — costs, crown reductions, permissions, sectional dismantling, and storm damage, with photos from real jobs.',
    url: '/blog',
    type: 'website',
    images: [{ url: blogPosts[0].image.src, alt: blogPosts[0].image.alt }],
  },
}

const BlogPage = () => {
  return (
    <main>
      {/* Hero Section */}
      <div className="bg-gray-50 pt-[156px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              Tree surgery advice, and real jobs
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Straight answers to the questions we get asked most, with photos from
              real First Arb jobs around Gloucestershire. We have been trading
              since August 2020.
            </p>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {blogPosts.map((post) => (
              <article key={post.slug} className="bg-gray-50 rounded-3xl overflow-hidden">
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Link>
                <div className="p-8">
                  <h2 className="text-xl font-medium text-gray-900 mb-4">
                    <Link href={`/blog/${post.slug}`} className="hover:text-green-700">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{post.description}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-green-700 font-medium hover:text-green-800"
                  >
                    Read the post
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 pb-24">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-normal text-white mb-6">
              Got a tree you are wondering about?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Call First Arb on 01452 904720 for a free quote. If a tree is
              dangerous now, our emergency mobile is 07821 908487, answered
              24 hours a day, 7 days a week.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+441452904720"
                className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition-colors"
              >
                Call 01452 904720
              </a>
              <a
                href="tel:+447821908487"
                className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors"
              >
                24/7 emergency: 07821 908487
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default BlogPage
