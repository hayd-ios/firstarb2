import { locations } from './data/locations'
import { blogPosts } from './data/blog'

const BASE = 'https://www.firstarb.co.uk'

// Service ids from app/data/services.js
const serviceIds = [
  'tree-removal',
  'crown-management',
  'hedge-care',
  'stump-removal',
  'emergency',
  'site-clearance',
  'tree-surveys',
]

export default function sitemap() {
  const lastModified = new Date()
  const entry = (path, priority, changeFrequency = 'monthly') => ({
    url: `${BASE}${path}`,
    lastModified,
    changeFrequency,
    priority,
  })

  return [
    entry('', 1),
    entry('/about', 0.8),
    entry('/services', 0.9),
    ...serviceIds.map((id) => entry(`/services/${id}`, 0.9)),
    entry('/tpo-conservation-area-applications', 0.8),
    entry('/reviews', 0.8),
    ...locations.map((location) => entry(`/${location.slug}`, 0.9)),
    entry('/blog', 0.7),
    ...blogPosts.map((post) => entry(`/blog/${post.slug}`, 0.7)),
    entry('/gallery', 0.7),
    entry('/contact', 0.8),
    entry('/quote', 0.8),
    entry('/privacy-policy', 0.3, 'yearly'),
    entry('/terms-of-service', 0.3, 'yearly'),
  ]
}
