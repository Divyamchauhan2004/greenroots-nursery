'use client'
import Link from 'next/link'

const CATEGORIES = [
  { name: 'Persimmon', slug: 'persimmon', emoji: '🍊', color: 'from-orange-100 to-orange-50', border: 'border-orange-200', count: '12+ varieties', description: 'Sweet & astringent' },
  { name: 'Exotic Fruits', slug: 'exotic', emoji: '🐉', color: 'from-purple-100 to-purple-50', border: 'border-purple-200', count: '30+ varieties', description: 'Dragon fruit & more' },
  { name: 'Seasonal', slug: 'seasonal', emoji: '🥭', color: 'from-yellow-100 to-yellow-50', border: 'border-yellow-200', count: '20+ varieties', description: 'Fresh every season' },
  { name: 'Saplings', slug: 'saplings', emoji: '🌱', color: 'from-green-100 to-green-50', border: 'border-green-200', count: '50+ plants', description: 'Grow your own' },
  { name: 'Natural Produce', slug: 'produce', emoji: '🥬', color: 'from-emerald-100 to-emerald-50', border: 'border-emerald-200', count: '15+ products', description: 'Farm fresh daily' },
  { name: 'Gift Sets', slug: 'gifts', emoji: '🎁', color: 'from-pink-100 to-pink-50', border: 'border-pink-200', count: 'Curated boxes', description: 'Perfect for gifting' },
]

export default function CategoriesSection() {
  return (
    <section className="py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle mx-auto mt-2">Explore our diverse collection of organically grown fruits and plants</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className={`group p-5 rounded-2xl bg-gradient-to-b ${cat.color} border ${cat.border} hover:shadow-md transition-all hover:-translate-y-1 flex flex-col items-center text-center gap-2`}
            >
              <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{cat.emoji}</span>
              <h3 className="font-semibold text-forest-800 text-sm leading-tight">{cat.name}</h3>
              <p className="text-xs text-sage-600">{cat.description}</p>
              <span className="text-xs text-forest-600 font-medium mt-1">{cat.count}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
