'use client'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'

const SEASONAL = [
  { name: 'Alphonso Mangoes', emoji: '🥭', months: 'Apr–Jun', status: 'coming', price: '₹599/kg', desc: 'The king of mangoes, freshly packed' },
  { name: 'Fuyu Persimmon', emoji: '🍊', months: 'Oct–Dec', status: 'available', price: '₹299/kg', desc: 'Current season, limited stock' },
  { name: 'Wild Jamun', emoji: '🫐', months: 'Jun–Jul', status: 'coming', price: '₹199/kg', desc: 'Handpicked from forest trees' },
  { name: 'Fresh Litchi', emoji: '🍈', months: 'May–Jun', status: 'available', price: '₹249/kg', desc: 'Direct from Bihar orchards' },
]

export default function SeasonalSection() {
  return (
    <section className="py-20 bg-earth-50 dark:bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="badge-seasonal mb-3 inline-flex">🍂 In Season Now</span>
            <h2 className="section-title">Seasonal Harvest</h2>
            <p className="section-subtitle mt-1">Limited-time fruits at peak ripeness and flavour</p>
          </div>
          <Link href="/calendar" className="hidden md:flex items-center gap-2 text-earth-600 dark:text-earth-400 font-medium hover:text-earth-700 transition-colors text-sm">
            View Full Calendar <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEASONAL.map(item => (
            <div key={item.name} className="card p-5 relative overflow-hidden group hover:-translate-y-1 transition-all">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.emoji}</div>
              <div className={`absolute top-4 right-4 text-xs font-medium px-2.5 py-1 rounded-full ${
                item.status === 'available'
                  ? 'bg-forest-100 text-forest-700 dark:bg-forest-800 dark:text-forest-300'
                  : 'bg-earth-100 text-earth-700 dark:bg-earth-900 dark:text-earth-300'
              }`}>
                {item.status === 'available' ? '✓ Available' : '⏳ Coming Soon'}
              </div>
              <h3 className="font-semibold text-forest-800 dark:text-forest-100 mb-1">{item.name}</h3>
              <p className="text-xs text-sage-500 dark:text-sage-400 mb-2 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {item.months}
              </p>
              <p className="text-xs text-sage-600 dark:text-sage-400 mb-3">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-forest-700 dark:text-forest-300">{item.price}</span>
                {item.status === 'available' ? (
                  <Link href="/shop?category=seasonal" className="text-xs bg-forest-600 text-white px-3 py-1.5 rounded-full hover:bg-forest-700 transition-colors">
                    Order Now
                  </Link>
                ) : (
                  <button className="text-xs bg-earth-100 dark:bg-earth-900 text-earth-700 dark:text-earth-300 px-3 py-1.5 rounded-full hover:bg-earth-200 dark:hover:bg-earth-800 transition-colors">
                    Notify Me
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
