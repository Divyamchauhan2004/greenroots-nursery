import { Leaf, ShieldCheck, Truck, Sprout, Sun, DropletIcon } from 'lucide-react'

const BENEFITS = [
  {
    icon: Leaf,
    color: 'bg-forest-100 text-forest-700 dark:bg-forest-800 dark:text-forest-300',
    title: '100% Chemical Free',
    description: 'Absolutely zero pesticides, herbicides, or synthetic fertilizers. Pure nature, always.',
  },
  {
    icon: ShieldCheck,
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    title: 'Certified Organic',
    description: 'Our farm holds certifications from recognized organic farming bodies.',
  },
  {
    icon: Sun,
    color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    title: 'Sun-Ripened Naturally',
    description: 'Every fruit ripens under natural sunlight — no artificial ripening agents used.',
  },
  {
    icon: Sprout,
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300',
    title: 'Heirloom Varieties',
    description: 'We grow traditional, native varieties that have stood the test of centuries.',
  },
  {
    icon: DropletIcon,
    color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300',
    title: 'Natural Water Sources',
    description: 'Irrigation from rain-fed ponds and wells. No groundwater depletion.',
  },
  {
    icon: Truck,
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
    title: 'Farm-Direct Delivery',
    description: 'Straight from our orchard to your doorstep. Zero middlemen, maximum freshness.',
  },
]

export default function BenefitsSection() {
  return (
    <section className="py-20 leaf-bg dark:bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="badge-organic mb-4 inline-flex">🌿 Why Choose Us</span>
          <h2 className="section-title">The GreenRoots Promise</h2>
          <p className="section-subtitle mx-auto mt-2">
            We believe food should heal, not harm. Every product we grow reflects our commitment to your health and the planet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, i) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className="card p-6 hover:shadow-lg transition-all hover:-translate-y-1 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-2xl ${benefit.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-forest-800 dark:text-forest-100 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sage-600 dark:text-sage-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Certifications */}
        <div className="mt-16 p-8 bg-forest-800 rounded-3xl text-white text-center">
          <p className="text-forest-300 text-sm mb-4 uppercase tracking-widest font-medium">Our Certifications & Standards</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {['NPOP Organic', 'PGS-India', 'ISO 22000', 'FSSAI Licensed', 'Jaivik Bharat'].map(cert => (
              <div key={cert} className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-forest-400" />
                <span className="font-medium text-forest-200">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
