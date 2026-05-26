import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'

const POSTS = [
  {
    title: 'How to Grow Persimmon in Indian Climate',
    slug: 'grow-persimmon-india',
    excerpt: 'A complete guide to growing persimmon trees in various Indian states — from soil prep to harvesting your first fruit.',
    image: 'https://images.unsplash.com/photo-1601051107685-96d8f5db5a51?w=600&h=400&fit=crop',
    category: 'Growing Tips',
    readTime: '5 min read',
    date: 'Nov 12, 2024',
  },
  {
    title: 'The Untold Benefits of Organic Persimmon',
    slug: 'benefits-organic-persimmon',
    excerpt: 'Discover why persimmon is called the "food of the gods" and how it can transform your health when grown without chemicals.',
    image: 'https://images.unsplash.com/photo-1506484381205-f7945653044d?w=600&h=400&fit=crop',
    category: 'Health & Nutrition',
    readTime: '4 min read',
    date: 'Oct 28, 2024',
  },
  {
    title: 'Setting Up Your First Home Orchard',
    slug: 'home-orchard-beginners-guide',
    excerpt: 'You don\'t need acres of land to grow your own fruits. Here\'s how to start a productive mini-orchard in your backyard.',
    image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=600&h=400&fit=crop',
    category: 'Gardening',
    readTime: '7 min read',
    date: 'Oct 15, 2024',
  },
]

export default function BlogPreviewSection() {
  return (
    <section className="py-20 bg-white dark:bg-forest-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="badge-organic mb-3 inline-flex">📖 Knowledge Garden</span>
            <h2 className="section-title">From Our Blog</h2>
            <p className="section-subtitle mt-1">Tips, guides, and stories from the farm</p>
          </div>
          <Link href="/blog" className="hidden md:flex items-center gap-2 text-forest-600 dark:text-forest-400 font-medium hover:text-forest-700 transition-colors text-sm">
            All Posts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POSTS.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="card group block">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge-organic text-xs">{post.category}</span>
                  <span className="text-xs text-sage-400 flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                </div>
                <h3 className="font-display font-semibold text-forest-800 dark:text-forest-100 mb-2 line-clamp-2 group-hover:text-forest-600 dark:group-hover:text-forest-300 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sage-600 dark:text-sage-400 text-sm line-clamp-2">{post.excerpt}</p>
                <p className="text-xs text-sage-400 mt-3">{post.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
