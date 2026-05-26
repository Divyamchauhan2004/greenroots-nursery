import { Leaf, Award, Users, TreePine, Heart, Sun } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Story – GreenRoots Nursery',
  description: 'Learn about our organic farming journey, our values, and our commitment to chemical-free growing.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-forest-950 pt-24">
      {/* Hero */}
      <section className="bg-forest-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge-organic mb-4 inline-flex bg-forest-700 text-forest-300 border-forest-700">🌾 Est. 2010</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Our Story</h1>
          <p className="text-forest-300 text-xl leading-relaxed">
            From a single persimmon tree to 50 acres of certified organic orchards — this is the story of our family's love affair with the land.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=800&h=600&fit=crop" alt="Our founder" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-forest-800 dark:text-forest-100 mb-4">The Beginning</h2>
              <p className="text-sage-600 dark:text-sage-400 leading-relaxed mb-4">
                It started in 2010 when my grandfather refused to spray pesticides on his beloved persimmon tree. "The insects will find balance," he said. And they did. That tree bore the sweetest fruit any of us had ever tasted.
              </p>
              <p className="text-sage-600 dark:text-sage-400 leading-relaxed mb-4">
                Inspired by his philosophy, we began converting our family land to fully organic farming — one acre at a time. It wasn't easy. We lost some harvests. We learned from the soil. But we never gave up on the principle that food grown with respect for nature is medicine, not just nutrition.
              </p>
              <p className="text-sage-600 dark:text-sage-400 leading-relaxed">
                Today, GreenRoots spans 50 acres across three states, growing over 80 varieties of fruits and plants. But our philosophy remains exactly what our grandfather taught us: work with nature, never against it.
              </p>
            </div>
          </div>

          {/* Values */}
          <div id="farming">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Farming Philosophy</h2>
              <p className="section-subtitle mx-auto mt-2">The principles that guide everything we grow</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Leaf, title: 'Zero Chemicals', desc: 'Not a single synthetic pesticide or fertilizer has ever touched our soil. We use compost, neem oil, and companion planting.' },
                { icon: Sun, title: 'Sun-Ripened Always', desc: 'Every fruit is allowed to ripen naturally on the tree or vine. No ethylene gas, no calcium carbide, no shortcuts.' },
                { icon: Heart, title: 'Soil First', desc: 'Healthy soil grows healthy plants. We test our soil regularly and replenish it with organic matter, never depleting it.' },
                { icon: TreePine, title: 'Biodiversity', desc: 'Our orchards host dozens of species of insects, birds, and microbes. Biodiversity is our natural pest control.' },
                { icon: Award, title: 'Certified Organic', desc: 'We hold NPOP, PGS-India, and FSSAI certifications. Third-party audited every year for complete transparency.' },
                { icon: Users, title: 'Community Farming', desc: 'We employ 40+ local farmers, paying fair wages and training them in organic methods they can use on their own land.' },
              ].map(item => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="card p-6 hover:shadow-md transition-all hover:-translate-y-1">
                    <div className="w-12 h-12 bg-forest-100 dark:bg-forest-800 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-forest-600" />
                    </div>
                    <h3 className="font-display font-semibold text-forest-800 dark:text-forest-100 mb-2">{item.title}</h3>
                    <p className="text-sage-600 dark:text-sage-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-2">The People Behind the Farm</h2>
          <p className="text-forest-300 mb-12">A family team dedicated to growing the world's best organic produce</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Ramesh Kumar', role: 'Founder & Head Farmer', emoji: '👨‍🌾' },
              { name: 'Sunita Kumar', role: 'Operations & Quality', emoji: '👩' },
              { name: 'Arjun Kumar', role: 'Customer Relations', emoji: '🧔' },
              { name: 'Priya Kumar', role: 'Digital & Marketing', emoji: '👩' },
            ].map(person => (
              <div key={person.name} className="bg-forest-700 rounded-2xl p-6 text-center hover:bg-forest-600 transition-colors">
                <div className="text-5xl mb-3">{person.emoji}</div>
                <h3 className="font-semibold text-white">{person.name}</h3>
                <p className="text-forest-400 text-sm mt-1">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
