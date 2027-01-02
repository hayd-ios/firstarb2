import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts, getBlogPost } from '../../data/blog'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    // Absolute, so a title template in the root layout cannot double up the brand.
    title: { absolute: post.metaTitle },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: 'article',
      images: [{ url: post.image.src, alt: post.image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.description,
      images: [post.image.src],
    },
  }
}

const Photos = ({ photos }) => {
  if (photos.length === 1) {
    const photo = photos[0]
    return (
      <figure className={photo.height > photo.width ? 'max-w-md mx-auto' : ''}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(max-width: 768px) 100vw, 768px"
          className="w-full h-auto rounded-3xl"
        />
      </figure>
    )
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
      {photos.map((photo) => (
        <figure key={photo.src}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 640px) 100vw, 384px"
            className="w-full h-auto rounded-3xl"
          />
        </figure>
      ))}
    </div>
  )
}

// No post has a video yet (see app/data/blog.js). When one does, a real
// First Arb clip can be dropped in as a local file or an embed, and it
// renders here, under the introduction.
const Video = ({ video }) => {
  if (!video) return null
  if (video.embedUrl) {
    return (
      <div className="relative aspect-video rounded-3xl overflow-hidden">
        <iframe
          src={video.embedUrl}
          title={video.title || 'First Arb video'}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    )
  }
  if (video.src) {
    return (
      <video
        controls
        preload="metadata"
        poster={video.poster}
        aria-label={video.title || 'First Arb video'}
        className="w-full h-auto rounded-3xl"
      >
        <source src={video.src} />
      </video>
    )
  }
  return null
}

const Block = ({ block }) => {
  if (block.type === 'h2') {
    return <h2 className="text-3xl font-normal text-gray-900 pt-6">{block.text}</h2>
  }
  if (block.type === 'photos') {
    return <Photos photos={block.photos} />
  }
  return <p className="text-lg text-gray-600 leading-relaxed">{block.text}</p>
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const [introduction, ...rest] = post.content
  const otherPosts = blogPosts.filter((other) => other.slug !== post.slug)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `https://www.firstarb.co.uk${post.image.src}`,
    mainEntityOfPage: `https://www.firstarb.co.uk/blog/${post.slug}`,
    author: { '@type': 'Organization', name: 'First Arb Tree Services', url: 'https://www.firstarb.co.uk' },
    publisher: { '@type': 'Organization', name: 'First Arb Tree Services', url: 'https://www.firstarb.co.uk' },
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Hero Section */}
      <div className="bg-gray-50 pt-[156px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <p className="mb-6">
              <Link href="/blog" className="text-green-700 font-medium hover:text-green-800">
                First Arb blog
              </Link>
            </p>
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">{post.title}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{post.description}</p>
          </div>
        </div>
      </div>

      {/* Post */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <article className="max-w-3xl space-y-6">
            {introduction && <Block block={introduction} />}
            <Video video={post.video} />
            {rest.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </article>

          {/* Related services and areas */}
          <div className="max-w-3xl mt-16">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">Related</h2>
            <ul className="space-y-3">
              {post.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-lg text-green-700 font-medium hover:text-green-800">
                    {link.label}
                  </Link>
                </li>
              ))}
              {otherPosts.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/blog/${other.slug}`}
                    className="text-lg text-green-700 font-medium hover:text-green-800"
                  >
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 pb-24">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-normal text-white mb-6">Talk to First Arb</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">{post.cta}</p>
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
              <a
                href="/quote"
                className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors"
              >
                Get a free quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
