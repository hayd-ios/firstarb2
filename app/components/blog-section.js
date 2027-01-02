import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts } from '../data/blog'

// Latest three posts from the blog, newest first. The blog data is in
// publish order, so the newest posts sit at the end of the array.
const BlogSection = () => {
  const latest = [...blogPosts].slice(-3).reverse()
  return (
    <div className="bg-[#f2f7f3]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="max-w-3xl">
          <div className="text-sm font-bold text-[#1a5632] tracking-[0.2em] mb-4">
            FROM THE BLOG
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Latest from the blog
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            Straight answers to the questions we get asked most — what tree
            work costs, what the terms mean, and how the jobs are done — with
            photos from real First Arb jobs around Gloucestershire.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latest.map((post) => (
            <article
              key={post.slug}
              className="group bg-white rounded-3xl overflow-hidden border border-[#1a5632]/10 flex flex-col"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </Link>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#1a5632]">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-1">{post.description}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-[#1a5632] font-semibold hover:text-green-700"
                >
                  Read the post
                  <svg
                    className="w-4 h-4 ml-1.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/blog" className="text-lg text-[#1a5632] font-semibold hover:text-green-700">
            See all blog posts
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BlogSection
