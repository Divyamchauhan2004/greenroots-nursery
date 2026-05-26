import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma', location: 'Delhi', avatar: '👩',
    rating: 5, verified: true,
    text: 'The persimmons were absolutely divine! You could taste the difference immediately. No waxiness, no chemical smell — just pure, natural sweetness. Will order every season!',
    product: 'Fuyu Persimmon',
  },
  {
    name: 'Rajesh Nair', location: 'Bangalore', avatar: '👨',
    rating: 5, verified: true,
    text: 'I bought 3 saplings — avocado, dragon fruit, and rambutan. All arrived healthy with excellent root systems. Extremely well-packed. The team even called to give care tips!',
    product: 'Exotic Sapling Bundle',
  },
  {
    name: 'Meera Joshi', location: 'Pune', avatar: '👩',
    rating: 5, verified: true,
    text: 'As someone who\'s particular about chemical-free food, this nursery is a blessing. The wild honey is something else — raw, unfiltered, and incredibly healing.',
    product: 'Organic Wild Honey',
  },
  {
    name: 'Arjun Mehta', location: 'Mumbai', avatar: '🧔',
    rating: 4, verified: true,
    text: 'Great quality fruits and fast delivery. The rambutan was exotic and fresh. Customer support is also very responsive. My go-to place for organic produce now.',
    product: 'Fresh Rambutan',
  },
  {
    name: 'Sunita Reddy', location: 'Hyderabad', avatar: '👩',
    rating: 5, verified: true,
    text: 'Ordered the seasonal fruit box and it was worth every rupee. Everything arrived fresh, properly packed, with a handwritten note. Felt so personal and caring!',
    product: 'Seasonal Fruit Box',
  },
  {
    name: 'Karthik Iyer', location: 'Chennai', avatar: '👨',
    rating: 5, verified: true,
    text: 'The jackfruit was massive, aromatic, and perfectly ripe. My whole family enjoyed it. This is what jackfruit is supposed to taste like. No more supermarket ones for us!',
    product: 'Organic Jackfruit',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-forest-900 dark:bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1 bg-forest-800 text-forest-300 text-xs font-medium px-3 py-1.5 rounded-full mb-4">
            💬 What Customers Say
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Loved by 500+ Families</h2>
          <p className="text-forest-400 text-lg mt-2">Real experiences from our organic farming community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="bg-forest-800 rounded-2xl p-6 border border-forest-700 hover:border-forest-600 transition-colors group">
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-forest-600 mb-4" />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-forest-600'}`} />
                ))}
              </div>

              {/* Review text */}
              <p className="text-forest-300 text-sm leading-relaxed mb-4">"{t.text}"</p>

              {/* Product */}
              <p className="text-xs text-forest-500 mb-4">Purchased: {t.product}</p>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-forest-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-forest-700 rounded-full flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-forest-500 text-xs">{t.location}</p>
                  </div>
                </div>
                {t.verified && (
                  <span className="text-xs text-forest-500 bg-forest-900 px-2.5 py-1 rounded-full">✓ Verified</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-forest-800">
          {[
            { value: '500+', label: 'Happy Customers' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '50+', label: 'Products Available' },
            { value: '100%', label: 'Organic Certified' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl font-bold text-forest-300 mb-1">{stat.value}</p>
              <p className="text-forest-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
