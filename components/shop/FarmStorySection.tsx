import Link from 'next/link'
import { ArrowRight, Award, Users, TreePine } from 'lucide-react'

export default function FarmStorySection() {
  return (
    <section className="py-20 bg-white dark:bg-forest-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=800&h=600&fit=crop"
                alt="Our farm"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-forest-600 text-white p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="font-display text-4xl font-bold">15+</p>
              <p className="text-forest-200 text-sm">Years of Organic Farming</p>
            </div>
          </div>
          <div>
            <span className="badge-organic mb-4 inline-flex">🌾 Our Story</span>
            <h2 className="section-title mb-4">From a Single Persimmon Tree to 50 Acres</h2>
            <p className="text-sage-600 dark:text-sage-400 leading-relaxed mb-4">
              It started with one stubborn persimmon tree on our grandfather's farm that refused to grow unless treated right — with patience, natural compost, and respect for the soil.
            </p>
            <p className="text-sage-600 dark:text-sage-400 leading-relaxed mb-8">
              Today, GreenRoots spans 50 acres across different agro-climatic zones, growing over 80 varieties of fruits and plants — all following the same principle: work with nature, never against it.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: TreePine, value: '80+', label: 'Varieties' },
                { icon: Users, value: '500+', label: 'Customers' },
                { icon: Award, value: '5', label: 'Certifications' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center p-4 bg-forest-50 dark:bg-forest-800 rounded-2xl">
                  <Icon className="w-6 h-6 text-forest-600 mx-auto mb-2" />
                  <p className="font-bold text-forest-800 dark:text-forest-100 text-xl">{value}</p>
                  <p className="text-sage-500 dark:text-sage-400 text-xs">{label}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-primary">
              Read Our Full Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
