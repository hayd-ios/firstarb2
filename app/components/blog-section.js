import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts } from '../data/blog'

// Latest three posts from the blog, newest first. The blog data is in
// publish order, so the newest posts sit at the end of the array.
const BlogSection = () => {
  const latest = [...blogPosts].slice(-3).reverse()
  return (
    <div className="bg-gray-50">
      <div className="max-w-[1600px] mx-auto px-8 py-24">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-normal text-gray-900 mb-6">
            Latest from the blog
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            Straight answers to the questions we get asked most — what tree
            work costs, what the terms mean, and how the jobs are done — with
            photos from real First Arb jobs around Gloucestershire.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {latest.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200"
            >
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
                <h3 className="text-xl font-medium text-gray-900 mb-4">
                  <Link href={`/blog/${post.slug}`} className="hover:text-green-700">
                    {post.title}
                  </Link>
                </h3>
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
        <div className="mt-12">
          <Link href="/blog" className="text-lg text-green-700 font-medium hover:text-green-800">
            See all blog posts
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BlogSection
